// src/components/NoteForm.jsx
import React, { useState } from "react";

export default function NoteForm({ addNote }) {
  const [text, setText] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addNote(text);
    setText("");
  };

  return (
    <form className="note-form" onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="Write a new note..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}
