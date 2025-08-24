import React, { useState, useEffect } from 'react';
import { PlusIcon } from '@heroicons/react/outline';
import { notesAPI } from '../../services/api';
import NoteCard from '../UI/NoteCard';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newNote, setNewNote] = useState({ title: '', content: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await notesAPI.getNotes();
      setNotes(response.data);
    } catch (error) {
      setError('Failed to fetch notes');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNote = async (e) => {
    e.preventDefault();
    if (!newNote.title.trim() || !newNote.content.trim()) return;

    try {
      const response = await notesAPI.createNote(newNote);
      setNotes([response.data, ...notes]);
      setNewNote({ title: '', content: '' });
      setShowForm(false);
    } catch (error) {
      setError('Failed to create note');
    }
  };

  const handleUpdateNote = async (id, updatedNote) => {
    try {
      const response = await notesAPI.updateNote(id, updatedNote);
      setNotes(notes.map(note => 
        note._id === id ? response.data : note
      ));
    } catch (error) {
      setError('Failed to update note');
    }
  };

  const handleDeleteNote = async (id) => {
    try {
      await notesAPI.deleteNote(id);
      setNotes(notes.filter(note => note._id !== id));
    } catch (error) {
      setError('Failed to delete note');
    }
  };

  const handleChange = (e) => {
    setNewNote({
      ...newNote,
      [e.target.name]: e.target.value
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Add Note Button/Form */}
      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        >
          <div className="flex items-center justify-center space-x-2 text-gray-600">
            <PlusIcon className="h-6 w-6" />
            <span>Add a new note</span>
          </div>
        </button>
      ) : (
        <form onSubmit={handleCreateNote} className="p-4 bg-white rounded-lg card-shadow">
          <div className="space-y-4">
            <input
              type="text"
              name="title"
              value={newNote.title}
              onChange={handleChange}
              placeholder="Note title..."
              className="w-full px-3 py-2 text-lg font-semibold border-0 border-b-2 border-gray-200 focus:outline-none focus:border-blue-500"
              autoFocus
            />
            <textarea
              name="content"
              value={newNote.content}
              onChange={handleChange}
              placeholder="Write your note here..."
              rows="4"
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setNewNote({ title: '', content: '' });
                }}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Save Note
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Notes Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {notes.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            <p>No notes yet. Create your first note!</p>
          </div>
        ) : (
          notes.map(note => (
            <NoteCard
              key={note._id}
              note={note}
              onUpdate={handleUpdateNote}
              onDelete={handleDeleteNote}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Notes;