import React from 'react';
import '../styles/components.css';

export default function NoteItem({ note, onEdit, onDelete }) {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: '#4caf50',
      medium: '#ff9800',
      high: '#f44336',
    };
    return colors[priority] || '#999';
  };

  return (
    <div className="note-item">
      <div className="note-header">
        <h3>{note.title}</h3>
        <span className="priority-badge" style={{ backgroundColor: getPriorityColor(note.priority) }}>
          {note.priority.charAt(0).toUpperCase() + note.priority.slice(1)}
        </span>
      </div>

      {note.content && <p className="note-content">{note.content}</p>}

      <div className="note-footer">
        <small className="note-date">{formatDate(note.created_at)}</small>
        <div className="note-actions">
          <button onClick={() => onEdit(note)} className="btn btn-sm btn-edit">
            Edit
          </button>
          <button onClick={() => onDelete(note.id)} className="btn btn-sm btn-delete">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
