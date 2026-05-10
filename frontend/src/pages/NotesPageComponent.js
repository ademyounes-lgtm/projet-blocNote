import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { notesAPI } from '../services/api';
import NoteForm from '../components/NoteForm';
import NoteList from '../components/NoteList';
import '../styles/notes.css';

export default function NotesPageComponent() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingNote, setEditingNote] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');
  const { logout } = useAuth();
  const navigate = useNavigate();

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const { data } = await notesAPI.getAll();
      setNotes(data);
    } catch (err) {
      setMessage('Failed to fetch notes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleAddNote = async (noteData) => {
    try {
      await notesAPI.create(noteData);
      setMessage('Note created successfully');
      setShowForm(false);
      fetchNotes();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Failed to create note');
    }
  };

  const handleUpdateNote = async (noteData) => {
    try {
      await notesAPI.update(editingNote.id, noteData);
      setMessage('Note updated successfully');
      setEditingNote(null);
      setShowForm(false);
      fetchNotes();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Failed to update note');
    }
  };

  const handleDeleteNote = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await notesAPI.delete(id);
        setMessage('Note deleted successfully');
        fetchNotes();
        setTimeout(() => setMessage(''), 3000);
      } catch (err) {
        setMessage('Failed to delete note');
      }
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="notes-page">
      <header className="notes-header">
        <h1>My Notes</h1>
        <button onClick={handleLogout} className="btn btn-secondary">
          Logout
        </button>
      </header>

      {message && <div className="alert alert-info">{message}</div>}

      {!showForm && (
        <button onClick={() => setShowForm(true)} className="btn btn-primary">
          + Add Note
        </button>
      )}

      {showForm && (
        <NoteForm
          note={editingNote}
          onSubmit={editingNote ? handleUpdateNote : handleAddNote}
          onCancel={() => {
            setShowForm(false);
            setEditingNote(null);
          }}
        />
      )}

      {loading ? (
        <p>Loading notes...</p>
      ) : notes.length === 0 ? (
        <p>No notes yet. Create one to get started!</p>
      ) : (
        <NoteList
          notes={notes}
          onEdit={(note) => {
            setEditingNote(note);
            setShowForm(true);
          }}
          onDelete={handleDeleteNote}
        />
      )}
    </div>
  );
}
