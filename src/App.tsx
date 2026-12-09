/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  DollarSign, 
  CheckSquare, 
  Clock, 
  Users, 
  Bot
} from 'lucide-react';
import { BudgetItem, TaskItem, ReminderItem, VendorItem } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingHero } from './components/LandingHero';
import { AIPlannerTab } from './components/AIPlannerTab';
import { BudgetTab } from './components/BudgetTab';
import { ChecklistTab } from './components/ChecklistTab';
import { RemindersTab } from './components/RemindersTab';
import { VendorsTab } from './components/VendorsTab';

export default function App() {
  const [viewMode, setViewMode] = useState<'landing' | 'app'>('landing');
  const [activeTab, setActiveTab] = useState<'ai' | 'budget' | 'checklist' | 'reminders' | 'vendors'>('ai');

  // Event Details State
  const [eventName, setEventName] = useState('Global Tech Summit 2026');
  const [eventDate, setEventDate] = useState('2026-09-15');
  const [guestCount, setGuestCount] = useState(350);
  const [eventBudgetLimit, setEventBudgetLimit] = useState(25000);

  // AI Planner State
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [appliedAiStatus, setAppliedAiStatus] = useState(false);

  // Budget State
  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>([
    { id: '1', name: 'Convention Center Main Hall', category: 'Venue', cost: 12000 },
    { id: '2', name: 'Catered Lunch & Coffee Bar', category: 'Food & Drink', cost: 6500 },
    { id: '3', name: 'Stage Production & AV', category: 'Equipment', cost: 4000 },
  ]);

  // Checklist State
  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    const saved = localStorage.getItem('neo_event_tasks');
    return saved ? JSON.parse(saved) : [
      { id: '1', text: 'Confirm keynotes & speaker roster', category: 'Program', completed: true },
      { id: '2', text: 'Finalize catering menu & dietary options', category: 'Food', completed: false },
      { id: '3', text: 'Print attendee badges and welcome kits', category: 'Logistics', completed: false },
    ];
  });

  // Reminders State
  const [reminders, setReminders] = useState<ReminderItem[]>([
    { id: '1', title: 'Final venue walkthrough with manager', time: '2026-09-01 11:00 AM' },
    { id: '2', title: 'Speaker slide deck deadline', time: '2026-09-08 05:00 PM' },
  ]);

  // Vendors State
  const [vendors, setVendors] = useState<VendorItem[]>([
    { id: '1', name: 'Elite Culinary Services', role: 'Catering', phone: '+1 (555) 321-9876', email: 'vip@eliteculinary.com', status: 'Booked' },
    { id: '2', name: 'Apex Audio & Vision', role: 'AV Systems', phone: '+1 (555) 654-3210', email: 'tech@apexav.io', status: 'Booked' },
  ]);

  // Persistence
  useEffect(() => {
    localStorage.setItem('neo_event_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const totalBudgetSpent = budgetItems.reduce((acc, item) => acc + item.cost, 0);
  const budgetPercentage = Math.min(100, Math.round((totalBudgetSpent / eventBudgetLimit) * 100));

  // Live Gemini AI Generator Handler
  const handleGenerateAI = async (promptOverride?: string) => {
    const promptToUse = promptOverride || aiPrompt;
    if (!promptToUse.trim()) return;

    setAiLoading(true);
    setAiResponse('');
    setAppliedAiStatus(false);

    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Event Name: ${eventName}, Guests: ${guestCount}, Budget: $${eventBudgetLimit}. Request: ${promptToUse}. Return your response in clean human-readable prose with bullet points, NOT raw JSON code blocks.`,
          systemInstruction: 'You are an expert Neo-Brutalist AI event producer powered by Gemini 3.5. Provide live, structured, high-impact recommendations including actionable timeline items and budget estimates in clean markdown prose with bullet points.'
        })
      });
      const data = await res.json();
      if (data.error) {
        setAiResponse(`❌ Error: ${data.error}`);
      } else {
        setAiResponse(data.result);
      }
    } catch (err: any) {
      setAiResponse(`❌ Error: ${err.message || 'Network error'}`);
    } finally {
      setAiLoading(false);
    }
  };

  // Helper to format or parse any JSON/code response into clean human prose
  const cleanAiResponse = (text: string) => {
    let cleaned = text.replace(/^```[a-z]*\n?/i, '').replace(/```\s*$/, '').trim();
    try {
      const parsed = JSON.parse(cleaned);
      if (typeof parsed === 'object' && parsed !== null) {
        let output = '';
        if (parsed.event_meta) {
          output += `Event Overview: ${parsed.event_meta.name || ''}\n`;
          output += `• Capacity: ${parsed.event_meta.capacity || ''}\n`;
          output += `• Total Budget: $${parsed.event_meta.total_budget || ''}\n`;
          output += `• Aesthetic: ${parsed.event_meta.aesthetic || ''}\n\n`;
        }
        if (Array.isArray(parsed.budget_allocation)) {
          output += `Budget Allocation:\n`;
          parsed.budget_allocation.forEach((b: any) => {
            output += `• ${b.category}: $${b.cost} (${b.notes || ''})\n`;
          });
          output += '\n';
        }
        if (Array.isArray(parsed.itinerary) || Array.isArray(parsed.timeline)) {
          output += `Timeline & Itinerary:\n`;
          (parsed.itinerary || parsed.timeline).forEach((item: any) => {
            output += `• ${item.time || item.phase || ''}: ${item.activity || item.description || ''}\n`;
          });
        }
        if (Array.isArray(parsed.recommendations) || Array.isArray(parsed.checklist)) {
          output += `Recommendations & Checklist:\n`;
          (parsed.recommendations || parsed.checklist).forEach((rec: any) => {
            output += `• ${typeof rec === 'string' ? rec : (rec.task || rec.title || JSON.stringify(rec))}\n`;
          });
        }
        return output || cleaned;
      }
    } catch (e) {
      // not json, return cleaned text
    }
    return cleaned;
  };

  // Apply AI Plan live to dashboard
  const handleApplyAiPlan = () => {
    const aiTask1: TaskItem = { id: Date.now().toString(), text: `Execute AI Strategy: ${aiPrompt.slice(0, 40)}...`, category: 'Program', completed: false };
    const aiTask2: TaskItem = { id: (Date.now() + 1).toString(), text: 'Review AI recommended catering & stage layout', category: 'Logistics', completed: false };
    const aiBudget: BudgetItem = { id: Date.now().toString(), name: 'AI Recommended Production Reserve', category: 'Miscellaneous', cost: 1500 };

    setTasks([aiTask1, aiTask2, ...tasks]);
    setBudgetItems(prev => [...prev, aiBudget]);
    setAppliedAiStatus(true);
  };

  return (
    <div className="min-h-screen bg-[#ffe17c] text-[#000000] font-sans selection:bg-black selection:text-[#ffe17c]">
      <Navbar 
        viewMode={viewMode} 
        setViewMode={setViewMode} 
        setActiveTab={setActiveTab} 
      />

      {viewMode === 'landing' && (
        <LandingHero 
          onLaunchApp={(tab) => { setViewMode('app'); setActiveTab(tab); }}
          eventName={eventName}
          eventBudgetLimit={eventBudgetLimit}
          budgetPercentage={budgetPercentage}
          completedTasksCount={tasks.filter(t => t.completed).length}
          totalTasksCount={tasks.length}
        />
      )}

      {viewMode === 'app' && (
        <main className="max-w-7xl mx-auto px-6 py-10 space-y-8 animate-fadeIn">
          {/* App Header & Navigation */}
          <div className="bg-white border-2 border-black p-6 rounded-2xl neo-shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setViewMode('landing')}
                className="bg-zinc-100 border-2 border-black px-4 py-2 rounded-xl text-xs font-black neo-btn focus:outline-none focus:ring-2 focus:ring-black"
              >
                ← Back to Home
              </button>
              <div>
                <h2 className="text-xl font-black">{eventName}</h2>
                <p className="text-xs font-bold text-zinc-600">{eventDate} • {guestCount} Guests • Budget: ${eventBudgetLimit.toLocaleString()}</p>
              </div>
            </div>

            {/* App Tabs */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Dashboard Management Tabs">
              {[
                { id: 'ai', label: 'AI Planner', icon: Bot },
                { id: 'budget', label: 'Budget', icon: DollarSign },
                { id: 'checklist', label: 'Checklist', icon: CheckSquare },
                { id: 'reminders', label: 'Reminders', icon: Clock },
                { id: 'vendors', label: 'Vendors', icon: Users },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-black border-2 border-black neo-btn focus:outline-none focus:ring-2 focus:ring-black ${
                      isActive ? 'bg-black text-[#ffe17c]' : 'bg-white text-black'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {activeTab === 'ai' && (
            <AIPlannerTab 
              eventName={eventName}
              setEventName={setEventName}
              guestCount={guestCount}
              setGuestCount={setGuestCount}
              eventBudgetLimit={eventBudgetLimit}
              setEventBudgetLimit={setEventBudgetLimit}
              aiPrompt={aiPrompt}
              setAiPrompt={setAiPrompt}
              aiLoading={aiLoading}
              aiResponse={aiResponse}
              appliedAiStatus={appliedAiStatus}
              onGenerateAI={handleGenerateAI}
              onApplyAiPlan={handleApplyAiPlan}
              cleanAiResponse={cleanAiResponse}
            />
          )}

          {activeTab === 'budget' && (
            <BudgetTab 
              budgetItems={budgetItems}
              setBudgetItems={setBudgetItems}
              eventBudgetLimit={eventBudgetLimit}
            />
          )}

          {activeTab === 'checklist' && (
            <ChecklistTab 
              tasks={tasks}
              setTasks={setTasks}
            />
          )}

          {activeTab === 'reminders' && (
            <RemindersTab 
              reminders={reminders}
              setReminders={setReminders}
            />
          )}

          {activeTab === 'vendors' && (
            <VendorsTab 
              vendors={vendors}
              setVendors={setVendors}
            />
          )}
        </main>
      )}

      <Footer />
    </div>
  );
}
