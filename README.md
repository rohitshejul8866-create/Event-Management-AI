# 🎪 Event Management AI

**Event Management AI** is a high-velocity, Neo-Brutalist event operating system that empowers producers, planners, and organizations to conceptualize, budget, schedule, and execute world-class events in real time. Powered by **Google Gemini 3.5 Flash Lite**, it delivers instant AI event strategies and syncs them live to your interactive dashboard.

---

## 🌟 Core Features

- **🤖 Live Gemini AI Event Producer**: Generate instant event itineraries, keynote topics, stage design concepts, and catering plans. 
- **⚡ Live Dashboard Sync**: Apply AI-generated recommendations directly to your active event checklists and budget reserves with a single click.
- **💰 Smart Budget Calculator**: Itemize event expenses by category (Venue, Food & Drink, Equipment, Media, Decor), monitor spending thresholds, and calculate totals in real time.
- **📋 Actionable Checklists**: Organize production milestones across categories with check/uncheck status toggles and local storage persistence.
- **⏰ Reminders & Countdown**: Schedule critical event deadlines and timeline alerts.
- **🤝 Vendor Directory CRM**: Manage caterers, AV production crews, photographers, and venue partners with contact details and booking status.

---

## 🎨 Neo-Brutalist Design System

- **Palette**: Dominant `#ffe17c` yellow primary background, deep charcoal `#171e19` contrast sections, and sage `#b7c6c2` accents.
- **Borders & Shadows**: Strict 2px solid black borders with hard offset shadows (`4px 4px 0px #000000` and `8px 8px 0px #000000` with 0 blur).
- **Interactions**: Tactile push-button micro-interactions (`transform: translate(4px, 4px)` on hover).

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS v4, Lucide React icons, TypeScript.
- **Backend**: Node.js, Express, TypeScript (`tsx`).
- **AI Integration**: `@google/genai` (Gemini 3.5 Flash Lite) with secure server-side proxy routes (`/api/ai/generate`).

---

## 📂 Modular Architecture

```
/
├── server.ts                 # Express backend & Gemini AI API proxy
├── src/
│   ├── App.tsx               # Main application controller
│   ├── main.tsx              # React entry point
│   ├── index.css             # Tailwind CSS & Neo-Brutalist utilities
│   ├── types.ts              # TypeScript interfaces
│   └── components/
│       ├── Navbar.tsx        # Top navigation bar
│       ├── LandingHero.tsx   # SaaS landing page hero & social proof
│       ├── AIPlannerTab.tsx  # Live Gemini AI assistant module
│       ├── BudgetTab.tsx     # Smart budget calculator
│       ├── ChecklistTab.tsx  # Task checklist module
│       ├── RemindersTab.tsx  # Reminders & countdowns
│       └── VendorsTab.tsx    # Vendor CRM directory
```

---

## 🚀 Getting Started & Local Development

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/thekartikeyamishra/event-management-ai.git
   cd event-management-ai
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY="your_gemini_api_key_here"
   ```

4. **Start Development Server**:
   ```bash
   npm run dev
   ```
   The application will run at `http://localhost:3000`.

---

## 📜 License

MIT License. Free to use, modify, and distribute.
