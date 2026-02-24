import styles from "./NoteCard.module.css";

export default function NoteCard({ note, onPreview, onDelete }) {
  return (
    <div
      className={styles.card}
      onClick={onPreview}
    >
      <h3 className={styles.title}>{note.title}</h3>

      <p className={styles.meta}>
        {note.subject || "No subject"}
        {note.topic && ` • ${note.topic}`}
      </p>

      {note.tags?.length > 0 && (
        <div className={styles.tags}>
          {note.tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className={styles.actions}>
        <button
          className={styles.preview}
          onClick={(e) => {
            e.stopPropagation();
            onPreview();
          }}
        >
          Preview
        </button>

        <button
          className={styles.delete}
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
