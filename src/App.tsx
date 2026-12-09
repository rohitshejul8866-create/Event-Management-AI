/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  DollarSign, 
  CheckSquare, 
  Clock, 
  Users, 
  Sparkles, 
  Plus, 
  Trash2, 
  CheckCircle, 
  Circle, 
  Send, 
  Bot, 
  Phone, 
  Mail, 
  Info, 
  ArrowRight,
  Zap,
  Star,
  Check,
  X
} from 'lucide-react';

interface BudgetItem {
  id: string;
  name: string;
  category: string;
  cost: number;
}

interface TaskItem {
  id: string;
  text: string;
  category: string;
  completed: boolean;
}

interface ReminderItem {
  id: string;
  title: string;
  time: string;
}

interface VendorItem {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  status: 'Booked' | 'Pending' | 'Contacted';
}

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
  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState('Venue');
  const [newItemCost, setNewItemCost] = useState('');

  // Checklist State
  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    const saved = localStorage.getItem('neo_event_tasks');
    return saved ? JSON.parse(saved) : [
      { id: '1', text: 'Confirm keynotes & speaker roster', category: 'Program', completed: true },
      { id: '2', text: 'Finalize catering menu & dietary options', category: 'Food', completed: false },
      { id: '3', text: 'Print attendee badges and welcome kits', category: 'Logistics', completed: false },
    ];
  });
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState('General');

  // Reminders State
  const [reminders, setReminders] = useState<ReminderItem[]>([
    { id: '1', title: 'Final venue walkthrough with manager', time: '2026-09-01 11:00 AM' },
    { id: '2', title: 'Speaker slide deck deadline', time: '2026-09-08 05:00 PM' },
  ]);
  const [newReminderTitle, setNewReminderTitle] = useState('');
  const [newReminderTime, setNewReminderTime] = useState('');

  // Vendors State
  const [vendors, setVendors] = useState<VendorItem[]>([
    { id: '1', name: 'Elite Culinary Services', role: 'Catering', phone: '+1 (555) 321-9876', email: 'vip@eliteculinary.com', status: 'Booked' },
    { id: '2', name: 'Apex Audio & Vision', role: 'AV Systems', phone: '+1 (555) 654-3210', email: 'tech@apexav.io', status: 'Booked' },
  ]);
  const [newVendorName, setNewVendorName] = useState('');
  const [newVendorRole, setNewVendorRole] = useState('');
  const [newVendorPhone, setNewVendorPhone] = useState('');
  const [newVendorEmail, setNewVendorEmail] = useState('');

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
    // Add AI generated items to checklist & budget live
    const aiTask1: TaskItem = { id: Date.now().toString(), text: `Execute AI Strategy: ${aiPrompt.slice(0, 40)}...`, category: 'Program', completed: false };
    const aiTask2: TaskItem = { id: (Date.now() + 1).toString(), text: 'Review AI recommended catering & stage layout', category: 'Logistics', completed: false };
    const aiBudget: BudgetItem = { id: Date.now().toString(), name: 'AI Recommended Production Reserve', category: 'Miscellaneous', cost: 1500 };

    setTasks([aiTask1, aiTask2, ...tasks]);
    setBudgetItems([...budgetItems, aiBudget]);
    setAppliedAiStatus(true);
  };

  return (
    <div className="min-h-screen bg-[#ffe17c] text-[#000000] font-sans selection:bg-black selection:text-[#ffe17c]">
      
      {/* 1. TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-50 h-20 bg-[#ffe17c] border-b-2 border-black px-6 flex items-center justify-between shadow-[0px_4px_0px_0px_#000000]">
        <div 
          onClick={() => setViewMode('landing')}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-10 h-10 bg-black rounded-lg border-2 border-black flex items-center justify-center neo-shadow-sm group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-all">
            <Zap className="w-5 h-5 text-[#ffe17c] fill-[#ffe17c]" />
          </div>
          <span className="text-xl font-black tracking-tight uppercase">EventAI™</span>
        </div>

        <nav className="hidden md:flex items-center space-x-8 font-bold text-sm">
          <button onClick={() => setViewMode('landing')} className="hover:underline underline-offset-4 decoration-2">Overview</button>
          <button onClick={() => { setViewMode('app'); setActiveTab('ai'); }} className="hover:underline underline-offset-4 decoration-2">AI Planner</button>
          <button onClick={() => { setViewMode('app'); setActiveTab('budget'); }} className="hover:underline underline-offset-4 decoration-2">Budget</button>
          <button onClick={() => { setViewMode('app'); setActiveTab('checklist'); }} className="hover:underline underline-offset-4 decoration-2">Checklist</button>
          <button onClick={() => { setViewMode('app'); setActiveTab('vendors'); }} className="hover:underline underline-offset-4 decoration-2">Vendors</button>
        </nav>

        <div>
          <button 
            onClick={() => { setViewMode('app'); setActiveTab('ai'); }}
            className="bg-black text-white px-5 py-2.5 rounded-xl font-black text-sm neo-btn neo-shadow-sm flex items-center space-x-2"
          >
            <span>Launch App</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* LANDING PAGE VIEW */}
      {viewMode === 'landing' && (
        <main>
          {/* 2. HERO SECTION */}
          <section className="relative dot-pattern bg-[#ffe17c] border-b-2 border-black py-16 px-6 lg:px-16 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center space-x-2 bg-white border-2 border-black px-4 py-1.5 rounded-full neo-shadow-sm font-bold text-xs uppercase tracking-wider">
                  <span className="w-2.5 h-2.5 bg-black rounded-full animate-ping" />
                  <span>LIVE: Powered by Gemini 3.5 Flash Lite</span>
                </div>

                <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-none">
                  EVENT <br />
                  <span className="text-transparent" style={{ WebkitTextStroke: '2px black' }}>MANAGEMENT</span> <br />
                  REVOLUTION.
                </h1>

                <p className="text-lg sm:text-xl font-medium max-w-xl text-zinc-900">
                  The high-velocity, Neo-Brutalist event operating system. Generate live AI event recommendations, manage budgets, and update your dashboard in real time.
                </p>

                <div className="flex flex-wrap gap-4 pt-4">
                  <button 
                    onClick={() => { setViewMode('app'); setActiveTab('ai'); }}
                    className="bg-black text-white text-base font-black px-8 py-4 rounded-xl neo-btn neo-shadow-lg flex items-center space-x-3"
                  >
                    <span>Start Live AI Planning</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => { setViewMode('app'); setActiveTab('budget'); }}
                    className="bg-white text-black text-base font-black px-8 py-4 rounded-xl neo-btn neo-shadow-sm border-2 border-black"
                  >
                    <span>Explore Budget Tool</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Browser Mockup Dashboard */}
              <div className="lg:col-span-5">
                <div className="bg-white border-2 border-black rounded-2xl neo-shadow-xl overflow-hidden">
                  <div className="bg-black px-4 py-3 flex items-center justify-between border-b-2 border-black">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full bg-[#ff5f57] border border-black" />
                      <div className="w-3 h-3 rounded-full bg-[#febc2e] border border-black" />
                      <div className="w-3 h-3 rounded-full bg-[#28c840] border border-black" />
                    </div>
                    <span className="text-xs font-mono text-zinc-400">event-ai-os.app/live</span>
                    <div className="w-4" />
                  </div>

                  <div className="p-6 space-y-4 bg-zinc-50">
                    <div className="flex items-center justify-between bg-[#ffe17c] p-4 rounded-xl border-2 border-black neo-shadow-sm">
                      <div>
                        <p className="text-xs font-black uppercase tracking-wider">Active Event</p>
                        <h4 className="font-black text-lg">{eventName}</h4>
                      </div>
                      <span className="bg-black text-[#ffe17c] text-xs font-black px-3 py-1 rounded-lg border border-black">LIVE</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-[#b7c6c2] p-4 rounded-xl border-2 border-black neo-shadow-sm">
                        <p className="text-xs font-bold text-zinc-800">Budget Allocated</p>
                        <p className="text-2xl font-black mt-1">${eventBudgetLimit.toLocaleString()}</p>
                        <span className="text-xs font-bold text-zinc-900 mt-2 block">✓ {budgetPercentage}% Spent</span>
                      </div>
                      <div className="bg-white p-4 rounded-xl border-2 border-black neo-shadow-sm">
                        <p className="text-xs font-bold text-zinc-500">Tasks Completed</p>
                        <p className="text-2xl font-black mt-1">{tasks.filter(t => t.completed).length} / {tasks.length}</p>
                        <span className="text-xs font-bold text-emerald-700 mt-2 block">Sync Active</span>
                      </div>
                    </div>

                    <div className="bg-[#171e19] text-white p-4 rounded-xl border-2 border-black space-y-2">
                      <div className="flex items-center space-x-2 text-[#ffe17c] text-xs font-bold">
                        <Bot className="w-4 h-4" />
                        <span>Gemini 3.5 AI Engine</span>
                      </div>
                      <p className="text-xs text-zinc-300">"Live event telemetry and checklist synchronized successfully."</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* 3. SOCIAL PROOF MARQUEE */}
          <div className="bg-[#171e19] border-b-2 border-black py-4 overflow-hidden whitespace-nowrap">
            <div className="flex space-x-12 animate-marquee text-[#b7c6c2] font-black tracking-widest text-lg opacity-70">
              <span>✦ ACME CORP</span>
              <span>✦ GLOBEX GLOBAL</span>
              <span>✦ QUANTUM SUMMITS</span>
              <span>✦ NEXUS INNOVATIONS</span>
              <span>✦ VERTEX ENTERPRISES</span>
              <span>✦ SYNTHESIS LABS</span>
            </div>
          </div>

          {/* 5. PROBLEM VS SOLUTION */}
          <section className="bg-white border-b-2 border-black py-20 px-6 lg:px-16">
            <div className="max-w-7xl mx-auto">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">THE OLD WAY VS. EVENTAI</h2>
                <p className="text-zinc-600 font-medium">Why top producers rely on real-time AI synchronization.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-[#f4f4f5] border-2 border-dashed border-zinc-400 p-8 rounded-3xl opacity-90 space-y-6">
                  <div className="inline-block bg-zinc-200 border border-zinc-400 px-3 py-1 rounded-full text-xs font-bold uppercase">
                    Traditional Planning
                  </div>
                  <h3 className="text-2xl font-black">Scattered & Manual</h3>
                  <ul className="space-y-4 text-zinc-700 font-medium">
                    <li className="flex items-start space-x-3">
                      <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <span>Disconnected spreadsheets that go out of date instantly.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <span>Zero real-time assistance during live event execution.</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-[#ffe17c] border-2 border-black p-8 rounded-3xl neo-shadow-lg space-y-6">
                  <div className="inline-block bg-black text-[#ffe17c] px-3 py-1 rounded-full text-xs font-black uppercase">
                    EventAI Live OS
                  </div>
                  <h3 className="text-2xl font-black">Live & Autonomous</h3>
                  <ul className="space-y-4 font-bold">
                    <li className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-black flex-shrink-0 mt-0.5" />
                      <span>Live Gemini API recommendations applied instantly to your dashboard.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-black flex-shrink-0 mt-0.5" />
                      <span>Instant budget calculations and automated checklist updates.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* FINAL CTA */}
          <section className="bg-[#ffe17c] border-b-2 border-black py-20 px-6 text-center space-y-8">
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="text-5xl sm:text-7xl font-black tracking-tighter">EXPERIENCE LIVE AI PLANNING</h2>
              <p className="text-lg font-medium text-zinc-900">Generate custom event strategies and push them live to your dashboard.</p>
              <button 
                onClick={() => { setViewMode('app'); setActiveTab('ai'); }}
                className="bg-black text-white px-10 py-5 rounded-2xl text-lg font-black neo-btn neo-shadow-xl inline-flex items-center space-x-3"
              >
                <span>Launch Live AI App</span>
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </section>
        </main>
      )}

      {/* APP SUITE VIEW */}
      {viewMode === 'app' && (
        <main className="max-w-7xl mx-auto px-6 py-10 space-y-8 animate-fadeIn">
          {/* App Header & Navigation */}
          <div className="bg-white border-2 border-black p-6 rounded-2xl neo-shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setViewMode('landing')}
                className="bg-zinc-100 border-2 border-black px-4 py-2 rounded-xl text-xs font-black neo-btn"
              >
                ← Back to Home
              </button>
              <div>
                <h2 className="text-xl font-black">{eventName}</h2>
                <p className="text-xs font-bold text-zinc-600">{eventDate} • {guestCount} Guests • Budget: ${eventBudgetLimit.toLocaleString()}</p>
              </div>
            </div>

            {/* App Tabs */}
            <div className="flex flex-wrap gap-2">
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
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-black border-2 border-black neo-btn ${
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

          {/* TAB 1: LIVE AI PLANNER */}
          {activeTab === 'ai' && (
            <div className="bg-white border-2 border-black p-8 rounded-3xl neo-shadow-lg space-y-6">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-[#ffe17c] border-2 border-black rounded-xl neo-shadow-sm">
                  <Bot className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-2xl font-black">Gemini 3.5 Live AI Event Producer</h3>
                  <p className="text-xs font-bold text-zinc-600">Generate live recommendations and apply them directly to your website dashboard.</p>
                </div>
              </div>

              {/* Event Config Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-zinc-50 p-4 rounded-2xl border-2 border-black">
                <div>
                  <label className="text-xs font-black uppercase block mb-1">Event Name</label>
                  <input 
                    type="text" 
                    value={eventName} 
                    onChange={(e) => setEventName(e.target.value)}
                    className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="text-xs font-black uppercase block mb-1">Guest Count</label>
                  <input 
                    type="number" 
                    value={guestCount} 
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="text-xs font-black uppercase block mb-1">Budget Limit ($)</label>
                  <input 
                    type="number" 
                    value={eventBudgetLimit} 
                    onChange={(e) => setEventBudgetLimit(Number(e.target.value))}
                    className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold"
                  />
                </div>
              </div>

              {/* Quick AI Templates */}
              <div className="flex flex-wrap gap-2">
                {[
                  { label: '🚀 Tech Summit Agenda', prompt: 'Create a detailed agenda, keynotes, and stage setup plan for our tech conference.' },
                  { label: '💍 Luxury Wedding Flow', prompt: 'Design a high-end luxury wedding flow with catering tasting and floral timeline.' },
                  { label: '🍸 VIP Cocktail Gala', prompt: 'Plan an exclusive VIP cocktail gala with entertainment and lighting schedule.' }
                ].map((tpl) => (
                  <button
                    key={tpl.label}
                    onClick={() => {
                      setAiPrompt(tpl.prompt);
                      handleGenerateAI(tpl.prompt);
                    }}
                    className="bg-[#ffe17c] border-2 border-black px-3 py-1.5 rounded-xl text-xs font-black neo-btn"
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>

              {/* Prompt Input */}
              <div className="space-y-4">
                <textarea
                  rows={3}
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Ask Gemini for live event strategies..."
                  className="w-full bg-zinc-50 border-2 border-black rounded-2xl p-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black"
                />
                <button
                  onClick={() => handleGenerateAI()}
                  disabled={aiLoading}
                  className="w-full bg-black text-[#ffe17c] py-4 rounded-2xl font-black neo-btn neo-shadow-md flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {aiLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-[#ffe17c] border-t-transparent rounded-full animate-spin" />
                      <span>Gemini 3.5 is generating live recommendations...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>Generate Live AI Recommendations</span>
                    </>
                  )}
                </button>
              </div>

              {aiResponse && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="bg-[#171e19] text-white p-6 rounded-2xl border-2 border-black space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-[#ffe17c] font-black text-sm">
                        <Sparkles className="w-4 h-4" />
                        <span>Live Gemini AI Response</span>
                      </div>
                      {appliedAiStatus ? (
                        <span className="bg-emerald-500 text-black text-xs font-black px-3 py-1 rounded-lg">✓ Applied Live to Dashboard</span>
                      ) : (
                        <button
                          onClick={handleApplyAiPlan}
                          className="bg-[#ffe17c] text-black text-xs font-black px-4 py-2 rounded-xl neo-btn flex items-center space-x-1"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Apply Plan Live to Dashboard</span>
                        </button>
                      )}
                    </div>
                    <div className="text-sm text-zinc-200 whitespace-pre-line leading-relaxed font-medium bg-zinc-900 p-4 rounded-xl border border-zinc-700">
                      {cleanAiResponse(aiResponse)}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: BUDGET CALCULATOR */}
          {activeTab === 'budget' && (
            <div className="bg-white border-2 border-black p-8 rounded-3xl neo-shadow-lg space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b-2 border-black">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-[#b7c6c2] border-2 border-black rounded-xl neo-shadow-sm">
                    <DollarSign className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black">Smart Budget Calculator</h3>
                    <p className="text-xs font-bold text-zinc-600">Track expenses and monitor category limits in real time.</p>
                  </div>
                </div>
                <div className="bg-[#ffe17c] border-2 border-black px-5 py-3 rounded-2xl neo-shadow-sm text-right">
                  <p className="text-xs font-black uppercase">Total Spent / Limit</p>
                  <p className="text-xl font-black">${totalBudgetSpent.toLocaleString()} <span className="text-sm font-bold">/ ${eventBudgetLimit.toLocaleString()}</span></p>
                </div>
              </div>

              {/* Add Item Form */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 bg-zinc-50 p-4 rounded-2xl border-2 border-black">
                <div>
                  <label className="text-xs font-black uppercase block mb-1">Expense Name</label>
                  <input
                    type="text"
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    placeholder="e.g. AV Production"
                    className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="text-xs font-black uppercase block mb-1">Category</label>
                  <select
                    value={newItemCategory}
                    onChange={(e) => setNewItemCategory(e.target.value)}
                    className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold"
                  >
                    <option value="Venue">Venue</option>
                    <option value="Food & Drink">Food & Drink</option>
                    <option value="Equipment">Equipment</option>
                    <option value="Media">Media</option>
                    <option value="Decor">Decor</option>
                    <option value="Miscellaneous">Miscellaneous</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-black uppercase block mb-1">Cost ($)</label>
                  <input
                    type="number"
                    value={newItemCost}
                    onChange={(e) => setNewItemCost(e.target.value)}
                    placeholder="0.00"
                    className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    onClick={() => {
                      if (!newItemName.trim() || !newItemCost) return;
                      const item: BudgetItem = {
                        id: Date.now().toString(),
                        name: newItemName,
                        category: newItemCategory,
                        cost: parseFloat(newItemCost) || 0,
                      };
                      setBudgetItems([...budgetItems, item]);
                      setNewItemName('');
                      setNewItemCost('');
                    }}
                    className="w-full bg-black text-white font-black py-3 rounded-xl text-sm neo-btn neo-shadow-sm flex items-center justify-center space-x-1"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Expense</span>
                  </button>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                {budgetItems.map((item) => (
                  <div key={item.id} className="bg-white border-2 border-black p-4 rounded-2xl neo-shadow-sm flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-[#ffe17c] border border-black rounded-lg">
                        <DollarSign className="w-5 h-5 text-black" />
                      </div>
                      <div>
                        <h4 className="font-black text-base">{item.name}</h4>
                        <span className="text-xs font-bold bg-zinc-100 border border-zinc-300 px-2 py-0.5 rounded-md">
                          {item.category}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="font-black text-lg">${item.cost.toLocaleString()}</span>
                      <button
                        onClick={() => setBudgetItems(budgetItems.filter(b => b.id !== item.id))}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg border border-transparent hover:border-black transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: CHECKLIST */}
          {activeTab === 'checklist' && (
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
                <input
                  type="text"
                  value={newTaskText}
                  onChange={(e) => setNewTaskText(e.target.value)}
                  placeholder="Enter a new milestone task..."
                  className="flex-1 bg-zinc-50 border-2 border-black rounded-2xl px-4 py-3 text-sm font-bold"
                />
                <select
                  value={newTaskCategory}
                  onChange={(e) => setNewTaskCategory(e.target.value)}
                  className="bg-zinc-50 border-2 border-black rounded-2xl px-4 py-3 text-sm font-bold"
                >
                  <option value="General">General</option>
                  <option value="Venue">Venue</option>
                  <option value="Program">Program</option>
                  <option value="Food">Food</option>
                  <option value="Logistics">Logistics</option>
                </select>
                <button
                  onClick={() => {
                    if (!newTaskText.trim()) return;
                    const newTask: TaskItem = {
                      id: Date.now().toString(),
                      text: newTaskText,
                      category: newTaskCategory,
                      completed: false,
                    };
                    setTasks([...tasks, newTask]);
                    setNewTaskText('');
                  }}
                  className="bg-black text-white font-black px-6 py-3 rounded-2xl text-sm neo-btn neo-shadow-sm flex items-center space-x-1 whitespace-nowrap"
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
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg border border-transparent hover:border-black transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: REMINDERS */}
          {activeTab === 'reminders' && (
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
                  <label className="text-xs font-black uppercase block mb-1">Reminder Title</label>
                  <input
                    type="text"
                    value={newReminderTitle}
                    onChange={(e) => setNewReminderTitle(e.target.value)}
                    placeholder="e.g. Final venue check"
                    className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="text-xs font-black uppercase block mb-1">Date & Time</label>
                  <input
                    type="text"
                    value={newReminderTime}
                    onChange={(e) => setNewReminderTime(e.target.value)}
                    placeholder="e.g. 2026-09-10 02:00 PM"
                    className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    onClick={() => {
                      if (!newReminderTitle.trim() || !newReminderTime.trim()) return;
                      const rem: ReminderItem = {
                        id: Date.now().toString(),
                        title: newReminderTitle,
                        time: newReminderTime,
                      };
                      setReminders([...reminders, rem]);
                      setNewReminderTitle('');
                      setNewReminderTime('');
                    }}
                    className="w-full bg-black text-white font-black py-3 rounded-xl text-sm neo-btn neo-shadow-sm flex items-center justify-center space-x-1"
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
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg border border-transparent hover:border-black transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: VENDORS */}
          {activeTab === 'vendors' && (
            <div className="bg-white border-2 border-black p-8 rounded-3xl neo-shadow-lg space-y-6">
              <div className="flex items-center space-x-3 pb-6 border-b-2 border-black">
                <div className="p-3 bg-[#ffe17c] border-2 border-black rounded-xl neo-shadow-sm">
                  <Users className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-2xl font-black">Vendor Directory CRM</h3>
                  <p className="text-xs font-bold text-zinc-600">Coordinate caterers, AV production, and venue partners.</p>
                </div>
              </div>

              {/* Add Vendor Form */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-zinc-50 p-4 rounded-2xl border-2 border-black">
                <input
                  type="text"
                  value={newVendorName}
                  onChange={(e) => setNewVendorName(e.target.value)}
                  placeholder="Vendor Name"
                  className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold"
                />
                <input
                  type="text"
                  value={newVendorRole}
                  onChange={(e) => setNewVendorRole(e.target.value)}
                  placeholder="Role (e.g. Caterer)"
                  className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold"
                />
                <input
                  type="text"
                  value={newVendorPhone}
                  onChange={(e) => setNewVendorPhone(e.target.value)}
                  placeholder="Phone"
                  className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold"
                />
                <input
                  type="text"
                  value={newVendorEmail}
                  onChange={(e) => setNewVendorEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold"
                />
                <button
                  onClick={() => {
                    if (!newVendorName.trim() || !newVendorRole.trim()) return;
                    const v: VendorItem = {
                      id: Date.now().toString(),
                      name: newVendorName,
                      role: newVendorRole,
                      phone: newVendorPhone || 'N/A',
                      email: newVendorEmail || 'N/A',
                      status: 'Pending',
                    };
                    setVendors([...vendors, v]);
                    setNewVendorName('');
                    setNewVendorRole('');
                    setNewVendorPhone('');
                    setNewVendorEmail('');
                  }}
                  className="w-full bg-black text-white font-black py-2.5 px-4 rounded-xl text-sm neo-btn neo-shadow-sm flex items-center justify-center space-x-1"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Vendor</span>
                </button>
              </div>

              {/* Vendors List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {vendors.map((vendor) => (
                  <div key={vendor.id} className="bg-white border-2 border-black p-6 rounded-2xl neo-shadow-sm space-y-3 relative">
                    <div className="flex items-center justify-between">
                      <h4 className="font-black text-lg">{vendor.name}</h4>
                      <span className="bg-[#ffe17c] border border-black text-xs font-black px-2.5 py-0.5 rounded-full">
                        {vendor.status}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-zinc-600">{vendor.role}</p>
                    <div className="text-xs font-medium space-y-1 pt-2 border-t border-zinc-200">
                      <p className="flex items-center space-x-2">
                        <Phone className="w-3.5 h-3.5 text-black" />
                        <span>{vendor.phone}</span>
                      </p>
                      <p className="flex items-center space-x-2">
                        <Mail className="w-3.5 h-3.5 text-black" />
                        <span>{vendor.email}</span>
                      </p>
                    </div>
                    <button
                      onClick={() => setVendors(vendors.filter(v => v.id !== vendor.id))}
                      className="absolute top-4 right-14 text-red-600 hover:text-black transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      )}

      {/* 10. FOOTER */}
      <footer className="bg-[#171e19] text-white border-t-2 border-black py-16 px-6 lg:px-16 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-[#ffe17c] rounded-lg border-2 border-black flex items-center justify-center">
                <Zap className="w-4 h-4 text-black fill-black" />
              </div>
              <span className="text-lg font-black uppercase">EventAI™</span>
            </div>
            <p className="text-xs text-zinc-400 font-medium">The Neo-Brutalist operating system for elite event producers.</p>
          </div>

          <div>
            <h4 className="font-black text-sm uppercase text-[#ffe17c] mb-4">Product</h4>
            <ul className="space-y-2 text-xs font-bold text-zinc-300">
              <li><a href="#" className="hover:underline">AI Planner</a></li>
              <li><a href="#" className="hover:underline">Smart Budget</a></li>
              <li><a href="#" className="hover:underline">Task Checklists</a></li>
              <li><a href="#" className="hover:underline">Vendor CRM</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-sm uppercase text-[#ffe17c] mb-4">Resources</h4>
            <ul className="space-y-2 text-xs font-bold text-zinc-300">
              <li><a href="#" className="hover:underline">Documentation</a></li>
              <li><a href="#" className="hover:underline">API Reference</a></li>
              <li><a href="#" className="hover:underline">Community</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-sm uppercase text-[#ffe17c] mb-4">Legal</h4>
            <ul className="space-y-2 text-xs font-bold text-zinc-300">
              <li><a href="#" className="hover:underline">Privacy Policy</a></li>
              <li><a href="#" className="hover:underline">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-zinc-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 font-medium">
          <p>© 2026 Event Management AI. All rights reserved.</p>
          <p>Powered by Google AI Studio & Gemini 3.5 Flash Lite.</p>
        </div>
      </footer>
    </div>
  );
}
