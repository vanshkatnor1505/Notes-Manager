import styles from "./NotePreviewModal.module.css";

export default function NotePreviewModal({ note, onClose, onDelete }) {
  if (!note) return null;

  const type = note.file_type || "";

  function renderPreview() {
    // PDF
    if (type.includes("pdf")) {
      return (
        <iframe
          src={note.file_url}
          title={note.title}
          className={styles.iframe}
        />
      );
    }

    // Images
    if (type.includes("image")) {
      return (
        <img
          src={note.file_url}
          alt={note.title}
          className={styles.image}
        />
      );
    }

    // Text files
    if (type.includes("text")) {
      return (
        <iframe
          src={note.file_url}
          title={note.title}
          className={styles.iframe}
        />
      );
    }

    // Fallback
    return (
      <div className={styles.fallback}>
        <p>Preview not supported for this file type.</p>
        <a
          href={note.file_url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Download file
        </a>
      </div>
    );
  }

  function handleDelete() {
    const ok = confirm("Are you sure you want to delete this note?");
    if (!ok) return;

    onDelete(note);   // delete from parent
    onClose();        // close modal
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={styles.header}>
          <h3>{note.title}</h3>

          <div className={styles.headerActions}>
            <button
              className={styles.delete}
              onClick={handleDelete}
            >
              Delete
            </button>

            <button onClick={onClose}>✕</button>
          </div>
        </div>

        {/* Content */}
        <div className={styles.content}>
          {renderPreview()}
        </div>
      </div>
    </div>
  );
}
