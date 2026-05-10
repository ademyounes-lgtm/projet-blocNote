import React from 'react';
import NoteItem from './NoteItem';
import '../styles/components.css';

export default function NoteList({ notes, onEdit, onDelete }) {
  if (!notes.length) {
    return <p className="no-notes">No notes found</p>;
  }

  return (
    <div className="note-list">
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
