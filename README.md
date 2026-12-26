# FruitCare AI — Final Full-Stack Project

Smart fruit plant scanner, disease diagnostic lab, bilingual encyclopedia (English, Telugu & Scientific names), seasonal orchard calendar, nutrition dataset explorer, DIY organic recipe lab, curiosity quiz, and comparison tool.

## Project Structure

```
FruitCare-Ai/
├── index.html          # Main responsive UI (6 views + modals)
├── styles.css          # Botanical design system (light/dark themes + print PDF)
├── app.js              # Interactive frontend + backend API client with offline fallback
├── data/
│   └── plants.js       # 20 fruit plants, 51 diseases, 22 symptoms, nutrition, recipes, calendar & quiz
├── README.md           # Project guide
└── backend/
    ├── package.json    # Express, CORS, Multer, dotenv, @google/genai
    ├── .env.example    # Config template (optional GEMINI_API_KEY)
    ├── .gitignore      # Protects .env, node_modules, and storage/*.json
    ├── server.js       # REST API + safe static frontend server
    └── src/
        ├── dataStore.js      # Loads shared dataset & persists custom plants + history
        └── geminiService.js  # Live Gemini Vision (gemini-helium) + offline fallback
```

## Quick Start (Windows PowerShell)

```powershell
cd c:\Users\janag\Desktop\FruitCare-Ai\backend
npm install
Copy-Item .env.example .env
npm start
```

Open **http://localhost:5000** in Chrome or Edge.

### Optional: Enable Live Gemini Vision AI
Open `backend/.env` and add your API key:
```env
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-helium
```
Restart `npm start` — the header status badge switches from **`🟡 API Ready`** to **`🟢 AI Live`**!

## Offline Mode
You can also double-click `index.html` directly without running the backend — all 20 plants, diseases, nutrition values, calendar, recipes, quiz, comparison tool, favorites & local exports work offline automatically.

## Features
- **📷 Scan / Upload Plant** — Drag & drop image, live camera capture, laser scan animation, Gemini Vision (`POST /api/identify`) or offline fallback
- **📋 6-Tab Plant Report** — Overview & Names, Diseases & Organic Remedies, Benefits + per-100g Nutrition Snapshot, Growing Guide, New Ideas & Curiosity Facts, Value & Income Scores
- **🌿 Explore Library** — Live search (English, Telugu, scientific names, diseases) + category filters + Add Custom Plant + Export CSV / JSON
- **🩺 Disease Diagnostic Lab** — Multi-select across 22 symptom tags covering 100% of cataloged diseases
- **📅 Seasonal Calendar & Nutrition Explorer** — Month-by-month planting/harvest/flowering guide + sortable per-100g nutrition table
- **💡 Ideas Hub** — 8 innovation ideas, 6 filterable DIY organic formulas, interactive 8-question Fruit Curiosity Quiz & facts wall
- **⚖️ Compare Plants** — Side-by-side comparison with visual profit, nutrition & water demand meters
