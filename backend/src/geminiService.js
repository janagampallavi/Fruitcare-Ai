import { GoogleGenAI } from "@google/genai";
import { getAllPlants } from "./dataStore.js";

const DEFAULT_MODEL = process.env.GEMINI_MODEL || "gemini-helium";

const IDENTIFY_SCHEMA = {
  type: "object",
  properties: {
    isFruitPlant: { type: "boolean" },
    matchedCatalogId: {
      type: "string",
      description: "Exact catalog id if it matches one of the known fruit plants, otherwise empty string."
    },
    commonName: { type: "string" },
    localNameTelugu: { type: "string" },
    scientificName: { type: "string" },
    family: { type: "string" },
    confidence: { type: "number", description: "Confidence score from 0 to 100." },
    healthStatus: { type: "string", description: "Healthy, Mild Stress, Disease Detected, or Unknown." },
    detectedIssues: {
      type: "array",
      items: { type: "string" }
    },
    organicRemedies: {
      type: "array",
      items: { type: "string" }
    },
    benefits: {
      type: "array",
      items: { type: "string" }
    },
    growingTips: {
      type: "array",
      items: { type: "string" }
    },
    newIdeas: {
      type: "array",
      items: { type: "string" }
    },
    funFact: { type: "string" },
    summary: { type: "string" }
  },
  required: [
    "isFruitPlant",
    "commonName",
    "scientificName",
    "confidence",
    "healthStatus",
    "summary"
  ]
};

export function isGeminiConfigured() {
  return Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim());
}

// Offline fallback when GEMINI_API_KEY is not yet set
function fallbackMatch(fileName = "") {
  const plants = getAllPlants();
  const clean = fileName.toLowerCase();

  let matched = plants.find(
    (p) =>
      clean.includes(p.id) ||
      clean.includes(p.name.toLowerCase()) ||
      (p.keywords || []).some((kw) => kw && clean.includes(kw))
  );

  const byKeyword = Boolean(matched);
  if (!matched) matched = plants[0];

  return {
    mode: "offline-fallback",
    matchedCatalogId: matched.id,
    commonName: matched.name,
    localNameTelugu: matched.localName,
    scientificName: matched.scientificName,
    family: matched.family,
    confidence: byKeyword ? 90 : 72,
    healthStatus: "Check symptoms in Disease Lab",
    detectedIssues: matched.diseases.map((d) => `${d.name} (${d.severity})`),
    organicRemedies: matched.diseases.map((d) => d.organic),
    benefits: matched.benefits.nutritional,
    growingTips: matched.growingGuide.map((g) => `${g.stage}: ${g.tip}`),
    newIdeas: matched.newIdeas,
    funFact: matched.curiosityFacts[0],
    summary: matched.summary,
    reason: byKeyword
      ? "Matched image filename keyword against local catalog (add GEMINI_API_KEY for live vision AI)"
      : "Offline fallback match — add GEMINI_API_KEY in backend/.env for real photo identification",
    plant: matched
  };
}

export async function identifyPlantImage({ base64Data, mimeType = "image/jpeg", fileName = "" }) {
  if (!isGeminiConfigured()) {
    return fallbackMatch(fileName);
  }

  const plants = getAllPlants();
  const catalogList = plants.map((p) => `${p.id} (${p.name})`).join(", ");

  const prompt = [
    "You are FruitCare AI, an expert horticulturist and plant pathologist.",
    "Analyze the provided plant/leaf/fruit/tree image carefully.",
    "Identify the fruit plant species (scientific name, common English name, Telugu local name, and botanical family).",
    "Inspect visible leaves, stems, or fruits for any signs of disease, nutrient deficiency, or pest damage.",
    "Always suggest practical organic remedies first, plus useful nutritional/medicinal benefits, growing tips, innovative ideas, and one fun curiosity fact.",
    `If this plant matches one of these catalog IDs, set matchedCatalogId to that exact id: ${catalogList}. Otherwise leave matchedCatalogId empty.`
  ].join(" ");

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY.trim() });

    const interaction = await ai.interactions.create({
      model: DEFAULT_MODEL,
      input: [
        { type: "text", text: prompt },
        { type: "image", data: base64Data, mime_type: mimeType }
      ],
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: IDENTIFY_SCHEMA
      }
    });

    const parsed = JSON.parse(interaction.output_text || "{}");
    const matchedPlant = parsed.matchedCatalogId
      ? plants.find((p) => p.id === parsed.matchedCatalogId) || null
      : null;

    return {
      mode: "gemini-live",
      model: DEFAULT_MODEL,
      ...parsed,
      reason: `Identified live with ${DEFAULT_MODEL}`,
      plant: matchedPlant
    };
  } catch (err) {
    console.error("Gemini identification failed, using fallback:", err.message);
    return {
      ...fallbackMatch(fileName),
      warning: `Live AI call failed (${err.message}). Showing local fallback.`
    };
  }
}
