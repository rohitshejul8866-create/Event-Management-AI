import React, { useState } from 'react';
import { CheckSquare, Plus, Trash2, CheckCircle, Circle } from 'lucide-react';
import { TaskItem } from '../types';

interface ChecklistTabProps {
  tasks: TaskItem[];
  setTasks: React.Dispatch<React.SetStateAction<TaskItem[]>>;
}

export const ChecklistTab: React.FC<ChecklistTabProps> = ({ tasks, setTasks }) => {
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState('General');

  const handleAddTask = () => {
    if (!newTaskText.trim()) return;
    const newTask: TaskItem = {
      id: Date.now().toString(),
      text: newTaskText,
      category: newTaskCategory,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setNewTaskText('');
  };

  return (
    <div className="bg-white border-2 border-black p-8 rounded-3xl neo-shadow-lg space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b-2 border-black">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-[#ffe17c] border-2 border-black rounded-xl neo-shadow-sm">
            <CheckSquare className="w-6 h-6 text-black" />
          </div>
          <div>
            <h3 className="text-2xl font-black">Event Task Checklist</h3>
            <p className="text-xs font-bold text-zinc-600">Track execution milestones across your production lifecycle.</p>
          </div>
        </div>
        <div className="bg-black text-white px-5 py-3 rounded-2xl neo-shadow-sm text-right">
          <p className="text-xs font-black uppercase text-[#ffe17c]">Completed Tasks</p>
          <p className="text-xl font-black">{tasks.filter(t => t.completed).length} / {tasks.length}</p>
        </div>
      </div>

      {/* Add Task Form */}
      <div className="flex gap-3">
        <label htmlFor="newTaskInput" className="sr-only">Enter a new milestone task</label>
        <input
          id="newTaskInput"
          type="text"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          placeholder="Enter a new milestone task..."
          className="flex-1 bg-zinc-50 border-2 border-black rounded-2xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-black"
        />
        <label htmlFor="taskCategorySelect" className="sr-only">Task category</label>
        <select
          id="taskCategorySelect"
          value={newTaskCategory}
          onChange={(e) => setNewTaskCategory(e.target.value)}
          className="bg-zinc-50 border-2 border-black rounded-2xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-black"
        >
          <option value="General">General</option>
          <option value="Venue">Venue</option>
          <option value="Program">Program</option>
          <option value="Food">Food</option>
          <option value="Logistics">Logistics</option>
        </select>
        <button
          onClick={handleAddTask}
          className="bg-black text-white font-black px-6 py-3 rounded-2xl text-sm neo-btn neo-shadow-sm flex items-center space-x-1 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-black"
        >
          <Plus className="w-4 h-4" />
          <span>Add Task</span>
        </button>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            onClick={() => setTasks(tasks.map(t => t.id === task.id ? { ...t, completed: !t.completed } : t))}
            className={`border-2 border-black p-4 rounded-2xl flex items-center justify-between cursor-pointer neo-shadow-sm transition-all ${
              task.completed ? 'bg-[#b7c6c2]/40' : 'bg-white'
            }`}
            role="checkbox"
            aria-checked={task.completed}
            tabIndex={0}
          >
            <div className="flex items-center space-x-3">
              {task.completed ? (
                <CheckCircle className="w-6 h-6 text-black fill-[#ffe17c] flex-shrink-0" />
              ) : (
                <Circle className="w-6 h-6 text-zinc-400 flex-shrink-0" />
              )}
              <div>
                <p className={`font-black text-base ${task.completed ? 'line-through text-zinc-500' : 'text-black'}`}>
                  {task.text}
                </p>
                <span className="text-xs font-bold bg-black text-[#ffe17c] px-2 py-0.5 rounded-md">
                  {task.category}
                </span>
              </div>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setTasks(tasks.filter(t => t.id !== task.id));
              }}
              className="p-2 text-red-600 hover:bg-red-50 rounded-lg border border-transparent hover:border-black transition-all focus:outline-none focus:ring-2 focus:ring-red-500"
              aria-label={`Delete task ${task.text}`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
