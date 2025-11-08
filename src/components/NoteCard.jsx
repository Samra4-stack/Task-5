// src/components/NoteCard.jsx
import React, { useState } from "react";

export default function NoteCard({ note, deleteNote, editNote }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(note.text);

  const toggleEdit = () => {
    if (editing && value.trim()) {
      editNote(note.id, value.trim());
    } else {
      setValue(note.text);
    }
    setEditing((s) => !s);
  };

  return (
    <div className="note-card">
      <div className="note-text">
        {editing ? (
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            style={{ width: "100%", padding: 8, borderRadius: 8, border: "1px solid #e6e6e6" }}
          />
        ) : (
          <div>
            <div style={{ fontSize: 14 }}>{note.text}</div>
            <div style={{ fontSize: 12, color: "#777", marginTop: 6 }}>
              {new Date(note.createdAt).toLocaleString()}
            </div>
          </div>
        )}
      </div>

      <div className="card-actions">
        <button onClick={toggleEdit} className={editing ? "save" : ""}>
          {editing ? "Save" : "Edit"}
        </button>
        <button onClick={() => deleteNote(note.id)}>Delete</button>
      </div>
    </div>
  );
}
