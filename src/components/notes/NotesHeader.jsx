export default function NotesHeader({ onAdd }) {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "24px"
    }}>
      <h1>Notes</h1>
      <button onClick={onAdd}>+ Add Note</button>
    </div>
  );
}
