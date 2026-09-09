import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

import styles from "./CustomTextArea.module.css";

interface CustomTextAreaProps {
  name: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}

export default function CustomTextArea({
  name,
  value,
  placeholder = "Dodaj opis...",
  onChange,
}: CustomTextAreaProps) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: value,

    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  if (!editor) {
    return null;
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.toolbar}>
        <button
          type="button"
          className={editor.isActive("bold") ? styles.active : ""}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          B
        </button>

        <button
          type="button"
          className={editor.isActive("italic") ? styles.active : ""}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          I
        </button>

        <button
          type="button"
          className={editor.isActive("underline") ? styles.active : ""}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          U
        </button>

        <span className={styles.divider} />

        <button
          type="button"
          className={editor.isActive("bulletList") ? styles.active : ""}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          •
        </button>

        <button
          type="button"
          className={editor.isActive("orderedList") ? styles.active : ""}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          1.
        </button>

        <span className={styles.divider} />

        <button
          type="button"
          disabled={!editor.can().undo()}
          onClick={() => editor.chain().focus().undo().run()}
        >
          ↶
        </button>

        <button
          type="button"
          disabled={!editor.can().redo()}
          onClick={() => editor.chain().focus().redo().run()}
        >
          ↷
        </button>
      </div>

      <div className={styles.editor}>
        <EditorContent editor={editor} />
        
        {!editor.getText() && (
          <div className={styles.placeholder}>
            {placeholder}
          </div>
        )}
      </div>

      <input type="hidden" name={name} value={value} />
    </div>
  );
}