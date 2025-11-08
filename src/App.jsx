// src/App.jsx
import React, { useEffect, useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

const LOCAL_KEY = "notes_app_v1"; // change if you break data format

export default function App() {
  const [notes, setNotes] = useState([]);
  const [query, setQuery] = useState("");

  // Load once on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      if (raw) setNotes(JSON.parse(raw));
    } catch (e) {
      console.error("Failed to parse notes from localStorage", e);
    }
  }, []);

  // Persist whenever notes change
  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(notes));
  }, [notes]);

  // CRUD functions
  const addNote = (text) => {
    const newNote = {
      id: Date.now(),
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const editNote = (id, newText) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, text: newText } : n))
    );
  };

  const filtered = notes.filter((n) =>
    n.text.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="app">
      <div className="header">
        <h1>📝 Notes</h1>
        <input
          className="search"
          placeholder="Search notes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <NoteForm addNote={addNote} />

      <NoteList
        notes={filtered}
        deleteNote={deleteNote}
        editNote={editNote}
      />
    </div>
  );
}
