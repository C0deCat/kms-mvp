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
  combobox,
}: {
  block: NoteBlock;
  active: boolean;
  /** While the insert menu is open, the block is its combobox (ADR 0071). */
  combobox?: { list: string; active?: string };
  change: (text: string) => void;
  onKey: (event: KeyboardEvent<HTMLDivElement>) => void;
  onPaste: (event: ClipboardEvent<HTMLDivElement>) => void;
  onCopy: (event: ClipboardEvent<HTMLDivElement>) => void;
}) {
  const update = useRef(change);
  // Texts this editor reported that the block prop has not caught up with yet. React renders the reported text
  // later than ProseMirror applies the next keystroke, so an older echo must not reset the editor (F-58).
  const emitted = useRef<string[]>([]);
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
    onUpdate: ({ editor }) => {
      const text = editorText(editor);
      emitted.current.push(text);
      update.current(text);
    },
  });

  useEffect(() => {
    if (!editor || editor.isDestroyed) return;
    const document = content(block.text, block.kind);
    const sameKind = editor.getJSON().content?.[0]?.type === document.content[0]?.type;
    const echo = emitted.current.lastIndexOf(block.text);
    if (echo !== -1) {
      emitted.current = emitted.current.slice(echo + 1);
      if (sameKind) return;
    } else emitted.current = [];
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

  const list = combobox?.list;
  const option = combobox?.active;
  useEffect(() => {
    if (!editor || editor.isDestroyed || !list) return;
    const dom = editor.view.dom;
    dom.setAttribute('role', 'combobox');
    dom.setAttribute('aria-expanded', 'true');
    dom.setAttribute('aria-controls', list);
    dom.setAttribute('aria-autocomplete', 'list');
    dom.removeAttribute('aria-multiline');
    return () => {
      dom.setAttribute('role', 'textbox');
      dom.setAttribute('aria-multiline', 'true');
      for (const name of [
        'aria-expanded',
        'aria-controls',
        'aria-autocomplete',
        'aria-activedescendant',
      ])
        dom.removeAttribute(name);
    };
  }, [editor, list]);
  useEffect(() => {
    if (!editor || editor.isDestroyed || !list) return;
    if (option) editor.view.dom.setAttribute('aria-activedescendant', option);
    else editor.view.dom.removeAttribute('aria-activedescendant');
  }, [editor, list, option]);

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
