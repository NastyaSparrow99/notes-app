import { useState } from "react";
import Welcome from "./components/Welcome";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import "./App.css";

function App() {
  const [showApp, setShowApp] = useState(false);
  const [notes, setNotes] = useState([
    { id: 1, text: "Сходить к стоматологу", done: false },
    { id: 2, text: "Купить продукты", done: true }
  ]);

  function handleStart() {
    setShowApp(true);
  }

  function addNote(text) {
    const newNote = {
      text: text,
      done: false
    };

    setNotes([...notes, newNote]);
  }

  function toggleDone(id) {
    const updatedNotes = notes.map((note) =>
      note.id === id ? { ...note, done: !note.done } : note
    );

    setNotes(updatedNotes);
  }

  if (!showApp) {
    return <Welcome onStart={handleStart} />;
  }

  return (
    <div className="app">
      <div className="notes-page">
        <h1 className="page-title">Мои заметки</h1>
        <NoteForm onAddNote={addNote} />
        <NoteList notes={notes} onToggleDone={toggleDone} />
      </div>
    </div>
  );
}

export default App;