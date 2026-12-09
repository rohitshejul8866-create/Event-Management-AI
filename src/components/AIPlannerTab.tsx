import React from 'react';
import { Bot, Sparkles, Plus } from 'lucide-react';

interface AIPlannerTabProps {
  eventName: string;
  setEventName: (name: string) => void;
  guestCount: number;
  setGuestCount: (count: number) => void;
  eventBudgetLimit: number;
  setEventBudgetLimit: (limit: number) => void;
  aiPrompt: string;
  setAiPrompt: (prompt: string) => void;
  aiLoading: boolean;
  aiResponse: string;
  appliedAiStatus: boolean;
  onGenerateAI: (prompt?: string) => void;
  onApplyAiPlan: () => void;
  cleanAiResponse: (text: string) => string;
}

export const AIPlannerTab: React.FC<AIPlannerTabProps> = ({
  eventName,
  setEventName,
  guestCount,
  setGuestCount,
  eventBudgetLimit,
  setEventBudgetLimit,
  aiPrompt,
  setAiPrompt,
  aiLoading,
  aiResponse,
  appliedAiStatus,
  onGenerateAI,
  onApplyAiPlan,
  cleanAiResponse,
}) => {
  return (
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
          <label htmlFor="eventNameInput" className="text-xs font-black uppercase block mb-1">Event Name</label>
          <input 
            id="eventNameInput"
            type="text" 
            value={eventName} 
            onChange={(e) => setEventName(e.target.value)}
            className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>
        <div>
          <label htmlFor="guestCountInput" className="text-xs font-black uppercase block mb-1">Guest Count</label>
          <input 
            id="guestCountInput"
            type="number" 
            value={guestCount} 
            onChange={(e) => setGuestCount(Number(e.target.value))}
            className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>
        <div>
          <label htmlFor="budgetLimitInput" className="text-xs font-black uppercase block mb-1">Budget Limit ($)</label>
          <input 
            id="budgetLimitInput"
            type="number" 
            value={eventBudgetLimit} 
            onChange={(e) => setEventBudgetLimit(Number(e.target.value))}
            className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-black"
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
              onGenerateAI(tpl.prompt);
            }}
            className="bg-[#ffe17c] border-2 border-black px-3 py-1.5 rounded-xl text-xs font-black neo-btn focus:outline-none focus:ring-2 focus:ring-black"
          >
            {tpl.label}
          </button>
        ))}
      </div>

      {/* Prompt Input */}
      <div className="space-y-4">
        <label htmlFor="aiPromptTextarea" className="sr-only">Ask Gemini for live event strategies</label>
        <textarea
          id="aiPromptTextarea"
          rows={3}
          value={aiPrompt}
          onChange={(e) => setAiPrompt(e.target.value)}
          placeholder="Ask Gemini for live event strategies..."
          className="w-full bg-zinc-50 border-2 border-black rounded-2xl p-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black"
        />
        <button
          onClick={() => onGenerateAI()}
          disabled={aiLoading}
          className="w-full bg-black text-[#ffe17c] py-4 rounded-2xl font-black neo-btn neo-shadow-md flex items-center justify-center space-x-2 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-black"
        >
          {aiLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-[#ffe17c] border-t-transparent rounded-full animate-spin" aria-hidden="true" />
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
                  onClick={onApplyAiPlan}
                  className="bg-[#ffe17c] text-black text-xs font-black px-4 py-2 rounded-xl neo-btn flex items-center space-x-1 focus:outline-none focus:ring-2 focus:ring-black"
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
  );
};
