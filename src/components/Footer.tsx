import React from 'react';
import { Zap } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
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
            <li><a href="#ai" className="hover:underline">AI Planner</a></li>
            <li><a href="#budget" className="hover:underline">Smart Budget</a></li>
            <li><a href="#checklist" className="hover:underline">Task Checklists</a></li>
            <li><a href="#vendors" className="hover:underline">Vendor CRM</a></li>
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
  );
};
