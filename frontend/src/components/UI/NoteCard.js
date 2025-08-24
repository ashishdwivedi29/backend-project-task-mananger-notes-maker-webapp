import React, { useState } from 'react';
import { PencilIcon, XIcon, CheckIcon } from '@heroicons/react/outline';

const NoteCard = ({ note, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: note.title,
    content: note.content
  });

  const handleEdit = () => {
    if (isEditing) {
      onUpdate(note._id, editData);
    }
    setIsEditing(!isEditing);
  };

  const handleCancel = () => {
    setEditData({ title: note.title, content: note.content });
    setIsEditing(false);
  };

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="p-4 rounded-lg card-shadow bg-white transition-all duration-200 hover:shadow-md">
      <div className="flex items-start justify-between mb-3">
        {isEditing ? (
          <input
            type="text"
            name="title"
            value={editData.title}
            onChange={handleChange}
            className="flex-1 text-lg font-semibold px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />
        ) : (
          <h3 className="text-lg font-semibold text-gray-900 flex-1">
            {note.title}
          </h3>
        )}
        
        <div className="flex items-center space-x-2 ml-4">
          {isEditing ? (
            <>
              <button
                onClick={handleEdit}
                className="p-1 text-green-600 hover:text-green-800"
              >
                <CheckIcon className="h-4 w-4" />
              </button>
              <button
                onClick={handleCancel}
                className="p-1 text-red-600 hover:text-red-800"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={handleEdit}
                className="p-1 text-blue-600 hover:text-blue-800"
              >
                <PencilIcon className="h-4 w-4" />
              </button>
              <button
                onClick={() => onDelete(note._id)}
                className="p-1 text-red-600 hover:text-red-800"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </div>
      
      {isEditing ? (
        <textarea
          name="content"
          value={editData.content}
          onChange={handleChange}
          rows="4"
          className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />
      ) : (
        <p className="text-gray-700 whitespace-pre-wrap break-words">
          {note.content}
        </p>
      )}
      
      <div className="mt-3 text-xs text-gray-500">
        {new Date(note.updatedAt).toLocaleDateString()}
      </div>
    </div>
  );
};

export default NoteCard;