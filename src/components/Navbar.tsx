import React from 'react';
import { Zap, ArrowRight } from 'lucide-react';

interface NavbarProps {
  viewMode: 'landing' | 'app';
  setViewMode: (mode: 'landing' | 'app') => void;
  setActiveTab: (tab: 'ai' | 'budget' | 'checklist' | 'reminders' | 'vendors') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ viewMode, setViewMode, setActiveTab }) => {
  return (
    <header className="sticky top-0 z-50 h-20 bg-[#ffe17c] border-b-2 border-black px-6 flex items-center justify-between shadow-[0px_4px_0px_0px_#000000]">
      <div 
        onClick={() => setViewMode('landing')}
        className="flex items-center space-x-3 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-black rounded-lg p-1"
        role="button"
        tabIndex={0}
      >
        <div className="w-10 h-10 bg-black rounded-lg border-2 border-black flex items-center justify-center neo-shadow-sm group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-all">
          <Zap className="w-5 h-5 text-[#ffe17c] fill-[#ffe17c]" />
        </div>
        <span className="text-xl font-black tracking-tight uppercase">EventAI™</span>
      </div>

      <nav aria-label="Main Navigation" className="hidden md:flex items-center space-x-8 font-bold text-sm">
        <button onClick={() => setViewMode('landing')} className="hover:underline underline-offset-4 decoration-2 focus:outline-none focus:ring-2 focus:ring-black">Overview</button>
        <button onClick={() => { setViewMode('app'); setActiveTab('ai'); }} className="hover:underline underline-offset-4 decoration-2 focus:outline-none focus:ring-2 focus:ring-black">AI Planner</button>
        <button onClick={() => { setViewMode('app'); setActiveTab('budget'); }} className="hover:underline underline-offset-4 decoration-2 focus:outline-none focus:ring-2 focus:ring-black">Budget</button>
        <button onClick={() => { setViewMode('app'); setActiveTab('checklist'); }} className="hover:underline underline-offset-4 decoration-2 focus:outline-none focus:ring-2 focus:ring-black">Checklist</button>
        <button onClick={() => { setViewMode('app'); setActiveTab('vendors'); }} className="hover:underline underline-offset-4 decoration-2 focus:outline-none focus:ring-2 focus:ring-black">Vendors</button>
      </nav>

      <div>
        <button 
          onClick={() => { setViewMode('app'); setActiveTab('ai'); }}
          className="bg-black text-white px-5 py-2.5 rounded-xl font-black text-sm neo-btn neo-shadow-sm flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-black"
          aria-label="Launch EventAI App"
        >
          <span>Launch App</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
