import React, { useState, useEffect } from 'react';
import { PlusIcon } from '@heroicons/react/outline';
import { tasksAPI } from '../../services/api';
import TaskCard from '../UI/TaskCard';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await tasksAPI.getTasks();
      setTasks(response.data);
    } catch (error) {
      setError('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    try {
      const response = await tasksAPI.createTask({ title: newTask });
      setTasks([response.data, ...tasks]);
      setNewTask('');
    } catch (error) {
      setError('Failed to create task');
    }
  };

  const handleUpdateTask = async (id, updatedTask) => {
    try {
      const response = await tasksAPI.updateTask(id, updatedTask);
      setTasks(tasks.map(task => 
        task._id === id ? response.data : task
      ));
    } catch (error) {
      setError('Failed to update task');
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await tasksAPI.deleteTask(id);
      setTasks(tasks.filter(task => task._id !== id));
    } catch (error) {
      setError('Failed to delete task');
    }
  };

  const pendingTasks = tasks.filter(task => task.status === 'pending');
  const completedTasks = tasks.filter(task => task.status === 'completed');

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

      {/* Add Task Form */}
      <form onSubmit={handleCreateTask} className="flex space-x-2">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center space-x-2"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Add Task</span>
        </button>
      </form>

      {/* Task Stats */}
      <div className="flex space-x-4 text-sm text-gray-600">
        <span>Total: {tasks.length}</span>
        <span>Pending: {pendingTasks.length}</span>
        <span>Completed: {completedTasks.length}</span>
      </div>

      {/* Tasks List */}
      <div className="space-y-3">
        {tasks.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>No tasks yet. Create your first task!</p>
          </div>
        ) : (
          <>
            {/* Pending Tasks */}
            {pendingTasks.map(task => (
              <TaskCard
                key={task._id}
                task={task}
                onUpdate={handleUpdateTask}
                onDelete={handleDeleteTask}
              />
            ))}
            
            {/* Completed Tasks */}
            {completedTasks.length > 0 && (
              <>
                <div className="pt-4 pb-2">
                  <h3 className="text-sm font-medium text-gray-500">
                    Completed ({completedTasks.length})
                  </h3>
                </div>
                {completedTasks.map(task => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onUpdate={handleUpdateTask}
                    onDelete={handleDeleteTask}
                  />
                ))}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Tasks;