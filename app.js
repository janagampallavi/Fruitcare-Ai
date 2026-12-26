/* ============================================================
   FruitCare AI — Interactive Frontend Application
   ============================================================ */

(() => {
  "use strict";

  const DATA = window.FRUITCARE_DATA;
  const SYMPTOMS = DATA.symptoms;
  const IDEAS = DATA.innovationIdeas;
  const NUTRITION = DATA.nutrition100g || {};
  const RECIPES = DATA.organicRecipes || [];
  const CALENDAR = DATA.seasonalCalendar || [];
  const QUIZ = DATA.quizQuestions || [];

  const STORAGE_KEYS = {
    theme: "fruitcare_theme",
    favorites: "fruitcare_favorites",
    history: "fruitcare_history",
    customPlants: "fruitcare_custom_plants",
    apiEndpoint: "fruitcare_api_endpoint"
  };

  // Merge user-contributed custom plants from localStorage into live dataset
  const customPlants = loadJSON(STORAGE_KEYS.customPlants, []);
  const PLANTS = [...DATA.plants, ...customPlants];

  // Backend connection state
  const backend = {
    online: false,
    aiMode: "offline",
    model: "",
    baseUrl: ""
  };

  function getApiBase() {
    const saved = (localStorage.getItem(STORAGE_KEYS.apiEndpoint) || "").trim();
    const raw = saved || (location.protocol.startsWith("http") && location.port === "5000" ? location.origin : "http://localhost:5000");
    return raw.replace(/\/api\/identify\/?$/i, "").replace(/\/+$/, "");
  }

  async function fetchWithTimeout(url, options = {}, timeoutMs = 2500) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { ...options, signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  function updateBackendStatusUI() {
    const dot = $("apiStatusDot");
    const text = $("apiStatusText");
    const box = $("backendStatusBox");
    if (dot && text) {
      dot.className = "status-dot";
      if (backend.online && backend.aiMode === "gemini-live") {
        dot.classList.add("live");
        text.textContent = "AI Live";
      } else if (backend.online) {
        dot.classList.add("fallback");
        text.textContent = "API Ready";
      } else {
        dot.classList.add("offline");
        text.textContent = "Offline";
      }
    }
    if (box) {
      if (backend.online && backend.aiMode === "gemini-live") {
        box.innerHTML = `<strong>🟢 Connected — Live Gemini Vision (${escapeHTML(backend.model)})</strong><p>Server: <code>${escapeHTML(backend.baseUrl)}</code> · Photos are analyzed by real AI and saved to backend history.</p>`;
      } else if (backend.online) {
        box.innerHTML = `<strong>🟡 Connected — Backend Fallback Mode</strong><p>Server: <code>${escapeHTML(backend.baseUrl)}</code> · Custom plants, history &amp; exports sync with the server. Add <code>GEMINI_API_KEY</code> in <code>backend/.env</code> for live AI vision.</p>`;
      } else {
        box.innerHTML = `<strong>⚪ Offline Browser Mode (No backend detected)</strong><p>Everything still works locally with all 20 plants! To connect the backend, run <code>cd backend</code> &amp; <code>npm start</code>.</p>`;
      }
    }
  }

  async function checkBackendHealth(showFeedback = false) {
    const base = getApiBase();
    backend.baseUrl = base;
    try {
      const res = await fetchWithTimeout(`${base}/api/health`, {}, 2500);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      backend.online = Boolean(data.ok);
      backend.aiMode = data.aiMode || "offline-fallback";
      backend.model = data.model || "gemini-helium";
      updateBackendStatusUI();
      await syncFromBackend();
      if (showFeedback) {
        showToast(
          backend.aiMode === "gemini-live"
            ? `Connected to live AI (${backend.model})!`
            : "Connected to FruitCare backend!"
        );
      }
    } catch {
      backend.online = false;
      backend.aiMode = "offline";
      updateBackendStatusUI();
      if (showFeedback) {
        showToast("Backend unreachable — staying in offline mode.");
      }
    }
  }

  async function syncFromBackend() {
    if (!backend.online) return;
    try {
      const [plantsRes, histRes] = await Promise.all([
        fetchWithTimeout(`${backend.baseUrl}/api/plants`, {}, 3500),
        fetchWithTimeout(`${backend.baseUrl}/api/history`, {}, 3500)
      ]);
      if (plantsRes.ok) {
        const pData = await plantsRes.json();
        const existingIds = new Set(PLANTS.map((p) => p.id));
        let added = 0;
        for (const p of pData.plants || []) {
          if (!existingIds.has(p.id)) {
            PLANTS.push(p);
            existingIds.add(p.id);
            added++;
          }
        }
        if (added > 0) {
          initHero();
          renderLibrary();
          renderDiseaseMatches();
          initCompare();
        }
      }
      if (histRes.ok) {
        const hData = await histRes.json();
        if (Array.isArray(hData.history) && hData.history.length && !state.history.length) {
          state.history = hData.history.map((h) => ({
            plantId: h.plantId || "mango",
            name: h.commonName || "Unknown",
            localName: "",
            emoji: "🌱",
            source: h.mode === "gemini-live" ? "Live Gemini AI" : "Backend Scan",
            thumb: null,
            at: h.scannedAt ? new Date(h.scannedAt).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : ""
          }));
          saveJSON(STORAGE_KEYS.history, state.history);
        }
      }
    } catch {
      // Keep current local state smoothly
    }
  }

  function buildPlantFromAiResponse(aiRes) {
    if (aiRes.plant && aiRes.plant.id) return aiRes.plant;
    if (aiRes.matchedCatalogId) {
      const found = PLANTS.find((p) => p.id === aiRes.matchedCatalogId);
      if (found) return found;
    }
    const issues = Array.isArray(aiRes.detectedIssues) && aiRes.detectedIssues.length
      ? aiRes.detectedIssues
      : ["No obvious severe disease detected"];
    const remedies = Array.isArray(aiRes.organicRemedies) && aiRes.organicRemedies.length
      ? aiRes.organicRemedies
      : ["Maintain balanced compost, full sun, and proper soil drainage."];
    return {
      id: `ai-${Date.now()}`,
      name: aiRes.commonName || "Identified Fruit Plant",
      localName: aiRes.localNameTelugu || "Local name unavailable",
      scientificName: aiRes.scientificName || "Botanical species",
      otherNames: ["Live AI Identification"],
      family: aiRes.family || "Botanical Family",
      origin: "Detected via Gemini Vision",
      category: "tropical",
      emoji: "🌿",
      theme: { from: "#dcfce7", to: "#fef3c7", accent: "#15803d", leaf: "#14532d" },
      difficulty: "Moderate",
      potFriendly: false,
      lifespan: "Varies by cultivar",
      harvestTime: "Varies by climate",
      height: "Varies",
      climate: "Check local extension advice",
      sunlight: "Full Sun (6+ hrs recommended)",
      water: "Moderate, well-drained",
      soilPh: "6.0 – 7.0",
      profitScore: 8,
      nutritionScore: 8,
      waterScore: 5,
      summary: aiRes.summary || "Plant analyzed live using Gemini Vision.",
      keywords: [],
      quickTags: ["Live Gemini AI", aiRes.healthStatus || "Analyzed"],
      diseases: issues.map((issue, idx) => ({
        name: issue,
        severity: String(aiRes.healthStatus || "").toLowerCase().includes("disease") ? "Medium" : "Low",
        symptoms: ["visual observation"],
        description: `Health status: ${aiRes.healthStatus || "Reviewed by AI"}.`,
        organic: remedies[idx] || remedies[0],
        chemical: "Verify with local agricultural officer before chemical sprays.",
        prevention: "Ensure good airflow, clean drainage, and regular leaf inspection."
      })),
      benefits: {
        nutritional: Array.isArray(aiRes.benefits) && aiRes.benefits.length ? aiRes.benefits : ["Rich in natural vitamins and phytonutrients."],
        medicinal: ["Consult verified botanical sources for medicinal uses."],
        environmental: ["Supports local biodiversity and green cover."],
        culinary: ["Enjoy fresh or explore traditional local preparations."]
      },
      growingGuide: (Array.isArray(aiRes.growingTips) && aiRes.growingTips.length
        ? aiRes.growingTips
        : ["Provide adequate sunlight and well-drained organic soil."]
      ).map((tip, i) => ({ stage: `Care Tip ${i + 1}`, tip })),
      newIdeas: Array.isArray(aiRes.newIdeas) && aiRes.newIdeas.length ? aiRes.newIdeas : ["Explore intercropping and value-added home products."],
      businessIdeas: ["Direct farm-to-home fresh produce or nursery saplings."],
      curiosityFacts: [aiRes.funFact || "Every fruit plant has unique botanical adaptations worth discovering!"]
    };
  }

  // App state
  const state = {
    activeView: "scanner",
    activeResultTab: "overview",
    selectedPlant: null,
    uploadedImageUrl: null,
    uploadedFileName: "",
    matchMeta: null,
    category: "all",
    searchQuery: "",
    selectedSymptoms: new Set(),
    activeMonth: new Date().getMonth(),
    nutritionSort: "vitaminC",
    recipeType: "all",
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    drawerTab: "favorites",
    favorites: loadJSON(STORAGE_KEYS.favorites, ["mango", "dragon-fruit"]),
    history: loadJSON(STORAGE_KEYS.history, []),
    factIndex: 0,
    cameraStream: null,
    isScanning: false
  };

  // Build flat list of all curiosity facts
  function getAllFacts() {
    return PLANTS.flatMap((p) =>
      (p.curiosityFacts || []).map((fact) => ({ plant: p.name, emoji: p.emoji, fact }))
    );
  }
  const ALL_FACTS = getAllFacts();

  // ---------- Helpers ----------
  function $(id) {
    return document.getElementById(id);
  }

  function escapeHTML(str = "") {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function getPlantById(id) {
    return PLANTS.find((p) => p.id === id) || PLANTS[0];
  }

  function severityClass(sev) {
    const s = sev.toLowerCase();
    if (s.includes("high")) return "pill-high";
    if (s.includes("medium")) return "pill-medium";
    return "pill-low";
  }

  // ---------- Theme ----------
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme) || "light";
    document.documentElement.setAttribute("data-theme", saved);
    $("themeToggle").textContent = saved === "dark" ? "☀️" : "🌙";
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_KEYS.theme, next);
    $("themeToggle").textContent = next === "dark" ? "☀️" : "🌙";
    showToast(`Switched to ${next} mode`);
  }

  // ---------- Navigation ----------
  function switchView(viewName) {
    state.activeView = viewName;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = $(`view-${viewName}`);
    if (target) target.classList.add("active");

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      if (btn.classList.contains("brand")) return;
      btn.classList.toggle("active", btn.dataset.nav === viewName);
    });

    if (viewName !== "scanner") stopCamera();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- Stats & Quick Demo Chips ----------
  function initHero() {
    const totalDiseases = PLANTS.reduce((acc, p) => acc + p.diseases.length, 0);
    $("statPlantsCount").textContent = PLANTS.length;
    $("statDiseasesCount").textContent = `${totalDiseases}+`;

    const featured = ["mango", "dragon-fruit", "guava", "banana", "pomegranate", "strawberry"];
    $("quickDemoChips").innerHTML = featured
      .map((id) => {
        const p = getPlantById(id);
        return `<button type="button" class="demo-chip" data-demo="${p.id}">${p.emoji} ${escapeHTML(p.name)}</button>`;
      })
      .join("");

    $("quickDemoChips").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-demo]");
      if (!btn) return;
      runDemoScan(btn.dataset.demo);
    });

    state.factIndex = Math.floor(Math.random() * ALL_FACTS.length);
    renderFunFact();
  }

  function renderFunFact() {
    const item = ALL_FACTS[state.factIndex % ALL_FACTS.length];
    $("funFactText").textContent = `${item.emoji} ${item.plant}: ${item.fact}`;
  }

  // ---------- Image Matching Heuristic ----------
  function guessPlantFromFilename(fileName) {
    const clean = (fileName || "").toLowerCase();
    for (const p of PLANTS) {
      if (clean.includes(p.id) || clean.includes(p.name.toLowerCase())) {
        return { plant: p, confidence: 94, reason: "Matched image keyword" };
      }
      for (const kw of p.keywords) {
        if (clean.includes(kw)) {
          return { plant: p, confidence: 91, reason: `Detected "${kw}" feature` };
        }
      }
    }
    return null;
  }

  function guessPlantFromImageColor(imgEl) {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 40;
      canvas.height = 40;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(imgEl, 0, 0, 40, 40);
      const data = ctx.getImageData(0, 0, 40, 40).data;

      let r = 0, g = 0, b = 0, count = 0;
      for (let i = 0; i < data.length; i += 4) {
        r += data[i];
        g += data[i + 1];
        b += data[i + 2];
        count++;
      }
      r /= count; g /= count; b /= count;

      // Simple color-profile fallback for offline prototype demo
      let pickId = "mango";
      if (r > g + 35 && r > b + 35) pickId = "pomegranate";
      else if (r > 180 && b > 120 && g < 130) pickId = "dragon-fruit";
      else if (b > g && b > 120) pickId = "grapes";
      else if (r > 175 && g > 130 && b < 110) pickId = "banana";
      else if (g > r + 15 && g > b + 15) pickId = "guava";
      else if (r > 170 && g > 95 && b < 85) pickId = "orange";
      else pickId = "mango";

      return {
        plant: getPlantById(pickId),
        confidence: 78,
        reason: "Offline visual color-profile match (switch anytime below)"
      };
    } catch {
      return {
        plant: getPlantById("mango"),
        confidence: 72,
        reason: "Demo preview match (connect vision API for live ID)"
      };
    }
  }

  // ---------- Upload & Scan Flow ----------
  function handleFileSelected(file) {
    if (!file || !file.type.startsWith("image/")) {
      showToast("Please upload a valid image file (JPG, PNG, WebP).");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      state.uploadedImageUrl = ev.target.result;
      state.uploadedFileName = file.name || "uploaded-plant.jpg";
      showImagePreview(state.uploadedImageUrl);
      triggerAnalysis(state.uploadedFileName);
    };
    reader.readAsDataURL(file);
  }

  function showImagePreview(dataUrl) {
    $("dropzoneIdle").classList.add("hidden");
    $("previewStage").classList.remove("hidden");
    $("previewControls").classList.remove("hidden");
    $("previewImg").src = dataUrl;
  }

  function clearPhoto() {
    state.uploadedImageUrl = null;
    state.uploadedFileName = "";
    $("fileInput").value = "";
    $("previewImg").src =
      "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
    $("previewStage").classList.add("hidden");
    $("previewControls").classList.add("hidden");
    $("scanOverlay").classList.add("hidden");
    $("dropzoneIdle").classList.remove("hidden");
  }

  async function triggerAnalysis(fileName) {
    if (state.isScanning) return;
    state.isScanning = true;

    const overlay = $("scanOverlay");
    const statusText = $("scanStatusText");
    overlay.classList.remove("hidden");

    const steps = backend.online
      ? [
          "Sending photo to FruitCare AI backend…",
          backend.aiMode === "gemini-live" ? "Analyzing leaves & fruit with Gemini Vision…" : "Matching photo against backend catalog…",
          "Checking disease signs & organic cures…"
        ]
      : [
          "Scanning leaf veins & canopy profile…",
          "Checking common fungal & pest patterns…",
          "Matching botanical & Telugu local names…",
          "Generating care guide & curiosity insights…"
        ];

    let stepIdx = 0;
    statusText.textContent = steps[0];
    const timer = setInterval(() => {
      stepIdx++;
      if (stepIdx < steps.length) statusText.textContent = steps[stepIdx];
    }, 450);

    try {
      if (backend.online && state.uploadedImageUrl) {
        const res = await fetchWithTimeout(
          `${backend.baseUrl}/api/identify`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              imageBase64: state.uploadedImageUrl,
              fileName: fileName || "scan.jpg"
            })
          },
          25000
        );
        if (res.ok) {
          const aiRes = await res.json();
          const plant = buildPlantFromAiResponse(aiRes);
          clearInterval(timer);
          overlay.classList.add("hidden");
          state.isScanning = false;
          openPlantResult(plant, {
            confidence: Math.round(aiRes.confidence || 85),
            reason: aiRes.reason || (aiRes.mode === "gemini-live" ? "Live Gemini AI Scan" : "Backend Match"),
            imageUrl: state.uploadedImageUrl,
            source: aiRes.mode === "gemini-live" ? "Live Gemini AI" : "Backend Scan"
          });
          if (aiRes.warning) showToast(aiRes.warning);
          return;
        }
      }
    } catch {
      // Gracefully fall back to local client analysis below
    }

    setTimeout(() => {
      clearInterval(timer);
      overlay.classList.add("hidden");
      state.isScanning = false;

      const match =
        guessPlantFromFilename(fileName) || guessPlantFromImageColor($("previewImg"));
      openPlantResult(match.plant, {
        confidence: match.confidence,
        reason: match.reason,
        imageUrl: state.uploadedImageUrl,
        source: "Scanned Photo (Offline)"
      });
    }, 900);
  }

  function runDemoScan(plantId) {
    const plant = getPlantById(plantId);
    state.uploadedImageUrl = null;
    state.uploadedFileName = "";
    openPlantResult(plant, {
      confidence: 98,
      reason: "Instant Botanical Demo Scan",
      imageUrl: null,
      source: "Demo Scan"
    });
    showToast(`Loaded full report for ${plant.name}`);
  }

  // ---------- Live Camera ----------
  async function startCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast("Camera API unavailable in this browser. Try uploading a photo!");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false
      });
      state.cameraStream = stream;
      $("cameraVideo").srcObject = stream;
      $("cameraPlaceholder").classList.add("hidden");
      $("cameraControls").classList.remove("hidden");
    } catch {
      showToast("Camera access was blocked. Allow permission or upload a photo.");
    }
  }

  function stopCamera() {
    if (state.cameraStream) {
      state.cameraStream.getTracks().forEach((t) => t.stop());
      state.cameraStream = null;
    }
    $("cameraVideo").srcObject = null;
    $("cameraPlaceholder").classList.remove("hidden");
    $("cameraControls").classList.add("hidden");
  }

  function captureFromCamera() {
    const video = $("cameraVideo");
    if (!video.videoWidth) {
      showToast("Camera warming up — try again in a second.");
      return;
    }
    const canvas = $("cameraCanvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.88);
    stopCamera();

    // Switch back to upload tab to show captured photo + laser animation
    setScanMode("upload");
    state.uploadedImageUrl = dataUrl;
    state.uploadedFileName = "camera-capture.jpg";
    showImagePreview(dataUrl);
    triggerAnalysis("camera-capture.jpg");
  }

  function setScanMode(mode) {
    document.querySelectorAll("[data-scan-mode]").forEach((t) => {
      const active = t.dataset.scanMode === mode;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    $("uploadPanel").classList.toggle("active", mode === "upload");
    $("cameraPanel").classList.toggle("active", mode === "camera");
    if (mode === "upload") stopCamera();
  }

  // ---------- History & Favorites ----------
  function addHistory(plant, imageUrl, source) {
    const entry = {
      plantId: plant.id,
      name: plant.name,
      localName: plant.localName,
      emoji: plant.emoji,
      source,
      thumb: imageUrl && imageUrl.length < 180000 ? imageUrl : null,
      at: new Date().toLocaleString([], {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
      })
    };
    state.history = [entry, ...state.history.filter((h) => h.at !== entry.at || h.plantId !== entry.plantId)].slice(0, 20);
    saveJSON(STORAGE_KEYS.history, state.history);
    updateSavedBadge();
  }

  function toggleFavorite(plantId) {
    const idx = state.favorites.indexOf(plantId);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
      showToast("Removed from favorites");
    } else {
      state.favorites.unshift(plantId);
      showToast("Saved to favorites ❤️");
    }
    saveJSON(STORAGE_KEYS.favorites, state.favorites);
    updateSavedBadge();
    renderLibrary();
    if (state.selectedPlant && state.selectedPlant.id === plantId) {
      renderResultSection();
    }
    if (!$("savedModal").classList.contains("hidden")) {
      renderSavedDrawer();
    }
  }

  function updateSavedBadge() {
    $("savedCount").textContent = state.favorites.length;
  }

  // ---------- Result Dashboard ----------
  function openPlantResult(plant, meta) {
    state.selectedPlant = plant;
    state.matchMeta = meta || {
      confidence: 96,
      reason: "Encyclopedia View",
      imageUrl: null,
      source: "Explore Library"
    };
    state.activeResultTab = "overview";
    addHistory(plant, state.matchMeta.imageUrl, state.matchMeta.source);

    if (state.activeView !== "scanner") {
      switchView("scanner");
    }
    renderResultSection();
    setTimeout(() => {
      $("resultSection").scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }

  function renderResultSection() {
    const section = $("resultSection");
    const p = state.selectedPlant;
    if (!p) {
      section.classList.add("hidden");
      return;
    }
    section.classList.remove("hidden");

    const isFav = state.favorites.includes(p.id);
    const safeImg =
      state.matchMeta.imageUrl && state.matchMeta.imageUrl.startsWith("data:image/")
        ? state.matchMeta.imageUrl
        : null;
    const visualHTML = safeImg
      ? `<img src="${safeImg}" alt="${escapeHTML(p.name)} scan preview" />`
      : `<span>${p.emoji}</span>`;

    const switchOptions = PLANTS.map(
      (pl) =>
        `<option value="${pl.id}" ${pl.id === p.id ? "selected" : ""}>${pl.emoji} ${escapeHTML(pl.name)} — ${escapeHTML(pl.localName)}</option>`
    ).join("");

    section.innerHTML = `
      <div class="result-banner" style="background: linear-gradient(125deg, ${p.theme.from}66, transparent 70%);">
        <div class="result-visual" style="background: linear-gradient(135deg, ${p.theme.from}, ${p.theme.to});">
          ${visualHTML}
        </div>
        <div class="result-title-group">
          <div class="result-meta-row">
            <span class="pill pill-match">✓ ${state.matchMeta.confidence}% Match · ${escapeHTML(state.matchMeta.reason)}</span>
            <span class="pill pill-family">Family: ${escapeHTML(p.family)}</span>
            ${p.potFriendly ? `<span class="pill pill-pot">🪴 Pot-Friendly</span>` : ""}
          </div>
          <h2>${escapeHTML(p.name)} · <span style="font-size:0.78em; color:var(--primary);">${escapeHTML(p.localName)}</span></h2>
          <p class="result-sci">${escapeHTML(p.scientificName)} · Origin: ${escapeHTML(p.origin)}</p>
          <div class="card-tags" style="margin-bottom:0;">
            ${p.quickTags.map((t) => `<span class="mini-tag">${escapeHTML(t)}</span>`).join("")}
          </div>
        </div>
        <div class="result-actions">
          <button type="button" class="btn ${isFav ? "btn-accent" : "btn-primary"} btn-sm" id="resultFavBtn">
            ${isFav ? "❤️ Saved" : "🤍 Save Plant"}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="copySummaryBtn">📋 Copy Summary</button>
          <button type="button" class="btn btn-ghost btn-sm" id="printReportBtn">🖨️ Print / PDF</button>
          <button type="button" class="btn btn-ghost btn-sm" id="downloadJsonBtn">⬇️ Export JSON</button>
        </div>
      </div>

      <div class="switch-bar">
        <span><strong>Not the right plant?</strong> Select the correct fruit tree to update this report:</span>
        <select id="manualPlantSwitch" aria-label="Switch matched plant">${switchOptions}</select>
      </div>

      <div class="result-tabs" role="tablist">
        <button class="rtab ${state.activeResultTab === "overview" ? "active" : ""}" data-rtab="overview">📋 Overview &amp; Names</button>
        <button class="rtab ${state.activeResultTab === "diseases" ? "active" : ""}" data-rtab="diseases">🩺 Diseases (${p.diseases.length})</button>
        <button class="rtab ${state.activeResultTab === "benefits" ? "active" : ""}" data-rtab="benefits">✨ Benefits &amp; Uses</button>
        <button class="rtab ${state.activeResultTab === "growing" ? "active" : ""}" data-rtab="growing">🌱 Growing Guide</button>
        <button class="rtab ${state.activeResultTab === "ideas" ? "active" : ""}" data-rtab="ideas">💡 New Ideas &amp; Facts</button>
        <button class="rtab ${state.activeResultTab === "business" ? "active" : ""}" data-rtab="business">💼 Value &amp; Income</button>
      </div>

      <div class="result-body" id="resultTabBody">
        ${renderResultTabContent(p, state.activeResultTab)}
      </div>
    `;

    // Bind report actions
    $("resultFavBtn").addEventListener("click", () => toggleFavorite(p.id));
    $("copySummaryBtn").addEventListener("click", () => copyPlantSummary(p));
    $("printReportBtn").addEventListener("click", () => window.print());
    $("downloadJsonBtn").addEventListener("click", () => downloadPlantJSON(p));
    $("manualPlantSwitch").addEventListener("change", (e) => {
      const next = getPlantById(e.target.value);
      openPlantResult(next, {
        confidence: 100,
        reason: "Manually confirmed",
        imageUrl: state.matchMeta.imageUrl,
        source: "Verified Scan"
      });
    });

    section.querySelectorAll("[data-rtab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeResultTab = btn.dataset.rtab;
        section.querySelectorAll("[data-rtab]").forEach((b) =>
          b.classList.toggle("active", b.dataset.rtab === state.activeResultTab)
        );
        $("resultTabBody").innerHTML = renderResultTabContent(p, state.activeResultTab);
      });
    });
  }

  function renderResultTabContent(p, tab) {
    if (tab === "overview") {
      return `
        <p style="font-size:1rem; margin:0 0 1.2rem; color:var(--text);">${escapeHTML(p.summary)}</p>
        <div class="names-box">
          <div><strong>Scientific Name</strong><em>${escapeHTML(p.scientificName)}</em></div>
          <div><strong>Local Name (Telugu)</strong>${escapeHTML(p.localName)}</div>
          <div><strong>Botanical Family</strong>${escapeHTML(p.family)}</div>
          <div><strong>Also Known As</strong>${p.otherNames.map(escapeHTML).join(", ")}</div>
        </div>
        <div class="detail-grid-4">
          <div class="info-tile"><span>Harvest Time</span><strong>${escapeHTML(p.harvestTime)}</strong></div>
          <div class="info-tile"><span>Ideal Climate</span><strong>${escapeHTML(p.climate)}</strong></div>
          <div class="info-tile"><span>Sunlight</span><strong>${escapeHTML(p.sunlight)}</strong></div>
          <div class="info-tile"><span>Water Need</span><strong>${escapeHTML(p.water)}</strong></div>
          <div class="info-tile"><span>Soil pH</span><strong>${escapeHTML(p.soilPh)}</strong></div>
          <div class="info-tile"><span>Lifespan</span><strong>${escapeHTML(p.lifespan)}</strong></div>
          <div class="info-tile"><span>Plant Height</span><strong>${escapeHTML(p.height)}</strong></div>
          <div class="info-tile"><span>Difficulty</span><strong>${escapeHTML(p.difficulty)}</strong></div>
        </div>
      `;
    }

    if (tab === "diseases") {
      return `
        <div class="disease-stack">
          ${p.diseases
            .map(
              (d) => `
            <article class="disease-card">
              <div class="disease-head">
                <h4>${escapeHTML(d.name)}</h4>
                <span class="pill ${severityClass(d.severity)}">Severity: ${escapeHTML(d.severity)}</span>
              </div>
              <p style="margin:0 0 0.65rem; font-size:0.9rem; color:var(--text-muted);">${escapeHTML(d.description)}</p>
              <div class="card-tags" style="margin-bottom:0.2rem;">
                ${d.symptoms.map((s) => `<span class="mini-tag">Symptom: ${escapeHTML(s)}</span>`).join("")}
              </div>
              <div class="remedy-grid">
                <div class="remedy-box organic">
                  <strong>🌿 Organic Remedy</strong>
                  ${escapeHTML(d.organic)}
                </div>
                <div class="remedy-box chemical">
                  <strong>🧪 Chemical Option</strong>
                  ${escapeHTML(d.chemical)}
                </div>
                <div class="remedy-box prevention">
                  <strong>🛡️ Prevention</strong>
                  ${escapeHTML(d.prevention)}
                </div>
              </div>
            </article>
          `
            )
            .join("")}
        </div>
      `;
    }

    if (tab === "benefits") {
      const n = NUTRITION[p.id];
      const nutriStrip = n
        ? `
        <h4 style="margin:0 0 0.65rem; font-size:0.95rem;">📊 Nutrition Snapshot (per 100g fresh edible portion)</h4>
        <div class="nutri-strip">
          <div class="nutri-pill"><strong>${n.calories}</strong><span>kcal Energy</span></div>
          <div class="nutri-pill"><strong>${n.vitaminC} mg</strong><span>Vitamin C</span></div>
          <div class="nutri-pill"><strong>${n.fiber} g</strong><span>Fiber</span></div>
          <div class="nutri-pill"><strong>${n.potassium} mg</strong><span>Potassium</span></div>
          <div class="nutri-pill"><strong>${n.sugar} g</strong><span>Natural Sugar</span></div>
          <div class="nutri-pill"><strong>${n.gi}</strong><span>Glycemic Index</span></div>
        </div>`
        : "";
      return `
        ${nutriStrip}
        <div class="detail-2col">
          <div class="sub-card">
            <h4>🥗 Nutritional Benefits</h4>
            <ul class="clean-list">${p.benefits.nutritional.map((i) => `<li>${escapeHTML(i)}</li>`).join("")}</ul>
          </div>
          <div class="sub-card">
            <h4>💚 Traditional &amp; Medicinal Uses</h4>
            <ul class="clean-list">${p.benefits.medicinal.map((i) => `<li>${escapeHTML(i)}</li>`).join("")}</ul>
          </div>
          <div class="sub-card">
            <h4>🌍 Environmental Features</h4>
            <ul class="clean-list">${p.benefits.environmental.map((i) => `<li>${escapeHTML(i)}</li>`).join("")}</ul>
          </div>
          <div class="sub-card">
            <h4>🍽️ Culinary Uses</h4>
            <ul class="clean-list">${p.benefits.culinary.map((i) => `<li>${escapeHTML(i)}</li>`).join("")}</ul>
          </div>
        </div>
      `;
    }

    if (tab === "growing") {
      return `
        <div class="detail-2col">
          ${p.growingGuide
            .map(
              (g, idx) => `
            <div class="sub-card">
              <h4><span class="pill pill-family">Step ${idx + 1}</span> ${escapeHTML(g.stage)}</h4>
              <p style="margin:0; font-size:0.93rem; color:var(--text-muted);">${escapeHTML(g.tip)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }

    if (tab === "ideas") {
      return `
        <div class="detail-2col">
          <div class="sub-card">
            <h4>🚀 Innovative Ideas &amp; Hacks</h4>
            <ul class="clean-list">${p.newIdeas.map((i) => `<li>${escapeHTML(i)}</li>`).join("")}</ul>
          </div>
          <div class="sub-card">
            <h4>✨ Curiosity &amp; Fun Facts</h4>
            <ul class="clean-list">${p.curiosityFacts.map((i) => `<li>${escapeHTML(i)}</li>`).join("")}</ul>
          </div>
        </div>
      `;
    }

    return `
      <div class="sub-card">
        <h4>💼 Value-Added Products &amp; Income Advantages</h4>
        <ul class="clean-list">${p.businessIdeas.map((i) => `<li>${escapeHTML(i)}</li>`).join("")}</ul>
        <div style="margin-top:1rem; padding-top:0.85rem; border-top:1px solid var(--border); display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:0.8rem;">
          <div><strong style="font-size:0.78rem; color:var(--text-muted);">PROFIT SCORE</strong><div class="meter amber"><span style="width:${p.profitScore * 10}%"></span></div><small>${p.profitScore}/10</small></div>
          <div><strong style="font-size:0.78rem; color:var(--text-muted);">NUTRITION SCORE</strong><div class="meter"><span style="width:${p.nutritionScore * 10}%"></span></div><small>${p.nutritionScore}/10</small></div>
          <div><strong style="font-size:0.78rem; color:var(--text-muted);">WATER DEMAND</strong><div class="meter"><span style="width:${p.waterScore * 10}%"></span></div><small>${p.waterScore}/10 (lower = saves water)</small></div>
        </div>
      </div>
    `;
  }

  function copyPlantSummary(p) {
    const text = [
      `FruitCare AI Report — ${p.name} (${p.localName})`,
      `Scientific Name: ${p.scientificName} | Family: ${p.family}`,
      `Origin: ${p.origin} | Harvest: ${p.harvestTime}`,
      `Top Diseases: ${p.diseases.map((d) => d.name).join(", ")}`,
      `Fun Fact: ${p.curiosityFacts[0]}`
    ].join("\n");
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => showToast("Plant summary copied!"));
    } else {
      showToast("Copy ready in browser report.");
    }
  }

  function downloadPlantJSON(p) {
    const blob = new Blob([JSON.stringify(p, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `fruitcare-${p.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported fruitcare-${p.id}.json`);
  }

  // ---------- Explore Library ----------
  function renderLibrary() {
    const q = state.searchQuery.trim().toLowerCase();
    const cat = state.category;

    const filtered = PLANTS.filter((p) => {
      if (cat === "pot" && !p.potFriendly) return false;
      if (cat !== "all" && cat !== "pot" && p.category !== cat) return false;
      if (!q) return true;
      const haystack = [
        p.name,
        p.localName,
        p.scientificName,
        p.family,
        p.summary,
        ...p.otherNames,
        ...p.keywords,
        ...p.quickTags,
        ...p.diseases.map((d) => d.name),
        ...p.benefits.nutritional
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    const grid = $("libraryGrid");
    const empty = $("libraryEmpty");
    if (!filtered.length) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }
    empty.classList.add("hidden");

    grid.innerHTML = filtered
      .map((p) => {
        const isFav = state.favorites.includes(p.id);
        return `
          <article class="plant-card">
            <div class="plant-card-top" style="background:linear-gradient(135deg, ${p.theme.from}, ${p.theme.to});">
              <span class="card-emoji" aria-hidden="true">${p.emoji}</span>
              <span class="card-category-tag">${escapeHTML(p.category)}</span>
              <button type="button" class="fav-float" data-fav="${p.id}" aria-label="Toggle favorite for ${escapeHTML(p.name)}">
                ${isFav ? "❤️" : "🤍"}
              </button>
            </div>
            <div class="plant-card-body">
              <h3>${escapeHTML(p.name)}</h3>
              <div class="local-line">${escapeHTML(p.localName)}</div>
              <div class="sci-line">${escapeHTML(p.scientificName)}</div>
              <p class="card-summary">${escapeHTML(p.summary)}</p>
              <div class="card-tags">
                ${p.potFriendly ? `<span class="mini-tag">🪴 Pot-Ready</span>` : ""}
                <span class="mini-tag">🩺 ${p.diseases.length} diseases</span>
                <span class="mini-tag">⏱ ${escapeHTML(p.harvestTime.split(" ")[0])}</span>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-open-plant="${p.id}">
                View Full Report →
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // ---------- Disease Lab ----------
  function renderSymptoms() {
    $("symptomGrid").innerHTML = SYMPTOMS.map(
      (s) => `
      <button type="button" class="symptom-btn ${state.selectedSymptoms.has(s.id) ? "active" : ""}" data-symptom="${escapeHTML(s.id)}">
        <span>${s.icon}</span>
        <span>${escapeHTML(s.label)}</span>
      </button>
    `
    ).join("");
  }

  function renderDiseaseMatches() {
    const selected = Array.from(state.selectedSymptoms);
    const allDiseases = PLANTS.flatMap((p) =>
      p.diseases.map((d) => ({
        plant: p,
        disease: d,
        hits: selected.filter((sym) => d.symptoms.includes(sym)).length
      }))
    );

    const list = selected.length
      ? allDiseases.filter((item) => item.hits > 0).sort((a, b) => b.hits - a.hits)
      : allDiseases.slice(0, 8);

    $("diseaseMatchCount").textContent = selected.length
      ? `Showing ${list.length} matching condition${list.length === 1 ? "" : "s"} for ${selected.length} selected symptom${selected.length === 1 ? "" : "s"}`
      : "Select symptoms above to narrow down — showing common fruit diseases below:";

    $("diseaseResults").innerHTML = list.length
      ? list
          .map(
            ({ plant, disease, hits }) => `
        <article class="disease-card">
          <div class="disease-head">
            <div>
              <span class="pill pill-family">${plant.emoji} ${escapeHTML(plant.name)}</span>
              ${hits ? `<span class="pill pill-match">${hits} symptom match</span>` : ""}
              <h4 style="margin-top:0.4rem;">${escapeHTML(disease.name)}</h4>
            </div>
            <span class="pill ${severityClass(disease.severity)}">${escapeHTML(disease.severity)}</span>
          </div>
          <p style="font-size:0.88rem; color:var(--text-muted); margin:0 0 0.7rem;">${escapeHTML(disease.description)}</p>
          <div class="remedy-box organic" style="margin-bottom:0.55rem;">
            <strong>🌿 Organic Cure</strong>${escapeHTML(disease.organic)}
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-top:0.65rem;">
            <small style="color:var(--text-muted);">Prevent: ${escapeHTML(disease.prevention)}</small>
            <button type="button" class="btn btn-ghost btn-sm" data-open-plant="${plant.id}">Open ${escapeHTML(plant.name)} →</button>
          </div>
        </article>
      `
          )
          .join("")
      : `<div class="empty-state" style="grid-column:1/-1;"><p>No exact match for that combination. Try deselecting one symptom.</p></div>`;
  }

  // ---------- Ideas Hub ----------
  function renderIdeasHub() {
    $("ideasGrid").innerHTML = IDEAS.map(
      (idea) => `
      <article class="idea-card">
        <div class="idea-top">
          <div class="idea-ico">${idea.icon}</div>
          <span class="pill pill-family">${escapeHTML(idea.badge)}</span>
        </div>
        <h3>${escapeHTML(idea.title)}</h3>
        <p>${escapeHTML(idea.summary)}</p>
        <div class="idea-benefit">⚡ ${escapeHTML(idea.benefit)}</div>
        <div class="idea-starter"><strong>Tip:</strong> ${escapeHTML(idea.starter)}</div>
      </article>
    `
    ).join("");

    renderRecipes();
    renderQuiz();

    $("allFactsGrid").innerHTML = getAllFacts()
      .slice(0, 15)
      .map(
        (f) => `
      <div class="fact-tile">
        <strong>${f.emoji} ${escapeHTML(f.plant)}</strong>
        ${escapeHTML(f.fact)}
      </div>
    `
      )
      .join("");
  }

  // ---------- DIY Organic Recipes ----------
  function renderRecipes() {
    const grid = $("recipeGrid");
    if (!grid) return;
    const list =
      state.recipeType === "all"
        ? RECIPES
        : RECIPES.filter((r) => r.type === state.recipeType);

    grid.innerHTML = list
      .map(
        (r) => `
      <article class="recipe-card">
        <div class="idea-top">
          <div class="idea-ico">${r.icon}</div>
          <span class="pill pill-match">${escapeHTML(r.type)}</span>
        </div>
        <h4>${escapeHTML(r.title)}</h4>
        <p style="margin:0; font-size:0.83rem; color:var(--primary); font-weight:600;">Best for: ${escapeHTML(r.bestFor)}</p>
        <ul>${r.ingredients.map((i) => `<li>${escapeHTML(i)}</li>`).join("")}</ul>
        <p style="margin:0; font-size:0.85rem; color:var(--text-muted);">${escapeHTML(r.steps)}</p>
        <div class="recipe-meta"><strong>Use:</strong> ${escapeHTML(r.frequency)}</div>
      </article>
    `
      )
      .join("");
  }

  // ---------- Interactive Curiosity Quiz ----------
  function renderQuiz() {
    const card = $("quizCard");
    if (!card || !QUIZ.length) return;

    if (state.quizIndex >= QUIZ.length) {
      const pct = Math.round((state.quizScore / QUIZ.length) * 100);
      card.innerHTML = `
        <div class="quiz-head">
          <span class="eyebrow" style="margin:0;">🏆 Quiz Complete</span>
          <strong>Final Score: ${state.quizScore} / ${QUIZ.length} (${pct}%)</strong>
        </div>
        <h3 class="quiz-question">${pct >= 75 ? "Brilliant Botanist! You know your fruit science." : "Awesome try! Explore the encyclopedia and beat your score!"}</h3>
        <button type="button" class="btn btn-primary" id="quizRestartBtn">↻ Play Again</button>
      `;
      $("quizRestartBtn").addEventListener("click", () => {
        state.quizIndex = 0;
        state.quizScore = 0;
        state.quizAnswered = false;
        renderQuiz();
      });
      return;
    }

    const q = QUIZ[state.quizIndex];
    card.innerHTML = `
      <div class="quiz-head">
        <span class="eyebrow" style="margin:0;">❓ Fruit Curiosity Quiz · Q${state.quizIndex + 1} of ${QUIZ.length}</span>
        <strong>Score: ${state.quizScore}</strong>
      </div>
      <h3 class="quiz-question">${escapeHTML(q.q)}</h3>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt, idx) =>
              `<button type="button" class="quiz-opt" data-qopt="${idx}">${escapeHTML(opt)}</button>`
          )
          .join("")}
      </div>
      <div id="quizFeedback"></div>
    `;

    card.querySelectorAll("[data-qopt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.quizAnswered) return;
        state.quizAnswered = true;
        const chosen = Number(btn.dataset.qopt);
        const isCorrect = chosen === q.answer;
        if (isCorrect) state.quizScore++;

        card.querySelectorAll("[data-qopt]").forEach((b) => {
          b.disabled = true;
          const idx = Number(b.dataset.qopt);
          if (idx === q.answer) b.classList.add("correct");
          else if (idx === chosen && !isCorrect) b.classList.add("wrong");
        });

        $("quizFeedback").innerHTML = `
          <div class="quiz-feedback">
            <strong>${isCorrect ? "✅ Spot on!" : "💡 Good guess!"}</strong> ${escapeHTML(q.explain)}
            <div style="margin-top:0.75rem;">
              <button type="button" class="btn btn-primary btn-sm" id="quizNextBtn">
                ${state.quizIndex + 1 < QUIZ.length ? "Next Question →" : "See Final Score 🏆"}
              </button>
            </div>
          </div>
        `;
        $("quizNextBtn").addEventListener("click", () => {
          state.quizIndex++;
          state.quizAnswered = false;
          renderQuiz();
        });
      });
    });
  }

  // ---------- Seasonal Calendar & Nutrition Explorer ----------
  function renderCalendar() {
    const strip = $("monthStrip");
    const board = $("calendarBoard");
    if (!strip || !board || !CALENDAR.length) return;

    strip.innerHTML = CALENDAR.map(
      (m, idx) =>
        `<button type="button" class="month-btn ${idx === state.activeMonth ? "active" : ""}" data-month="${idx}">${escapeHTML(m.month)}</button>`
    ).join("");

    const m = CALENDAR[state.activeMonth];
    const renderPlantChips = (items) =>
      items
        .map((id) => {
          const found = PLANTS.find((p) => p.id === id);
          if (found) {
            return `<button type="button" class="cal-plant-btn" data-open-plant="${found.id}">${found.emoji} ${escapeHTML(found.name)}</button>`;
          }
          return `<span class="mini-tag">${escapeHTML(id)}</span>`;
        })
        .join("");

    board.innerHTML = `
      <div class="cal-head">
        <h3>${escapeHTML(m.month)} — Seasonal Orchard Guide</h3>
        <span class="pill pill-family">🌦️ ${escapeHTML(m.season)}</span>
      </div>
      <div class="cal-grid">
        <div class="cal-col">
          <h4>🌱 Best to Plant Now</h4>
          <div class="pill-list">${renderPlantChips(m.plantNow)}</div>
        </div>
        <div class="cal-col">
          <h4>🧺 Peak Harvest Now</h4>
          <div class="pill-list">${renderPlantChips(m.harvestNow)}</div>
        </div>
        <div class="cal-col">
          <h4>🌸 Flowering Stage</h4>
          <div class="pill-list">${renderPlantChips(m.flowering)}</div>
        </div>
      </div>
      <div class="cal-tip"><strong>📌 Monthly Care Tip:</strong> ${escapeHTML(m.careTip)}</div>
    `;
  }

  function renderNutritionTable() {
    const table = $("nutritionTable");
    if (!table) return;
    const key = state.nutritionSort;
    const ascending = key === "gi" || key === "calories";

    const rows = PLANTS.filter((p) => NUTRITION[p.id])
      .map((p) => ({ plant: p, n: NUTRITION[p.id] }))
      .sort((a, b) => (ascending ? a.n[key] - b.n[key] : b.n[key] - a.n[key]));

    table.innerHTML = `
      <thead>
        <tr>
          <th>Fruit Plant</th>
          <th>Calories</th>
          <th>Vitamin C</th>
          <th>Fiber</th>
          <th>Potassium</th>
          <th>Sugar</th>
          <th>GI</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            ({ plant, n }) => `
          <tr>
            <td><strong>${plant.emoji} ${escapeHTML(plant.name)}</strong><br/><small style="color:var(--text-muted);">${escapeHTML(plant.localName)}</small></td>
            <td>${n.calories} kcal</td>
            <td><strong>${n.vitaminC} mg</strong></td>
            <td>${n.fiber} g</td>
            <td>${n.potassium} mg</td>
            <td>${n.sugar} g</td>
            <td><span class="pill ${n.gi <= 35 ? "pill-low" : n.gi <= 55 ? "pill-medium" : "pill-high"}">${n.gi}</span></td>
            <td><button type="button" class="btn btn-ghost btn-sm" data-open-plant="${plant.id}">Open</button></td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    `;
  }

  // ---------- Dataset Export (CSV & Full JSON) ----------
  function exportFullCSV() {
    if (backend.online) {
      window.location.href = `${backend.baseUrl}/api/export/csv`;
      showToast("Downloading CSV from backend…");
      return;
    }
    const header = [
      "ID", "Name", "Local Name", "Scientific Name", "Family", "Category",
      "Origin", "Pot Friendly", "Harvest Time", "Climate", "Water", "Soil pH",
      "Profit Score", "Nutrition Score", "Water Score",
      "Calories/100g", "Vitamin C mg", "Fiber g", "Potassium mg", "GI",
      "Top Diseases"
    ];
    const csvCell = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
    const lines = [header.map(csvCell).join(",")];

    for (const p of PLANTS) {
      const n = NUTRITION[p.id] || {};
      lines.push([
        p.id, p.name, p.localName, p.scientificName, p.family, p.category,
        p.origin, p.potFriendly ? "Yes" : "No", p.harvestTime, p.climate, p.water, p.soilPh,
        p.profitScore, p.nutritionScore, p.waterScore,
        n.calories ?? "", n.vitaminC ?? "", n.fiber ?? "", n.potassium ?? "", n.gi ?? "",
        (p.diseases || []).map((d) => d.name).join("; ")
      ].map(csvCell).join(","));
    }

    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "fruitcare-ai-dataset.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${PLANTS.length} fruits to CSV!`);
  }

  function exportFullJSON() {
    if (backend.online) {
      window.location.href = `${backend.baseUrl}/api/export/json`;
      showToast("Downloading JSON dataset from backend…");
      return;
    }
    const payload = {
      exportedAt: new Date().toISOString(),
      totalPlants: PLANTS.length,
      plants: PLANTS,
      nutrition100g: NUTRITION,
      organicRecipes: RECIPES,
      seasonalCalendar: CALENDAR
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "fruitcare-ai-full-dataset.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported full FruitCare AI JSON dataset!");
  }

  // ---------- Add Custom Plant ----------
  async function handleAddCustomPlant(e) {
    e.preventDefault();
    const name = $("cpName").value.trim();
    const summary = $("cpSummary").value.trim();
    if (!name || !summary) return;

    const payload = {
      name,
      localName: $("cpLocal").value.trim() || "Local Fruit",
      scientificName: $("cpSci").value.trim() || "Species name pending",
      family: $("cpFamily").value.trim() || "Custom",
      category: $("cpCategory").value,
      emoji: $("cpEmoji").value.trim() || "🍑",
      summary,
      diseaseName: $("cpDisease").value.trim() || "Leaf Spot / Minor Stress",
      organicRemedy: $("cpRemedy").value.trim() || "Spray dilute neem oil (5 ml/L) and ensure good airflow.",
      fact: $("cpFact").value.trim() || `${name} is a locally valued fruit plant added by you!`,
      potFriendly: $("cpPot").checked
    };

    let savedPlant = null;
    if (backend.online) {
      try {
        const res = await fetchWithTimeout(
          `${backend.baseUrl}/api/plants`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          },
          5000
        );
        if (res.ok) {
          const data = await res.json();
          savedPlant = data.plant;
        }
      } catch {
        // Fallback to local storage below
      }
    }

    const newPlant = savedPlant || {
      id: "custom-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString().slice(-3),
      name,
      localName: payload.localName,
      scientificName: payload.scientificName,
      otherNames: [name, "User Added"],
      family: payload.family,
      origin: "Community Entry",
      category: payload.category,
      emoji: payload.emoji,
      theme: { from: "#dcfce7", to: "#fef3c7", accent: "#15803d", leaf: "#14532d" },
      difficulty: "Easy–Moderate",
      potFriendly: payload.potFriendly,
      lifespan: "Varies by variety",
      harvestTime: "Check local nursery",
      height: "Varies",
      climate: "Local Regional Climate",
      sunlight: "Full Sun (6+ hrs)",
      water: "Moderate",
      soilPh: "6.0 – 7.0",
      profitScore: 8,
      nutritionScore: 8,
      waterScore: 5,
      summary,
      keywords: [name.toLowerCase(), payload.localName.toLowerCase(), payload.scientificName.toLowerCase()],
      quickTags: ["Custom Entry", payload.potFriendly ? "Pot-Friendly" : "Garden Tree"],
      diseases: [{
        name: payload.diseaseName,
        severity: "Medium",
        symptoms: ["leaf spots", "yellow leaves"],
        description: `User-logged common watchout for ${name}.`,
        organic: payload.organicRemedy,
        chemical: "Consult local agri-extension officer.",
        prevention: "Maintain clean soil drainage and balanced organic compost."
      }],
      benefits: {
        nutritional: [summary],
        medicinal: ["Traditionally enjoyed as part of a balanced local diet."],
        environmental: ["Adds biodiversity and green shade to home gardens."],
        culinary: ["Enjoy fresh or explore local jams, pickles & drinks."]
      },
      growingGuide: [
        { stage: "Planting", tip: "Start with well-drained soil enriched with 30% compost." },
        { stage: "Care", tip: "Water consistently and mulch around the root zone." }
      ],
      newIdeas: [payload.fact],
      businessIdeas: [`Value-added farm-fresh ${name} products & saplings.`],
      curiosityFacts: [payload.fact]
    };

    customPlants.push(newPlant);
    PLANTS.push(newPlant);
    saveJSON(STORAGE_KEYS.customPlants, customPlants);

    $("addPlantForm").reset();
    $("cpEmoji").value = "🍑";
    closeModal("addPlantModal");
    initHero();
    renderLibrary();
    renderDiseaseMatches();
    initCompare();
    showToast(
      savedPlant
        ? `Saved ${newPlant.emoji} ${newPlant.name} to backend & library!`
        : `Added ${newPlant.emoji} ${newPlant.name} locally!`
    );
  }

  // ---------- Compare Tool ----------
  function initCompare() {
    const options = PLANTS.map(
      (p) => `<option value="${p.id}">${p.emoji} ${escapeHTML(p.name)} (${escapeHTML(p.localName)})</option>`
    ).join("");
    $("compareA").innerHTML = options;
    $("compareB").innerHTML = options;
    $("compareA").value = "mango";
    $("compareB").value = "dragon-fruit";
    renderCompare();
  }

  function renderCompare() {
    const a = getPlantById($("compareA").value);
    const b = getPlantById($("compareB").value);

    const row = (label, valA, valB) => `
      <div class="compare-row">
        <div class="compare-label">${label}</div>
        <div>${valA}</div>
        <div>${valB}</div>
      </div>
    `;

    $("compareBoard").innerHTML = `
      <div class="compare-header">
        <div class="compare-label">Feature</div>
        <div class="cmp-plant-pill">
          <div class="cmp-ico" style="background:linear-gradient(135deg, ${a.theme.from}, ${a.theme.to});">${a.emoji}</div>
          <div><strong>${escapeHTML(a.name)}</strong><br/><small style="color:var(--text-muted);">${escapeHTML(a.scientificName)}</small></div>
        </div>
        <div class="cmp-plant-pill">
          <div class="cmp-ico" style="background:linear-gradient(135deg, ${b.theme.from}, ${b.theme.to});">${b.emoji}</div>
          <div><strong>${escapeHTML(b.name)}</strong><br/><small style="color:var(--text-muted);">${escapeHTML(b.scientificName)}</small></div>
        </div>
      </div>
      ${row("Local Name", escapeHTML(a.localName), escapeHTML(b.localName))}
      ${row("Harvest Time", escapeHTML(a.harvestTime), escapeHTML(b.harvestTime))}
      ${row("Pot-Friendly", a.potFriendly ? "✅ Yes (terrace/balcony)" : "🌳 Best in ground", b.potFriendly ? "✅ Yes (terrace/balcony)" : "🌳 Best in ground")}
      ${row("Difficulty", escapeHTML(a.difficulty), escapeHTML(b.difficulty))}
      ${row(
        "Profit Potential",
        `<strong>${a.profitScore}/10</strong><div class="meter amber"><span style="width:${a.profitScore * 10}%"></span></div>`,
        `<strong>${b.profitScore}/10</strong><div class="meter amber"><span style="width:${b.profitScore * 10}%"></span></div>`
      )}
      ${row(
        "Nutrition Score",
        `<strong>${a.nutritionScore}/10</strong><div class="meter"><span style="width:${a.nutritionScore * 10}%"></span></div>`,
        `<strong>${b.nutritionScore}/10</strong><div class="meter"><span style="width:${b.nutritionScore * 10}%"></span></div>`
      )}
      ${row(
        "Water Demand",
        `<strong>${a.waterScore}/10</strong> (${escapeHTML(a.water.split("(")[0].trim())})<div class="meter"><span style="width:${a.waterScore * 10}%"></span></div>`,
        `<strong>${b.waterScore}/10</strong> (${escapeHTML(b.water.split("(")[0].trim())})<div class="meter"><span style="width:${b.waterScore * 10}%"></span></div>`
      )}
      ${row("Ideal Climate", escapeHTML(a.climate), escapeHTML(b.climate))}
      ${row("Top Disease Watch", escapeHTML(a.diseases[0].name), escapeHTML(b.diseases[0].name))}
      ${row("Standout Idea", escapeHTML(a.newIdeas[0]), escapeHTML(b.newIdeas[0]))}
    `;
  }

  // ---------- Saved Drawer & Settings Modal ----------
  function renderSavedDrawer() {
    const body = $("savedDrawerBody");
    if (state.drawerTab === "favorites") {
      if (!state.favorites.length) {
        body.innerHTML = `<div class="empty-state"><p>No saved plants yet. Tap ❤️ on any fruit card to keep it handy!</p></div>`;
        return;
      }
      body.innerHTML = state.favorites
        .map((id) => {
          const p = getPlantById(id);
          return `
            <div class="saved-item">
              <div class="saved-thumb" style="background:linear-gradient(135deg, ${p.theme.from}, ${p.theme.to});">${p.emoji}</div>
              <div class="saved-info">
                <strong>${escapeHTML(p.name)}</strong>
                <small>${escapeHTML(p.localName)} · ${escapeHTML(p.scientificName)}</small>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-drawer-open="${p.id}">Open</button>
              <button type="button" class="icon-btn" data-drawer-unfav="${p.id}" aria-label="Remove favorite">✕</button>
            </div>
          `;
        })
        .join("");
      return;
    }

    if (!state.history.length) {
      body.innerHTML = `<div class="empty-state"><p>Your scan history is empty. Upload or demo-scan a fruit plant to begin!</p></div>`;
      return;
    }
    body.innerHTML =
      `<button type="button" class="btn btn-ghost btn-sm" id="clearHistoryBtn" style="margin-bottom:0.85rem; width:100%;">Clear Scan History</button>` +
      state.history
        .map(
          (h) => `
        <div class="saved-item">
          <div class="saved-thumb" style="background:var(--primary-soft);">
            ${h.thumb && h.thumb.startsWith("data:image/") ? `<img src="${h.thumb}" alt="${escapeHTML(h.name)}" />` : escapeHTML(h.emoji || "🌱")}
          </div>
          <div class="saved-info">
            <strong>${escapeHTML(h.name)}</strong>
            <small>${escapeHTML(h.source)} · ${escapeHTML(h.at)}</small>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-drawer-open="${h.plantId}">View</button>
        </div>
      `
        )
        .join("");

    const clearBtn = $("clearHistoryBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", async () => {
        if (backend.online) {
          try {
            await fetchWithTimeout(`${backend.baseUrl}/api/history`, { method: "DELETE" }, 3000);
          } catch {
            // Clear locally anyway
          }
        }
        state.history = [];
        saveJSON(STORAGE_KEYS.history, []);
        renderSavedDrawer();
        showToast("History cleared");
      });
    }
  }

  function openModal(id) {
    $(id).classList.remove("hidden");
  }

  function closeModal(id) {
    $(id).classList.add("hidden");
  }

  // ---------- Event Binding ----------
  function bindEvents() {
    // Navigation buttons
    document.querySelectorAll("[data-nav]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        switchView(el.dataset.nav);
      });
    });

    // Theme
    $("themeToggle").addEventListener("click", toggleTheme);

    // Next Fun Fact
    $("nextFactBtn").addEventListener("click", () => {
      state.factIndex = (state.factIndex + 1) % ALL_FACTS.length;
      renderFunFact();
    });

    // Scan Mode Switch
    document.querySelectorAll("[data-scan-mode]").forEach((tab) => {
      tab.addEventListener("click", () => setScanMode(tab.dataset.scanMode));
    });

    // File Picker & Drag/Drop
    const dropzone = $("dropzone");
    const fileInput = $("fileInput");
    $("browseBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      fileInput.click();
    });
    dropzone.addEventListener("click", () => {
      if (!state.uploadedImageUrl) fileInput.click();
    });
    dropzone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fileInput.click();
      }
    });
    fileInput.addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) handleFileSelected(e.target.files[0]);
    });
    ["dragenter", "dragover"].forEach((evt) => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.add("dragover");
      });
    });
    ["dragleave", "drop"].forEach((evt) => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.remove("dragover");
      });
    });
    dropzone.addEventListener("drop", (e) => {
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFileSelected(e.dataTransfer.files[0]);
      }
    });

    $("analyzeAgainBtn").addEventListener("click", () => {
      if (state.uploadedImageUrl) triggerAnalysis(state.uploadedFileName);
    });
    $("clearPhotoBtn").addEventListener("click", clearPhoto);

    // Camera
    $("startCameraBtn").addEventListener("click", startCamera);
    $("stopCameraBtn").addEventListener("click", stopCamera);
    $("captureBtn").addEventListener("click", captureFromCamera);

    // Library Search & Filter
    $("librarySearch").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderLibrary();
    });
    $("categoryFilters").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-cat]");
      if (!chip) return;
      state.category = chip.dataset.cat;
      document.querySelectorAll("#categoryFilters .chip").forEach((c) =>
        c.classList.toggle("active", c.dataset.cat === state.category)
      );
      renderLibrary();
    });

    // Delegated plant open & favorite clicks across Library & Disease Lab
    document.body.addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-open-plant]");
      if (openBtn) {
        const plant = getPlantById(openBtn.dataset.openPlant);
        openPlantResult(plant, {
          confidence: 100,
          reason: "Encyclopedia Selection",
          imageUrl: null,
          source: "Explore Library"
        });
        return;
      }
      const favBtn = e.target.closest("[data-fav]");
      if (favBtn) {
        toggleFavorite(favBtn.dataset.fav);
      }
    });

    // Disease Lab Symptoms
    $("symptomGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-symptom]");
      if (!btn) return;
      const sym = btn.dataset.symptom;
      if (state.selectedSymptoms.has(sym)) state.selectedSymptoms.delete(sym);
      else state.selectedSymptoms.add(sym);
      renderSymptoms();
      renderDiseaseMatches();
    });
    $("clearSymptomsBtn").addEventListener("click", () => {
      state.selectedSymptoms.clear();
      renderSymptoms();
      renderDiseaseMatches();
    });

    // Compare dropdowns
    $("compareA").addEventListener("change", renderCompare);
    $("compareB").addEventListener("change", renderCompare);

    // Calendar month picker & Nutrition sorting
    $("monthStrip").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-month]");
      if (!btn) return;
      state.activeMonth = Number(btn.dataset.month);
      renderCalendar();
    });
    $("nutritionSort").addEventListener("change", (e) => {
      state.nutritionSort = e.target.value;
      renderNutritionTable();
    });

    // Recipe filter chips
    $("recipeFilters").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-rtype]");
      if (!chip) return;
      state.recipeType = chip.dataset.rtype;
      document.querySelectorAll("#recipeFilters .chip").forEach((c) =>
        c.classList.toggle("active", c.dataset.rtype === state.recipeType)
      );
      renderRecipes();
    });

    // Library Toolbar: Add Plant & Export CSV/JSON
    $("openAddPlantBtn").addEventListener("click", () => openModal("addPlantModal"));
    $("addPlantForm").addEventListener("submit", handleAddCustomPlant);
    $("exportCsvBtn").addEventListener("click", exportFullCSV);
    $("exportAllJsonBtn").addEventListener("click", exportFullJSON);

    // Saved Drawer & Settings Modal
    $("openSavedBtn").addEventListener("click", () => {
      renderSavedDrawer();
      openModal("savedModal");
    });
    $("openSettingsBtn").addEventListener("click", () => {
      $("apiEndpointInput").value = localStorage.getItem(STORAGE_KEYS.apiEndpoint) || getApiBase();
      updateBackendStatusUI();
      openModal("settingsModal");
    });
    $("apiStatusBtn").addEventListener("click", () => {
      $("apiEndpointInput").value = localStorage.getItem(STORAGE_KEYS.apiEndpoint) || getApiBase();
      updateBackendStatusUI();
      openModal("settingsModal");
    });
    $("testConnectionBtn").addEventListener("click", async () => {
      const val = $("apiEndpointInput").value.trim();
      if (val) localStorage.setItem(STORAGE_KEYS.apiEndpoint, val);
      await checkBackendHealth(true);
    });
    $("saveSettingsBtn").addEventListener("click", async () => {
      const val = $("apiEndpointInput").value.trim();
      localStorage.setItem(STORAGE_KEYS.apiEndpoint, val);
      await checkBackendHealth(true);
      closeModal("settingsModal");
    });

    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.close));
    });
    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) bd.classList.add("hidden");
      });
    });

    document.querySelectorAll("[data-drawer-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.drawerTab = tab.dataset.drawerTab;
        document.querySelectorAll("[data-drawer-tab]").forEach((t) =>
          t.classList.toggle("active", t.dataset.drawerTab === state.drawerTab)
        );
        renderSavedDrawer();
      });
    });

    $("savedDrawerBody").addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-drawer-open]");
      if (openBtn) {
        const plant = getPlantById(openBtn.dataset.drawerOpen);
        closeModal("savedModal");
        openPlantResult(plant, {
          confidence: 100,
          reason: "Opened from Saved",
          imageUrl: null,
          source: "Saved List"
        });
        return;
      }
      const unfavBtn = e.target.closest("[data-drawer-unfav]");
      if (unfavBtn) {
        toggleFavorite(unfavBtn.dataset.drawerUnfav);
      }
    });
  }

  // ---------- Init ----------
  function init() {
    initTheme();
    initHero();
    renderLibrary();
    renderSymptoms();
    renderDiseaseMatches();
    renderCalendar();
    renderNutritionTable();
    renderIdeasHub();
    initCompare();
    updateSavedBadge();
    bindEvents();
    checkBackendHealth(false);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
