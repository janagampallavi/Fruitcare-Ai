import "dotenv/config";
import express from "express";
import cors from "cors";
import multer from "multer";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  getBaseData,
  getAllPlants,
  getPlantById,
  addCustomPlant,
  deleteCustomPlant,
  getScanHistory,
  addScanHistory,
  clearScanHistory
} from "./src/dataStore.js";
import { identifyPlantImage, isGeminiConfigured } from "./src/geminiService.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIR = path.join(__dirname, "..");

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// CORS setup (allows both Vite React frontend on 5173 and built-in frontend on 5000/8000)
const allowedOrigins = (
  process.env.ALLOWED_ORIGINS ||
  "http://localhost:5173,http://localhost:3000,http://localhost:5000,http://localhost:8000"
)
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, cb) {
      if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes("*")) {
        return cb(null, true);
      }
      return cb(new Error(`Origin ${origin} not allowed by CORS`));
    }
  })
);

app.use(express.json({ limit: "12mb" }));

// Multer in-memory upload (max 10 MB, image files only)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter(_req, file, cb) {
    if (file.mimetype && file.mimetype.startsWith("image/")) {
      return cb(null, true);
    }
    return cb(new Error("Only image files (JPG, PNG, WebP) are allowed."));
  }
});

// ==================== Health Check ====================
app.get("/api/health", (_req, res) => {
  const plants = getAllPlants();
  res.json({
    ok: true,
    service: "FruitCare AI Backend",
    aiMode: isGeminiConfigured() ? "gemini-live" : "offline-fallback",
    model: process.env.GEMINI_MODEL || "gemini-helium",
    totalPlants: plants.length,
    timestamp: new Date().toISOString()
  });
});

// ==================== Plants CRUD & Search ====================
app.get("/api/plants", (req, res) => {
  const q = String(req.query.q || "").trim().toLowerCase();
  const category = String(req.query.category || "all").toLowerCase();
  const potFriendly = req.query.potFriendly;
  const nutrition = getBaseData().nutrition100g || {};

  let list = getAllPlants();

  if (category === "pot" || potFriendly === "true") {
    list = list.filter((p) => p.potFriendly);
  } else if (category !== "all") {
    list = list.filter((p) => p.category === category);
  }

  if (q) {
    list = list.filter((p) => {
      const hay = [
        p.name,
        p.localName,
        p.scientificName,
        p.family,
        p.summary,
        ...(p.otherNames || []),
        ...(p.keywords || []),
        ...(p.quickTags || []),
        ...(p.diseases || []).map((d) => d.name)
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }

  res.json({
    count: list.length,
    plants: list.map((p) => ({ ...p, nutrition100g: nutrition[p.id] || null }))
  });
});

app.get("/api/plants/:id", (req, res) => {
  const plant = getPlantById(req.params.id);
  if (!plant) {
    return res.status(404).json({ error: `Plant '${req.params.id}' not found.` });
  }
  return res.json(plant);
});

app.post("/api/plants", (req, res, next) => {
  try {
    const created = addCustomPlant(req.body || {});
    return res.status(201).json({ message: "Custom plant added.", plant: created });
  } catch (err) {
    return next(err);
  }
});

app.delete("/api/plants/:id", (req, res) => {
  const removed = deleteCustomPlant(req.params.id);
  if (!removed) {
    return res.status(404).json({ error: "Custom plant not found (built-in plants cannot be deleted)." });
  }
  return res.json({ message: "Custom plant deleted.", id: req.params.id });
});

// ==================== AI Plant Scan / Identification ====================
// Accepts either multipart/form-data (field name: "image") OR JSON { imageBase64, mimeType, fileName }
app.post("/api/identify", upload.single("image"), async (req, res, next) => {
  try {
    let base64Data = "";
    let mimeType = "image/jpeg";
    let fileName = "";

    if (req.file) {
      base64Data = req.file.buffer.toString("base64");
      mimeType = req.file.mimetype;
      fileName = req.file.originalname || "upload.jpg";
    } else if (req.body && req.body.imageBase64) {
      const raw = String(req.body.imageBase64);
      const dataUrlMatch = raw.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
      if (dataUrlMatch) {
        mimeType = dataUrlMatch[1];
        base64Data = dataUrlMatch[2];
      } else {
        base64Data = raw;
        mimeType = req.body.mimeType || "image/jpeg";
      }
      fileName = req.body.fileName || "scan.jpg";
    } else if (req.body && req.body.fileName) {
      // Allow lightweight filename-only demo scans when testing without image bytes
      fileName = String(req.body.fileName);
    } else {
      return res.status(400).json({
        error: "Send an image file (form-data field 'image') or JSON with 'imageBase64'."
      });
    }

    const result = await identifyPlantImage({ base64Data, mimeType, fileName });

    addScanHistory({
      plantId: result.matchedCatalogId || null,
      commonName: result.commonName,
      scientificName: result.scientificName,
      confidence: result.confidence,
      mode: result.mode,
      healthStatus: result.healthStatus,
      fileName
    });

    return res.json(result);
  } catch (err) {
    return next(err);
  }
});

// ==================== Disease Symptom Matcher ====================
app.get("/api/diseases", (req, res) => {
  const symptoms = String(req.query.symptoms || "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  const all = getAllPlants().flatMap((plant) =>
    (plant.diseases || []).map((disease) => ({
      plantId: plant.id,
      plantName: plant.name,
      localName: plant.localName,
      emoji: plant.emoji,
      ...disease,
      matchCount: symptoms.filter((sym) =>
        (disease.symptoms || []).some((ds) => ds.toLowerCase().includes(sym))
      ).length
    }))
  );

  const filtered = symptoms.length
    ? all.filter((item) => item.matchCount > 0).sort((a, b) => b.matchCount - a.matchCount)
    : all;

  res.json({
    symptomsCatalog: getBaseData().symptoms,
    selectedSymptoms: symptoms,
    count: filtered.length,
    diseases: filtered
  });
});

// ==================== Recipes, Calendar, Nutrition, Ideas & Quiz ====================
app.get("/api/recipes", (req, res) => {
  const type = String(req.query.type || "all").toLowerCase();
  const list = getBaseData().organicRecipes || [];
  const filtered = type === "all" ? list : list.filter((r) => r.type.toLowerCase() === type);
  res.json({ count: filtered.length, recipes: filtered });
});

app.get("/api/calendar", (req, res) => {
  const calendar = getBaseData().seasonalCalendar || [];
  if (req.query.month !== undefined) {
    const idx = Number(req.query.month);
    if (Number.isInteger(idx) && idx >= 0 && idx < calendar.length) {
      return res.json(calendar[idx]);
    }
    return res.status(400).json({ error: "Query param 'month' must be an integer 0–11." });
  }
  return res.json({ months: calendar });
});

app.get("/api/nutrition", (req, res) => {
  const sortKey = String(req.query.sort || "vitaminC");
  const allowedKeys = ["calories", "vitaminC", "fiber", "potassium", "sugar", "gi"];
  const key = allowedKeys.includes(sortKey) ? sortKey : "vitaminC";
  const asc = key === "gi" || key === "calories";
  const nutriMap = getBaseData().nutrition100g || {};

  const rows = getAllPlants()
    .filter((p) => nutriMap[p.id])
    .map((p) => ({
      id: p.id,
      name: p.name,
      localName: p.localName,
      emoji: p.emoji,
      ...nutriMap[p.id]
    }))
    .sort((a, b) => (asc ? a[key] - b[key] : b[key] - a[key]));

  res.json({ sortedBy: key, count: rows.length, items: rows });
});

app.get("/api/ideas", (_req, res) => {
  const facts = getAllPlants().flatMap((p) =>
    (p.curiosityFacts || []).map((fact) => ({ plantId: p.id, plant: p.name, emoji: p.emoji, fact }))
  );
  res.json({
    ideas: getBaseData().innovationIdeas || [],
    facts
  });
});

app.get("/api/quiz", (_req, res) => {
  const questions = getBaseData().quizQuestions || [];
  res.json({ count: questions.length, questions });
});

// ==================== Scan History ====================
app.get("/api/history", (_req, res) => {
  const history = getScanHistory();
  res.json({ count: history.length, history });
});

app.delete("/api/history", (_req, res) => {
  clearScanHistory();
  res.json({ message: "Scan history cleared." });
});

// ==================== Dataset Export ====================
app.get("/api/export/json", (_req, res) => {
  const data = getBaseData();
  const plants = getAllPlants();
  res.setHeader("Content-Disposition", 'attachment; filename="fruitcare-ai-dataset.json"');
  res.json({
    exportedAt: new Date().toISOString(),
    totalPlants: plants.length,
    plants,
    nutrition100g: data.nutrition100g,
    organicRecipes: data.organicRecipes,
    seasonalCalendar: data.seasonalCalendar
  });
});

app.get("/api/export/csv", (_req, res) => {
  const nutriMap = getBaseData().nutrition100g || {};
  const header = [
    "ID", "Name", "Local Name", "Scientific Name", "Family", "Category",
    "Origin", "Pot Friendly", "Harvest Time", "Climate", "Water", "Soil pH",
    "Profit Score", "Nutrition Score", "Water Score",
    "Calories/100g", "Vitamin C mg", "Fiber g", "Potassium mg", "GI", "Top Diseases"
  ];
  const cell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [header.map(cell).join(",")];

  for (const p of getAllPlants()) {
    const n = nutriMap[p.id] || {};
    lines.push(
      [
        p.id, p.name, p.localName, p.scientificName, p.family, p.category,
        p.origin, p.potFriendly ? "Yes" : "No", p.harvestTime, p.climate, p.water, p.soilPh,
        p.profitScore, p.nutritionScore, p.waterScore,
        n.calories ?? "", n.vitaminC ?? "", n.fiber ?? "", n.potassium ?? "", n.gi ?? "",
        (p.diseases || []).map((d) => d.name).join("; ")
      ]
        .map(cell)
        .join(",")
    );
  }

  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", 'attachment; filename="fruitcare-ai-dataset.csv"');
  res.send("\uFEFF" + lines.join("\n"));
});

// ==================== Serve Static Frontend Safely ====================
// Explicitly serve only frontend assets so backend/.env and storage/ are never exposed.
app.get("/", (_req, res) => {
  res.sendFile(path.join(FRONTEND_DIR, "index.html"));
});
app.get("/index.html", (_req, res) => {
  res.sendFile(path.join(FRONTEND_DIR, "index.html"));
});
app.get("/styles.css", (_req, res) => {
  res.sendFile(path.join(FRONTEND_DIR, "styles.css"));
});
app.get("/app.js", (_req, res) => {
  res.sendFile(path.join(FRONTEND_DIR, "app.js"));
});
app.use("/data", express.static(path.join(FRONTEND_DIR, "data")));

// Friendly JSON 404 for unknown API routes
app.use("/api", (req, res) => {
  res.status(404).json({ error: `API route not found: ${req.method} ${req.originalUrl}` });
});

// Global error handler
app.use((err, _req, res, _next) => {
  const status = err.status || (err.code === "LIMIT_FILE_SIZE" ? 413 : 500);
  res.status(status).json({ error: err.message || "Internal server error" });
});

app.listen(PORT, () => {
  const mode = isGeminiConfigured() ? "LIVE Gemini Vision" : "Offline Fallback (add GEMINI_API_KEY in .env for live AI)";
  console.log(`\nFruitCare AI backend running at http://localhost:${PORT}`);
  console.log(`AI Mode: ${mode}`);
  console.log(`Health Check: http://localhost:${PORT}/api/health\n`);
});
