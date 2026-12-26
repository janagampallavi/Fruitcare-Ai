# FruitCare AI — Backend (Node.js + Express)

REST API backend for **FruitCare AI** with:
- Full botanical catalog loaded directly from `../data/plants.js` (20+ fruit plants, 51+ diseases, nutrition, recipes, seasonal calendar, quiz)
- Real AI image identification powered by **Google Gemini (`@google/genai` Interactions API)** when `GEMINI_API_KEY` is set
- Automatic **offline fallback** when running without an API key
- Persistent JSON storage (`storage/custom-plants.json`, `storage/scan-history.json`)
- CORS enabled for both the built-in HTML/JS frontend and a Vite React frontend (`http://localhost:5173`)

## Setup (Windows PowerShell)

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Optional — open `backend/.env` and add your Gemini API key to enable live AI photo identification:
```env
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-helium
```

Start the server:
```powershell
npm run dev
```
*(or `npm start` for standard run)*

Server runs at: **http://localhost:5000**

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Server health, plant count & AI mode |
| `GET` | `/api/plants?q=&category=&potFriendly=` | Search & filter all fruit plants |
| `GET` | `/api/plants/:id` | Single plant report + `nutrition100g` |
| `POST` | `/api/plants` | Add a custom fruit plant (persisted) |
| `DELETE` | `/api/plants/:id` | Delete a custom fruit plant |
| `POST` | `/api/identify` | Identify fruit plant/disease (`form-data` `image` or JSON `{ imageBase64, mimeType, fileName }`) |
| `GET` | `/api/diseases?symptoms=white+powder,leaf+curling` | Multi-symptom disease matcher |
| `GET` | `/api/recipes?type=Soil+Booster` | DIY organic fertilizer & spray recipes |
| `GET` | `/api/calendar?month=0..11` | Monthly planting/harvesting calendar |
| `GET` | `/api/nutrition?sort=vitaminC\|fiber\|potassium\|gi\|calories` | Sorted nutrition dataset |
| `GET` | `/api/ideas` | Innovation ideas & curiosity facts |
| `GET` | `/api/quiz` | Curiosity quiz questions |
| `GET` / `DELETE` | `/api/history` | Scan history log |
| `GET` | `/api/export/json` | Download full dataset as JSON |
| `GET` | `/api/export/csv` | Download dataset as Excel-friendly CSV |

## Connecting from React (`Scan.jsx`)

```js
const formData = new FormData();
formData.append("image", file);

const res = await fetch("http://localhost:5000/api/identify", {
  method: "POST",
  body: formData
});
const result = await res.json();
```
