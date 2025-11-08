// src/components/NoteList.jsx
import React from "react";
import NoteCard from "./NoteCard";

export default function NoteList({ notes, deleteNote, editNote }) {
  if (!notes || notes.length === 0) return <div className="empty">No notes yet — add one above.</div>;

  return (
    <div className="note-list">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          deleteNote={deleteNote}
          editNote={editNote}
        />
      ))}
    </div>
  );
}
