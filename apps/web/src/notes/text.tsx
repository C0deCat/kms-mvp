import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useEffect, useRef, type ClipboardEvent, type KeyboardEvent } from 'react';
import type { NoteBlock } from '@kms/contracts';

const extensions = [
  StarterKit.configure({
    heading: false,
    blockquote: false,
    bulletList: false,
    orderedList: false,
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
    content: content(block.text),
    editorProps: {
      attributes: {
        role: 'textbox',
        'aria-label': 'Заметка',
        'aria-multiline': 'true',
        'data-note-text': block.id,
      },
    },
    onUpdate: ({ editor }) => update.current(editor.getText({ blockSeparator: '\n' })),
  });

  useEffect(() => {
    if (editor && !editor.isDestroyed && editor.getText({ blockSeparator: '\n' }) !== block.text)
      editor.commands.setContent(content(block.text), { emitUpdate: false });
  }, [block.text, editor]);

  useEffect(() => {
    if (!editor || editor.isDestroyed) return;
    editor.view.dom.setAttribute('tabindex', active ? '0' : '-1');
  }, [active, editor]);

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

function content(text: string) {
  return {
    type: 'doc',
    content: text.split('\n').map((line) => ({
      type: 'paragraph',
      content: line ? [{ type: 'text', text: line }] : [],
    })),
  };
}
