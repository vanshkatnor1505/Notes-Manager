import { useEffect, useState, useCallback } from "react";
import { useUsername } from "../../hooks/useUsername";
import { getNotes, deleteNote } from "../../services/notes.service";

import AddNoteModal from "../../components/notes/AddNoteModal";
import NotePreviewModal from "../../components/notes/NotePreviewModal";
import NotesGrid from "../../components/notes/NotesGrid";

import styles from "./Notes.module.css";

export default function Notes() {
  const { getUsername } = useUsername();
  const username = getUsername();

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [previewNote, setPreviewNote] = useState(null);

  const loadNotes = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getNotes(username);
      setNotes(data);
    } catch (err) {
      console.error("Failed to load notes:", err);
      setNotes([]);
    }
    setLoading(false);
  }, [username]);

  useEffect(() => {
    if (!username) return;
    // defer to avoid synchronous setState inside effect
    const t = setTimeout(() => loadNotes(), 0);
    return () => clearTimeout(t);
  }, [username, loadNotes]);

  async function handleDelete(note) {
    if (!confirm("Delete this note?")) return;
    await deleteNote(note);
    setNotes((prev) => prev.filter((n) => n.id !== note.id));
  }

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div>
          <h1 className={styles.title}>Your Notes</h1>
          <p className={styles.subtitle}>Browse and manage your study notes. Quick preview available on click.</p>
        </div>

        <div>
          <button className={styles.addBtn} onClick={() => setShowAdd(true)}>
            + Add Note
          </button>
        </div>
      </header>

      {/* Loading */}
      {loading && <p className={styles.info}>Loading notes...</p>}

      {/* Empty State */}
      {!loading && notes.length === 0 && (
        <div className={styles.empty}>
          <h3>No notes yet 📂</h3>
          <p>Add your first note to get started.</p>
        </div>
      )}

      {/* Notes Grid */}
      {!loading && notes.length > 0 && (
        <NotesGrid
          notes={notes}
          onPreview={setPreviewNote}
          onDelete={handleDelete}
        />
      )}

      {/* Add Note Modal */}
      {showAdd && (
        <AddNoteModal onClose={() => setShowAdd(false)} onAdded={loadNotes} />
      )}

      {/* Preview Modal */}
      {previewNote && (
        <NotePreviewModal
          note={previewNote}
          onClose={() => setPreviewNote(null)}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
