import NoteCard from "./NoteCard";
import "./NoteList.css";

function NoteList({ notes, onToggleDone }) {
  return (
    <div className="notes-list">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onToggleDone={onToggleDone}
        />
      ))}
    </div>
  );
}

export default NoteList;