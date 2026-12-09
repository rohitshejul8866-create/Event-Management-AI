import React from 'react';
import { ArrowRight, Bot, Check, X, Star } from 'lucide-react';

interface LandingHeroProps {
  onLaunchApp: (tab: 'ai' | 'budget' | 'checklist' | 'reminders' | 'vendors') => void;
  eventName: string;
  eventBudgetLimit: number;
  budgetPercentage: number;
  completedTasksCount: number;
  totalTasksCount: number;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  onLaunchApp,
  eventName,
  eventBudgetLimit,
  budgetPercentage,
  completedTasksCount,
  totalTasksCount,
}) => {
  return (
    <main>
      {/* HERO SECTION */}
      <section className="relative dot-pattern bg-[#ffe17c] border-b-2 border-black py-16 px-6 lg:px-16 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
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
                onClick={() => onLaunchApp('ai')}
                className="bg-black text-white text-base font-black px-8 py-4 rounded-xl neo-btn neo-shadow-lg flex items-center space-x-3 focus:outline-none focus:ring-2 focus:ring-black"
              >
                <span>Start Live AI Planning</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => onLaunchApp('budget')}
                className="bg-white text-black text-base font-black px-8 py-4 rounded-xl neo-btn neo-shadow-sm border-2 border-black focus:outline-none focus:ring-2 focus:ring-black"
              >
                <span>Explore Budget Tool</span>
              </button>
            </div>
          </div>

          {/* Browser Mockup Dashboard */}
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
                    <p className="text-2xl font-black mt-1">{completedTasksCount} / {totalTasksCount}</p>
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

      {/* SOCIAL PROOF MARQUEE */}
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

      {/* PROBLEM VS SOLUTION */}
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

      {/* TESTIMONIALS */}
      <section className="bg-[#b7c6c2] border-b-2 border-black py-20 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">LOVED BY PRODUCERS</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { quote: "EventAI saved our tech conference team over 40 hours of planning. The Gemini AI suggestions were spot on.", author: "Sarah Jenkins", role: "Head of Events, TechCorp" },
              { quote: "The budget calculator and vendor CRM kept our luxury wedding production completely airtight.", author: "Marcus Vance", role: "Creative Director, Vance Events" },
              { quote: "Absolute game changer. The Neo-Brutalist interface is as delightful as it is powerful.", author: "Elena Rostova", role: "Experiential Producer" },
            ].map((t, idx) => (
              <div key={idx} className="bg-white border-2 border-black p-8 neo-shadow-md rounded-tr-3xl rounded-bl-3xl rounded-tl-[2px] rounded-br-[2px] space-y-4">
                <div className="flex space-x-1 text-[#ffbc2e]" aria-label="5 star rating">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current text-black" />
                  ))}
                </div>
                <p className="text-sm font-bold italic">"{t.quote}"</p>
                <div>
                  <p className="font-black">{t.author}</p>
                  <p className="text-xs font-medium text-zinc-600">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#ffe17c] border-b-2 border-black py-20 px-6 text-center space-y-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-5xl sm:text-7xl font-black tracking-tighter">EXPERIENCE LIVE AI PLANNING</h2>
          <p className="text-lg font-medium text-zinc-900">Generate custom event strategies and push them live to your dashboard.</p>
          <button 
            onClick={() => onLaunchApp('ai')}
            className="bg-black text-white px-10 py-5 rounded-2xl text-lg font-black neo-btn neo-shadow-xl inline-flex items-center space-x-3 focus:outline-none focus:ring-2 focus:ring-black"
          >
            <span>Launch Live AI App</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </section>
    </main>
  );
};
