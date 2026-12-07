import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useEffect, useRef, type ClipboardEvent, type KeyboardEvent } from 'react';
import type { NoteBlock } from '@kms/contracts';

const emptyHint = 'Начните писать или нажмите «/», чтобы вставить блок';

const extensions = [
  StarterKit.configure({
    heading: false,
    blockquote: false,
    codeBlock: false,
    horizontalRule: false,
    link: false,
    bold: false,
    italic: false,
    strike: false,
    code: false,
    underline: false,
  }),
];

export function NoteText({
  block,
  active,
  change,
  onKey,
  onPaste,
  onCopy,
}: {
  block: NoteBlock;
  active: boolean;
  change: (text: string) => void;
  onKey: (event: KeyboardEvent<HTMLDivElement>) => void;
  onPaste: (event: ClipboardEvent<HTMLDivElement>) => void;
  onCopy: (event: ClipboardEvent<HTMLDivElement>) => void;
}) {
  const update = useRef(change);
  useEffect(() => {
    update.current = change;
  }, [change]);
  const editor = useEditor({
    extensions,
    immediatelyRender: false,
    enableInputRules: false,
    content: content(block.text, block.kind),
    editorProps: {
      attributes: {
        role: 'textbox',
        'aria-label': 'Заметка',
        'aria-multiline': 'true',
        'data-note-text': block.id,
      },
    },
    onUpdate: ({ editor }) => update.current(editorText(editor)),
  });

  useEffect(() => {
    if (!editor || editor.isDestroyed) return;
    const document = content(block.text, block.kind);
    if (
      editorText(editor) !== block.text ||
      editor.getJSON().content?.[0]?.type !== document.content[0]?.type
    ) {
      // Keep the caret where it was: replacing the content otherwise moves the editor's selection to
      // the end, and Firefox then restores that position on focus (F-45 shows and hides the slash).
      const from = editor.state.selection.from;
      editor.commands.setContent(document, { emitUpdate: false });
      editor.commands.setTextSelection(Math.min(from, editor.state.doc.content.size - 1));
    }
  }, [block.kind, block.text, editor]);

  useEffect(() => {
    if (!editor || editor.isDestroyed) return;
    editor.view.dom.setAttribute('tabindex', active ? '0' : '-1');
    if (block.text) editor.view.dom.removeAttribute('aria-placeholder');
    else editor.view.dom.setAttribute('aria-placeholder', emptyHint);
  }, [active, block.text, editor]);

  return (
    <EditorContent
      editor={editor}
      className={'note-text' + (block.kind === 'heading' ? ' note-text--heading' : '')}
      onKeyDownCapture={onKey}
      onPasteCapture={onPaste}
      onCopyCapture={onCopy}
      onCutCapture={onCopy}
    />
  );
}

function editorText(editor: NonNullable<ReturnType<typeof useEditor>>) {
  const lines: string[] = [];
  editor.state.doc.forEach((node) => {
    if (node.type.name === 'bulletList' || node.type.name === 'orderedList') {
      node.forEach((item) => lines.push(item.textBetween(0, item.content.size, '\n', '\n')));
    } else lines.push(node.textBetween(0, node.content.size, '\n', '\n'));
  });
  const text = lines.join('\n');
  const first = editor.state.doc.firstChild?.type.name;
  return first === 'bulletList' || first === 'orderedList' ? text.replace(/\n+$/, '') : text;
}

function content(text: string, kind: NoteBlock['kind']) {
  const lines = text.split('\n').map((line) => ({
    type: 'paragraph',
    content: line ? [{ type: 'text', text: line }] : [],
  }));
  return {
    type: 'doc',
    content:
      kind === 'bulletList' || kind === 'orderedList'
        ? [
            {
              type: kind,
              content: lines.map((line) => ({
                type: 'listItem',
                content: [line],
              })),
            },
          ]
        : lines,
  };
}
