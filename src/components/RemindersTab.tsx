import React, { useState } from 'react';
import { Clock, Plus, Trash2 } from 'lucide-react';
import { ReminderItem } from '../types';

interface RemindersTabProps {
  reminders: ReminderItem[];
  setReminders: React.Dispatch<React.SetStateAction<ReminderItem[]>>;
}

export const RemindersTab: React.FC<RemindersTabProps> = ({ reminders, setReminders }) => {
  const [newReminderTitle, setNewReminderTitle] = useState('');
  const [newReminderTime, setNewReminderTime] = useState('');

  const handleAddReminder = () => {
    if (!newReminderTitle.trim() || !newReminderTime.trim()) return;
    const rem: ReminderItem = {
      id: Date.now().toString(),
      title: newReminderTitle,
      time: newReminderTime,
    };
    setReminders([...reminders, rem]);
    setNewReminderTitle('');
    setNewReminderTime('');
  };

  return (
    <div className="bg-white border-2 border-black p-8 rounded-3xl neo-shadow-lg space-y-6">
      <div className="flex items-center space-x-3 pb-6 border-b-2 border-black">
        <div className="p-3 bg-[#ffe17c] border-2 border-black rounded-xl neo-shadow-sm">
          <Clock className="w-6 h-6 text-black" />
        </div>
        <div>
          <h3 className="text-2xl font-black">Reminders & Countdown</h3>
          <p className="text-xs font-bold text-zinc-600">Schedule critical event deadlines and alarms.</p>
        </div>
      </div>

      {/* Add Reminder Form */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-zinc-50 p-4 rounded-2xl border-2 border-black">
        <div>
          <label htmlFor="reminderTitleInput" className="text-xs font-black uppercase block mb-1">Reminder Title</label>
          <input
            id="reminderTitleInput"
            type="text"
            value={newReminderTitle}
            onChange={(e) => setNewReminderTitle(e.target.value)}
            placeholder="e.g. Final venue check"
            className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>
        <div>
          <label htmlFor="reminderTimeInput" className="text-xs font-black uppercase block mb-1">Date & Time</label>
          <input
            id="reminderTimeInput"
            type="text"
            value={newReminderTime}
            onChange={(e) => setNewReminderTime(e.target.value)}
            placeholder="e.g. 2026-09-10 02:00 PM"
            className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>
        <div className="flex items-end">
          <button
            onClick={handleAddReminder}
            className="w-full bg-black text-white font-black py-3 rounded-xl text-sm neo-btn neo-shadow-sm flex items-center justify-center space-x-1 focus:outline-none focus:ring-2 focus:ring-black"
          >
            <Plus className="w-4 h-4" />
            <span>Set Reminder</span>
          </button>
        </div>
      </div>

      {/* Reminders List */}
      <div className="space-y-3">
        {reminders.map((rem) => (
          <div key={rem.id} className="bg-white border-2 border-black p-4 rounded-2xl neo-shadow-sm flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-[#b7c6c2] border border-black rounded-lg">
                <Clock className="w-5 h-5 text-black" />
              </div>
              <div>
                <h4 className="font-black text-base">{rem.title}</h4>
                <p className="text-xs font-bold text-zinc-600">{rem.time}</p>
              </div>
            </div>
            <button
              onClick={() => setReminders(reminders.filter(r => r.id !== rem.id))}
              className="p-2 text-red-600 hover:bg-red-50 rounded-lg border border-transparent hover:border-black transition-all focus:outline-none focus:ring-2 focus:ring-red-500"
              aria-label={`Delete reminder ${rem.title}`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
