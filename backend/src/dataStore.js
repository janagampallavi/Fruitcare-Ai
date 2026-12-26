import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STORAGE_DIR = path.join(__dirname, "..", "storage");
const CUSTOM_PLANTS_FILE = path.join(STORAGE_DIR, "custom-plants.json");
const HISTORY_FILE = path.join(STORAGE_DIR, "scan-history.json");
const SHARED_DATA_FILE = path.join(__dirname, "..", "..", "data", "plants.js");

function ensureStorage() {
  if (!fs.existsSync(STORAGE_DIR)) {
    fs.mkdirSync(STORAGE_DIR, { recursive: true });
  }
  if (!fs.existsSync(CUSTOM_PLANTS_FILE)) {
    fs.writeFileSync(CUSTOM_PLANTS_FILE, "[]", "utf8");
  }
  if (!fs.existsSync(HISTORY_FILE)) {
    fs.writeFileSync(HISTORY_FILE, "[]", "utf8");
  }
}

function readJsonSafe(filePath, fallback) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return fallback;
  }
}

function writeJsonSafe(filePath, data) {
  ensureStorage();
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
}

// Load the existing frontend botanical dataset safely so both stay in sync
function loadBaseDataset() {
  const code = fs.readFileSync(SHARED_DATA_FILE, "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: "data/plants.js" });
  const data = sandbox.window.FRUITCARE_DATA;
  if (!data || !Array.isArray(data.plants)) {
    throw new Error("Could not load FRUITCARE_DATA from data/plants.js");
  }
  return data;
}

ensureStorage();
const baseData = loadBaseDataset();

export function getBaseData() {
  return baseData;
}

export function getCustomPlants() {
  return readJsonSafe(CUSTOM_PLANTS_FILE, []);
}

export function getAllPlants() {
  return [...baseData.plants, ...getCustomPlants()];
}

export function getPlantById(id) {
  const plant = getAllPlants().find((p) => p.id === id);
  if (!plant) return null;
  return {
    ...plant,
    nutrition100g: baseData.nutrition100g?.[plant.id] || null
  };
}

export function addCustomPlant(payload) {
  const name = String(payload.name || "").trim();
  const summary = String(payload.summary || "").trim();
  if (!name || !summary) {
    const err = new Error("Both 'name' and 'summary' are required.");
    err.status = 400;
    throw err;
  }

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const id = `custom-${slug || "plant"}-${Date.now().toString().slice(-4)}`;
  const localName = String(payload.localName || "Local Fruit").trim();
  const scientificName = String(payload.scientificName || "Species name pending").trim();
  const diseaseName = String(payload.diseaseName || "Leaf Spot / Minor Stress").trim();
  const organicRemedy = String(
    payload.organicRemedy || "Spray diluted neem oil (5 ml/L) and ensure good airflow."
  ).trim();
  const fact = String(
    payload.fact || `${name} is a community-contributed fruit plant entry.`
  ).trim();

  const newPlant = {
    id,
    isCustom: true,
    name,
    localName,
    scientificName,
    otherNames: Array.isArray(payload.otherNames) ? payload.otherNames : [name, "User Added"],
    family: String(payload.family || "Custom").trim(),
    origin: String(payload.origin || "Community Entry").trim(),
    category: String(payload.category || "tropical").trim(),
    emoji: String(payload.emoji || "🍑").trim().slice(0, 4),
    theme: { from: "#dcfce7", to: "#fef3c7", accent: "#15803d", leaf: "#14532d" },
    difficulty: String(payload.difficulty || "Easy–Moderate").trim(),
    potFriendly: Boolean(payload.potFriendly),
    lifespan: String(payload.lifespan || "Varies by variety").trim(),
    harvestTime: String(payload.harvestTime || "Check local nursery").trim(),
    height: String(payload.height || "Varies").trim(),
    climate: String(payload.climate || "Local Regional Climate").trim(),
    sunlight: String(payload.sunlight || "Full Sun (6+ hrs)").trim(),
    water: String(payload.water || "Moderate").trim(),
    soilPh: String(payload.soilPh || "6.0 – 7.0").trim(),
    profitScore: Number(payload.profitScore) || 8,
    nutritionScore: Number(payload.nutritionScore) || 8,
    waterScore: Number(payload.waterScore) || 5,
    summary,
    keywords: [name.toLowerCase(), localName.toLowerCase(), scientificName.toLowerCase()],
    quickTags: ["Custom Entry", payload.potFriendly ? "Pot-Friendly" : "Garden Tree"],
    diseases: [
      {
        name: diseaseName,
        severity: "Medium",
        symptoms: ["leaf spots", "yellow leaves"],
        description: `User-logged common condition for ${name}.`,
        organic: organicRemedy,
        chemical: "Consult local agricultural officer.",
        prevention: "Maintain clean drainage and balanced organic compost."
      }
    ],
    benefits: {
      nutritional: [summary],
      medicinal: ["Traditionally enjoyed as part of a balanced local diet."],
      environmental: ["Adds biodiversity and green shade to home gardens."],
      culinary: ["Enjoy fresh or explore local jams, pickles, and drinks."]
    },
    growingGuide: [
      { stage: "Planting", tip: "Start with well-drained soil enriched with 30% compost." },
      { stage: "Care", tip: "Water consistently and mulch around the root zone." }
    ],
    newIdeas: [fact],
    businessIdeas: [`Value-added farm-fresh ${name} products and nursery saplings.`],
    curiosityFacts: [fact],
    createdAt: new Date().toISOString()
  };

  const list = getCustomPlants();
  list.push(newPlant);
  writeJsonSafe(CUSTOM_PLANTS_FILE, list);
  return newPlant;
}

export function deleteCustomPlant(id) {
  const list = getCustomPlants();
  const next = list.filter((p) => p.id !== id);
  if (next.length === list.length) return false;
  writeJsonSafe(CUSTOM_PLANTS_FILE, next);
  return true;
}

export function getScanHistory() {
  return readJsonSafe(HISTORY_FILE, []);
}

export function addScanHistory(entry) {
  const history = getScanHistory();
  const item = {
    id: `scan-${Date.now()}`,
    ...entry,
    scannedAt: new Date().toISOString()
  };
  const updated = [item, ...history].slice(0, 50);
  writeJsonSafe(HISTORY_FILE, updated);
  return item;
}

export function clearScanHistory() {
  writeJsonSafe(HISTORY_FILE, []);
}
