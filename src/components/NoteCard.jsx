import "./NoteCard.css";

function NoteCard({ note, onToggleDone }) {
  return (
    <div className="note-card">
      <p className={note.done ? "note-text done" : "note-text"}>
        {note.text}
      </p>

      <button
        className={note.done ? "status-button done-btn" : "status-button"}
        onClick={() => onToggleDone(note.id)}
      >
        {note.done ? "Сделано" : "Не сделано"}
      </button>
    </div>
  );
}

export default NoteCard;