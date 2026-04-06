import { useState } from "react";
import "./NoteForm.css";

function NoteForm({ onAddNote }) {
  const [inputValue, setInputValue] = useState("");

  function handleAdd() {
    if (inputValue.trim() === "") return;

    onAddNote(inputValue);
    setInputValue("");
  }

  return (
    <div className="note-form">
      <textarea
        className="note-input"
        placeholder="Напиши свою заметку..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      <button className="add-button" onClick={handleAdd}>
        Добавить
      </button>
    </div>
  );
}

export default NoteForm;