import NoteCard from "./NoteCard";

export default function NotesGrid({ notes, onPreview, onDelete }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
      gap: "16px"
    }}>
      {notes.map(note => (
        <NoteCard
          key={note.id}
          note={note}
          onPreview={() => onPreview(note)}
          onDelete={() => onDelete(note)}
        />
      ))}
    </div>
  );
}
