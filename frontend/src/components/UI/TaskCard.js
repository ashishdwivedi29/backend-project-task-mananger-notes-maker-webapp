import React, { useState } from 'react';
import { CheckIcon, XIcon, PencilIcon } from '@heroicons/react/outline';

const TaskCard = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const handleStatusToggle = () => {
    onUpdate(task._id, {
      ...task,
      status: task.status === 'pending' ? 'completed' : 'pending'
    });
  };

  const handleEdit = () => {
    if (isEditing) {
      onUpdate(task._id, { ...task, title: editTitle });
    }
    setIsEditing(!isEditing);
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setIsEditing(false);
  };

  return (
    <div className={`p-4 rounded-lg card-shadow transition-all duration-200 ${
      task.status === 'completed' ? 'bg-green-50 border-l-4 border-green-400' : 'bg-white border-l-4 border-blue-400'
    }`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 flex-1">
          <button
            onClick={handleStatusToggle}
            className={`flex-shrink-0 h-5 w-5 rounded-full border-2 flex items-center justify-center transition-colors ${
              task.status === 'completed'
                ? 'bg-green-500 border-green-500 text-white'
                : 'border-gray-300 hover:border-green-400'
            }`}
          >
            {task.status === 'completed' && <CheckIcon className="h-3 w-3" />}
          </button>
          
          {isEditing ? (
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="flex-1 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
          ) : (
            <span className={`flex-1 ${
              task.status === 'completed' ? 'line-through text-gray-500' : 'text-gray-900'
            }`}>
              {task.title}
            </span>
          )}
        </div>
        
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
                onClick={() => onDelete(task._id)}
                className="p-1 text-red-600 hover:text-red-800"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;