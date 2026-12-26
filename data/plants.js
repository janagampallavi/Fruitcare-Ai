// FruitCare AI — Rich Botanical & Horticultural Dataset
// Includes English, Telugu, and Scientific names, diseases, remedies, benefits,
// growing guides, value-added ideas, and curiosity facts.

window.FRUITCARE_DATA = {
  plants: [
    {
      id: "mango",
      name: "Mango",
      localName: "మామిడి (Mamidi)",
      scientificName: "Mangifera indica",
      otherNames: ["King of Fruits", "Aam", "Indian Mango", "Amba"],
      family: "Anacardiaceae",
      origin: "South Asia (India & Myanmar)",
      category: "tropical",
      emoji: "🥭",
      theme: { from: "#fef3c7", to: "#fde68a", accent: "#d97706", leaf: "#15803d" },
      difficulty: "Moderate",
      potFriendly: false,
      lifespan: "100+ years",
      harvestTime: "3–5 years (grafted)",
      height: "10–35 m (3–5 m dwarf grafted)",
      climate: "Tropical & Subtropical (24–30°C)",
      sunlight: "Full Sun (6–8+ hrs)",
      water: "Moderate (reduce before flowering)",
      soilPh: "5.5 – 7.5",
      profitScore: 9,
      nutritionScore: 9,
      waterScore: 5,
      summary:
        "Known as the King of Fruits, Mango is a hardy evergreen tree prized for its sweet tropical fruit, medicinal bark/leaves, deep shade, and huge economic value across global markets.",
      keywords: ["mango", "mamidi", "aam", "mangifera", "alphonso", "banganapalli", "totapuri", "dasheri"],
      quickTags: ["Evergreen", "Deep Root", "High Value", "Drought Tolerant"],
      diseases: [
        {
          name: "Powdery Mildew",
          severity: "High",
          symptoms: ["white powder", "flower drop", "leaf curling"],
          description: "White powdery fungal coating on young leaves, blossoms, and small fruits leading to severe fruit drop.",
          organic: "Spray neem oil (5 ml/L) + mild liquid soap, or potassium bicarbonate solution early in the morning.",
          chemical: "Wettable sulfur (2 g/L) or Hexaconazole at panicle emergence (follow label dosage).",
          prevention: "Prune dense inner branches for sunlight and airflow; avoid overhead watering during flowering."
        },
        {
          name: "Anthracnose",
          severity: "High",
          symptoms: ["black spots", "fruit rot", "leaf spots"],
          description: "Dark brown to black irregular lesions on leaves, stems, and ripening fruit skin, especially in humid weather.",
          organic: "Copper-free Trichoderma viride spray on foliage; hot-water bath (52°C for 5 min) post-harvest.",
          chemical: "Copper oxychloride (3 g/L) or Azoxystrobin as advised by local agri-officers.",
          prevention: "Collect and dispose fallen infected leaves; maintain clean orchard floor and wide spacing."
        },
        {
          name: "Mango Malformation",
          severity: "Medium",
          symptoms: ["deformed shoots", "flower drop", "stunted growth"],
          description: "Abnormal bunchy, compact panicles and deformed vegetative shoots that fail to produce normal fruit.",
          organic: "Prune affected twigs 15 cm below the malformed zone and destroy safely; boost tree immunity with vermicompost.",
          chemical: "Consult extension center for NAA (200 ppm) spray timing during October.",
          prevention: "Always plant disease-free grafted saplings from certified nurseries."
        }
      ],
      benefits: {
        nutritional: [
          "Rich in Vitamin A (beta-carotene), Vitamin C, folate, and potassium.",
          "Contains digestive enzymes (amylases) that help break down complex carbs.",
          "High in antioxidants like mangiferin supporting eye and immune health."
        ],
        medicinal: [
          "Tender mango leaves are traditionally studied for blood-sugar balance and soothing teas.",
          "Skin and pulp polyphenols support gut microbiome and heart health."
        ],
        environmental: [
          "Dense evergreen canopy lowers local temperature by 2–4°C and captures heavy carbon.",
          "Deep taproot stabilizes dry soils and prevents monsoon erosion."
        ],
        culinary: [
          "Raw mangoes: pickles, chutneys, aam panna, and tangy curries.",
          "Ripe mangoes: fresh eating, smoothies, pulp, dried leather, desserts."
        ]
      },
      growingGuide: [
        { stage: "Soil & Pit", tip: "Dig a 1m × 1m × 1m pit, fill with topsoil + 25 kg FYM/compost + 1 kg neem cake." },
        { stage: "Watering", tip: "Young trees need weekly watering. Mature trees need a dry rest 2 months before flowering to trigger heavy blooms." },
        { stage: "Pruning", tip: "Shape early to keep a strong open center. Lightly prune after harvest to invite fresh fruiting shoots." },
        { stage: "Fertilizing", tip: "Split organic compost + balanced NPK at post-harvest and fruit-set stages; avoid excess nitrogen during flowering." }
      ],
      newIdeas: [
        "High-Density Plantation (HDP): Grow dwarf grafted mangoes (like Amrapali) at 3m × 3m spacing to triple yield per acre.",
        "Multi-variety Grafting (Cocktail Tree): Graft 3–5 mango varieties onto a single mature trunk for continuous harvest across months.",
        "Intercropping: Grow turmeric, ginger, marigold, or pulses between young mango rows for extra income in years 1–3."
      ],
      businessIdeas: [
        "Cold-pressed mango pulp & freeze-dried mango slices for year-round export.",
        "Organic raw mango powder (amchur), sun-dried mango leather (mamidi thandra), and artisanal pickles.",
        "Agri-tourism orchard visits & pick-your-own seasonal mango boxes."
      ],
      curiosityFacts: [
        "The paisley fabric pattern (buta) used across the world is inspired by the shape of a mango!",
        "Mangoes are botanically related to cashews, pistachios, and poison ivy.",
        "Some ancient mango trees in India are over 300 years old and still bear fruit every summer.",
        "A single tree can produce over 1,000+ mangoes in a peak 'on' year."
      ]
    },
    {
      id: "banana",
      name: "Banana",
      localName: "అరటి (Arati)",
      scientificName: "Musa acuminata / Musa × paradisiaca",
      otherNames: ["Plantain", "Kela", "Herbaceous Tree", "Zero-Waste Plant"],
      family: "Musaceae",
      origin: "Southeast Asia & Papua New Guinea",
      category: "tropical",
      emoji: "🍌",
      theme: { from: "#fef9c3", to: "#fde047", accent: "#ca8a04", leaf: "#166534" },
      difficulty: "Easy",
      potFriendly: true,
      lifespan: "Perennial clump (each stem fruits once)",
      harvestTime: "9–12 months",
      height: "2–6 m (dwarf varieties 1.2–2 m)",
      climate: "Warm Humid Tropical (20–32°C)",
      sunlight: "Full Sun to Partial Shade",
      water: "High (consistent moist soil, good drainage)",
      soilPh: "6.0 – 7.0",
      profitScore: 9,
      nutritionScore: 8,
      waterScore: 9,
      summary:
        "Technically the world's largest flowering herb (not a woody tree!), the banana plant is a zero-waste powerhouse where the fruit, flower, inner stem, leaves, and fiber are all useful.",
      keywords: ["banana", "arati", "kela", "musa", "plantain", "cavendish", "yelakki"],
      quickTags: ["Zero-Waste", "Fast Harvest", "Pot-Friendly (Dwarf)", "High Potassium"],
      diseases: [
        {
          name: "Panama Wilt (Fusarium Wilt)",
          severity: "High",
          symptoms: ["yellow leaves", "wilting", "stem splitting"],
          description: "Soil-borne fungus causing older leaves to turn bright yellow and collapse like a skirt around the pseudostem.",
          organic: "Apply Trichoderma harzianum and Pseudomonas fluorescens around root zone; rotate crops every cycle.",
          chemical: "No complete chemical cure once inside; uproot, burn safely, and solarize soil before replanting resistant varieties.",
          prevention: "Use disease-free tissue-culture saplings and avoid waterlogging."
        },
        {
          name: "Sigatoka Leaf Spot",
          severity: "Medium",
          symptoms: ["yellow leaves", "black spots", "leaf spots"],
          description: "Narrow yellow streaks turn into dark brown/black oval spots, reducing leaf photosynthesis and bunch weight.",
          organic: "Remove heavily spotted leaves immediately; spray neem-based bio-fungicide and potassium silicate.",
          chemical: "Mineral oil spray or recommended fungicide rotation in humid monsoon peaks.",
          prevention: "Keep proper spacing (2m × 2m) and clean drainage channels."
        },
        {
          name: "Bunchy Top Virus",
          severity: "High",
          symptoms: ["stunted growth", "leaf curling", "deformed shoots"],
          description: "Spread by banana aphids; leaves become narrow, upright, brittle, and bunched at the top like a rosette.",
          organic: "Control aphid vectors with neem oil + yellow sticky traps; immediately remove infected clumps.",
          chemical: "Use targeted systemic aphid control only on surrounding healthy plants if advised locally.",
          prevention: "Never share suckers from infected farms; choose certified tissue-culture plants."
        }
      ],
      benefits: {
        nutritional: [
          "Instant natural energy with potassium, Vitamin B6, magnesium, and prebiotic fiber.",
          "Supports muscle recovery, nerve health, and healthy digestion."
        ],
        medicinal: [
          "Inner banana stem juice is traditionally used for digestive cleansing and cooling hydration.",
          "Banana peel rubbed gently is a classic home remedy for minor insect bite itch relief."
        ],
        environmental: [
          "Large leaves act as 100% biodegradable natural food plates replacing single-use plastic.",
          "Fast biomass growth makes excellent nutrient-rich mulch and compost."
        ],
        culinary: [
          "Ripe fruit, raw cooking plantains, crispy chips, nutrient-rich flower stir-fry, and stem curry."
        ]
      },
      growingGuide: [
        { stage: "Planting", tip: "Plant certified tissue-culture suckers in rich loamy soil mixed with generous compost." },
        { stage: "Watering", tip: "Keep soil evenly moist like a wrung-out sponge. Never let standing water drown the roots." },
        { stage: "Mulching", tip: "Cover root zone with dry banana leaves or straw to cut evaporation by up to 40%." },
        { stage: "Sucker Management", tip: "Keep only 1 strong follower sucker per mother plant to maximize bunch size." }
      ],
      newIdeas: [
        "Banana Fiber Eco-Products: Extract strong, silky fiber from spent pseudostems to weave textiles, ropes, currency paper, and biodegradable sanitary pads.",
        "Greywater Bio-Filter Circle: Plant a ring of banana plants around a mulch pit to naturally filter household soapy kitchen water into fruit.",
        "Dwarf Terrace Growing: Grow 'Dwarf Cavendish' in a 60–80L grow bag on sunny rooftops."
      ],
      businessIdeas: [
        "Eco-friendly stitched banana leaf plates & biodegradable takeaway packaging.",
        "Green banana flour (gluten-free baking trend), chips, and banana fig bars.",
        "Banana stem textile yarn & artisan craft mats from 'waste' stems."
      ],
      curiosityFacts: [
        "A banana trunk has zero wood—it's tightly wrapped leaf stalks called a pseudostem!",
        "Botanically, a banana is a berry, while a strawberry is NOT a berry.",
        "Bananas grow pointing upward toward the sun (a phenomenon called negative geotropism).",
        "Natural potassium-40 makes bananas very faintly radioactive—harmless, you'd need millions at once to matter."
      ]
    },
    {
      id: "guava",
      name: "Guava",
      localName: "జామ (Jama)",
      scientificName: "Psidium guajava",
      otherNames: ["Amrood", "Apple of the Tropics", "Perakka"],
      family: "Myrtaceae",
      origin: "Central & South America",
      category: "tropical",
      emoji: "🍐",
      theme: { from: "#ecfccb", to: "#bbf7d0", accent: "#16a34a", leaf: "#14532d" },
      difficulty: "Easy",
      potFriendly: true,
      lifespan: "30–40 years",
      harvestTime: "1.5–2.5 years (air-layered/grafted)",
      height: "3–8 m",
      climate: "Tropical to Subtropical (resilient to heat & light frost)",
      sunlight: "Full Sun (6+ hrs)",
      water: "Low to Moderate",
      soilPh: "5.5 – 7.5",
      profitScore: 8,
      nutritionScore: 10,
      waterScore: 4,
      summary:
        "One of the richest natural sources of Vitamin C on Earth (4× higher than oranges!), Guava is extraordinarily easy to grow, forgiving in containers, and prized for both its fruit and medicinal leaves.",
      keywords: ["guava", "jama", "amrood", "psidium", "taiwan pink", "allahabad safeda"],
      quickTags: ["Vitamin C King", "Beginner Friendly", "Pot-Friendly", "Two Crops/Year"],
      diseases: [
        {
          name: "Guava Wilt",
          severity: "High",
          symptoms: ["yellow leaves", "wilting", "fruit rot"],
          description: "Sudden yellowing, browning, and drying of leaves on one branch or the entire tree due to root fungi.",
          organic: "Soil drench with Trichoderma viride + neem cake around drip line; maintain pH near 6.5 with lime if acidic.",
          chemical: "Remove severely infected roots/trees promptly; treat soil before replanting.",
          prevention: "Ensure well-drained soil and avoid wounding roots during weeding."
        },
        {
          name: "Fruit Fly Infestation",
          severity: "Medium",
          symptoms: ["soft spots", "fruit rot", "holes in fruit"],
          description: "Small soft puncture marks on skin leading to internal larvae and premature fruit drop.",
          organic: "Bag young marble-sized fruits with paper/foam sleeves; hang methyl eugenol pheromone traps.",
          chemical: "Bait spray only if severe, using approved low-toxicity agri formulations.",
          prevention: "Collect and bury all fallen fruits deeply to break the fly lifecycle."
        },
        {
          name: "Anthracnose & Canker",
          severity: "Medium",
          symptoms: ["black spots", "leaf spots", "fruit rot"],
          description: "Sunken brown-black circular scab spots on fruit skin during wet monsoon months.",
          organic: "Neem oil + mild copper soap spray; prune canopy for airy light penetration.",
          chemical: "Copper oxychloride (2.5 g/L) before monsoon.",
          prevention: "Favor winter crop (Mrig/Ambe regulation) which has crispier skin and far fewer pests."
        }
      ],
      benefits: {
        nutritional: [
          "Packed with ~228 mg Vitamin C per 100g, plus lycopene (pink guava), fiber, and folate.",
          "Low glycemic index—great fruit option for balanced blood sugar."
        ],
        medicinal: [
          "Young guava leaf tea is widely studied for soothing digestion, oral health, and antioxidant power.",
          "Dietary fiber supports healthy cholesterol and gut motility."
        ],
        environmental: [
          "Hardy pioneer tree that tolerates marginal soils and attracts beneficial pollinators.",
          "Attractive peeling bark and glossy leaves provide cool shade in small yards."
        ],
        culinary: [
          "Fresh eating with chili-salt, jams, jellies (high natural pectin!), juices, and ice creams."
        ]
      },
      growingGuide: [
        { stage: "Container Setup", tip: "Use a 45–60 cm pot with drainage holes; mix 40% garden soil, 30% cocopeat, 30% compost." },
        { stage: "Bending Technique", tip: "Gently bend upright shoots horizontally to wake up dormant buds and double fruiting branches." },
        { stage: "Fruit Bagging", tip: "Wrap fruits at golf-ball size in white paper bags for blemish-free, shiny, chemical-free harvests." },
        { stage: "Pruning", tip: "Lightly tip-prune shoots after harvest to stimulate fresh flowers within 60 days." }
      ],
      newIdeas: [
        "Branch Bending Method: A zero-cost Taiwanese technique that forces guava branches to grow sideways, boosting yield dramatically.",
        "Pink Guava + Marigold Companion: Interplant marigolds around guava roots to naturally repel root-knot nematodes.",
        "Balcony Harvest Box: Taiwan Pink dwarf guava yields dozens of huge fruits even in a sunny apartment terrace."
      ],
      businessIdeas: [
        "Organic guava leaf herbal tea bags (booming wellness market).",
        "Cold-pressed pink guava nectar, natural fruit jelly, and dehydrated chili-guava candy.",
        "Zero-spray bagged export-grade Taiwan Pink guava boxes."
      ],
      curiosityFacts: [
        "One medium guava gives over 2× your daily Vitamin C requirement—more than 4 oranges!",
        "Guava wood is famously aromatic and used for gourmet barbecue smoking.",
        "Because guava skin is rich in natural pectin, it sets jams naturally without synthetic thickeners."
      ]
    },
    {
      id: "pomegranate",
      name: "Pomegranate",
      localName: "దానిమ్మ (Danimma)",
      scientificName: "Punica granatum",
      otherNames: ["Anaar", "Fruit of Paradise", "Seeded Apple"],
      family: "Lythraceae",
      origin: "Iran to Northern India",
      category: "arid",
      emoji: "🍎",
      theme: { from: "#ffe4e6", to: "#fecdd3", accent: "#be123c", leaf: "#15803d" },
      difficulty: "Easy–Moderate",
      potFriendly: true,
      lifespan: "50–100+ years",
      harvestTime: "2–3 years",
      height: "3–5 m shrub/small tree",
      climate: "Hot, Dry & Semi-Arid (15–38°C)",
      sunlight: "Full Sun (7+ hrs)",
      water: "Low (drought tolerant; avoid overwatering)",
      soilPh: "6.5 – 7.5",
      profitScore: 10,
      nutritionScore: 10,
      waterScore: 3,
      summary:
        "A jewel-like superfruit thriving in hot, dry regions where water is scarce. Celebrated for centuries for heart-protective antioxidants, low water footprint, and vibrant ornamental blossoms.",
      keywords: ["pomegranate", "danimma", "anaar", "punica", "bhagwa"],
      quickTags: ["Drought Hardy", "Superfruit", "Pot-Friendly", "Export Value"],
      diseases: [
        {
          name: "Bacterial Blight (Telya)",
          severity: "High",
          symptoms: ["black spots", "fruit cracking", "leaf spots"],
          description: "Oily water-soaked dark lesions on leaves and fruits causing premature fruit cracking and major yield loss.",
          organic: "Prune and burn infected twigs; strengthen immunity with humic acid, neem cake, and Bordeaux paste on cut ends.",
          chemical: "Copper-based bactericide sprays scheduled carefully under expert guidance.",
          prevention: "Strict tool sterilization between trees and choosing a dry fruiting season (Hasta/Mrig)."
        },
        {
          name: "Fruit Cracking",
          severity: "Medium",
          symptoms: ["fruit cracking", "fruit rot"],
          description: "Splits in the leathery rind exposing arils to secondary fungi and insects.",
          organic: "Maintain consistent drip irrigation—avoid sudden flooding after a dry spell; mulch thickly.",
          chemical: "Foliar Boron + Calcium micronutrient spray at early fruit stage.",
          prevention: "Harvest promptly once fruits turn glossy deep crimson and give a metallic tap sound."
        },
        {
          name: "Anar Butterfly (Fruit Borer)",
          severity: "Medium",
          symptoms: ["holes in fruit", "fruit rot"],
          description: "Larvae bore neat round holes into ripening fruits, inviting foul rot.",
          organic: "Bag developing fruits with butter paper or fine nylon mesh bags; spray neem oil (5 ml/L) every 10 days.",
          chemical: "Avoid broad sprays during pollination; consult agri-advisor for safe selective options.",
          prevention: "Remove dried flower calyx pests and wild host fruits near the orchard."
        }
      ],
      benefits: {
        nutritional: [
          "Bursting with punicalagins (3× stronger antioxidant activity than green tea).",
          "Good source of Vitamin C, Vitamin K, folate, and potassium."
        ],
        medicinal: [
          "Extensively studied for supporting healthy blood pressure, heart health, and memory.",
          "Dried pomegranate rind powder is rich in natural tannins used in herbal skincare and teas."
        ],
        environmental: [
          "Thrives on drip irrigation with tiny water usage—ideal for climate-resilient dryland farming.",
          "Red tubular flowers draw hummingbirds and bees to gardens."
        ],
        culinary: [
          "Fresh ruby arils in salads, raitas, juices, molasses, and dried tangy anardana spice."
        ]
      },
      growingGuide: [
        { stage: "Multi-Stem Training", tip: "Maintain 3–4 strong main trunks instead of one—if one is damaged, the others keep producing!" },
        { stage: "Water Discipline", tip: "Consistent light drip watering prevents fruit cracking much better than heavy weekly soaking." },
        { stage: "Soil Drainage", tip: "Mix sand/gravel into heavy clay soils so roots never sit in soggy puddles." },
        { stage: "Micronutrients", tip: "Add wood ash (potassium), bone meal/rock phosphate, and seaweed extract for bright red sweetness." }
      ],
      newIdeas: [
        "Solar Drip Arid Farming: Combine small solar drip kits with pomegranate to turn rocky dry plots into profitable superfruit farms.",
        "Zero-Waste Peel Upcycling: Dry leftover peels into antioxidant face masks, herbal teas, or natural fabric dye!",
        "Dwarf Nana Ornamental-Edible Patio Tree: Compact flowering bonsai-style variety for balconies."
      ],
      businessIdeas: [
        "Ready-to-eat chilled aril cups (huge convenience supermarket margin).",
        "Natural pomegranate peel dye for sustainable handloom textiles.",
        "Cold-pressed juice concentrates, balsamic molasses, and cosmetic seed oil."
      ],
      curiosityFacts: [
        "The Latin name 'granatum' literally means 'seeded', which also gave us the word 'grenade'!",
        "One pomegranate typically holds around 600–800 individual ruby-red arils.",
        "Pomegranate peel can dye cotton and silk rich golden-yellow and deep brown naturally without chemicals."
      ]
    },
    {
      id: "papaya",
      name: "Papaya",
      localName: "బొప్పాయి (Boppai)",
      scientificName: "Carica papaya",
      otherNames: ["Pawpaw", "Melon Tree", "Papita", "Fruit of the Angels"],
      family: "Caricaceae",
      origin: "Southern Mexico & Central America",
      category: "tropical",
      emoji: "🍈",
      theme: { from: "#ffedd5", to: "#fed7aa", accent: "#ea580c", leaf: "#15803d" },
      difficulty: "Easy",
      potFriendly: true,
      lifespan: "3–5 years (productive peak)",
      harvestTime: "7–9 months from transplanting",
      height: "2.5–6 m",
      climate: "Frost-free Tropical (22–34°C)",
      sunlight: "Full Sun (6–8 hrs)",
      water: "Moderate (strictly well-drained)",
      soilPh: "6.0 – 6.5",
      profitScore: 9,
      nutritionScore: 9,
      waterScore: 5,
      summary:
        "One of the fastest-fruiting plants you can ever grow! Papaya produces heavy clusters of golden fruit in under a year and contains papain—a remarkable enzyme used worldwide in food and skincare.",
      keywords: ["papaya", "boppai", "papita", "carica", "red lady", "taiwan 786"],
      quickTags: ["Ultra-Fast Harvest", "Digestive Enzyme", "High Yield", "Compact Trunk"],
      diseases: [
        {
          name: "Papaya Ring Spot Virus (PRSV)",
          severity: "High",
          symptoms: ["yellow leaves", "leaf curling", "stunted growth", "mosaic spots"],
          description: "Aphid-transmitted virus creating yellow mosaic patterns on leaves and ring-like marks on fruits.",
          organic: "Grow border barrier crops (maize/sorghum) to block aphids; spray neem oil + garlic extract regularly.",
          chemical: "No cure once infected—prompt removal protects neighboring plants.",
          prevention: "Cover young seedlings with insect-proof net during the first 3 months."
        },
        {
          name: "Collar / Stem Rot",
          severity: "High",
          symptoms: ["wilting", "stem splitting", "fruit rot"],
          description: "Water-soaked soft decay at the base of the trunk caused by poor drainage during rains.",
          organic: "Plant on raised mounds (30 cm high); apply Trichoderma + neem cake around base (never pile wet soil on stem).",
          chemical: "Drench with copper fungicide around the collar if caught very early.",
          prevention: "Keep irrigation ring 25–30 cm away from the soft green trunk."
        },
        {
          name: "Powdery Mildew",
          severity: "Low",
          symptoms: ["white powder", "leaf spots"],
          description: "Light white fungal dusting on older lower leaves in cool, dry evenings.",
          organic: "Baking soda (1 tsp/L) + neem oil spray, or milk-water foliar mist (1:9).",
          chemical: "Rarely required unless severe; wettable sulfur (2 g/L).",
          prevention: "Avoid overcrowding and remove aged yellowing bottom leaves."
        }
      ],
      benefits: {
        nutritional: [
          "Loaded with Vitamin C, Vitamin A, folate, and beta-cryptoxanthin.",
          "Contains papain enzyme, which breaks down protein and eases heavy digestion."
        ],
        medicinal: [
          "Papaya leaf extract is widely studied and traditionally referenced for supporting platelet recovery (always consult a doctor).",
          "Natural enzyme papain is used in gentle exfoliating skincare masks."
        ],
        environmental: [
          "Produces massive biomass and fruit within 9 months with a tiny footprint.",
          "No deep aggressive roots—safe to plant near garden pathways."
        ],
        culinary: [
          "Ripe sweet bowls, Thai green papaya salad, curries, smoothies, and natural meat tenderizer."
        ]
      },
      growingGuide: [
        { stage: "Mound Planting", tip: "Always plant on a slightly raised soil ridge so rainwater flows away from the hollow trunk." },
        { stage: "Self-Fruiting Choice", tip: "Choose hermaphrodite seeds like 'Red Lady 786' so nearly every tree bears fruit without needing separate male trees." },
        { stage: "Sunlight", tip: "Maximum direct sunlight produces sweeter orange flesh and stronger trunks." },
        { stage: "Staking", tip: "Use a gentle bamboo brace in windy areas when the trunk holds 25+ kg of fruit!" }
      ],
      newIdeas: [
        "Papain Latex Extraction: Tapping unripe green papayas collects milky papain enzyme used by pharmaceutical, cheese, and tenderizer industries.",
        "Net-House Virus Shield: Starting seedlings under 40-mesh net cages dramatically delays Ring Spot Virus and boosts lifetime yield.",
        "Vertical Home Kitchen Corner: Grow a single Red Lady papaya in a large 70L drum for fresh breakfast fruit 9 months later."
      ],
      businessIdeas: [
        "Freeze-dried papaya cubes, tutti-frutti (candied raw papaya cubes for bakeries), and enzyme skincare soaps.",
        "High-value raw papain powder extraction for food processing.",
        "Ready-cut fresh fruit salad packs for offices and gyms."
      ],
      curiosityFacts: [
        "Christopher Columbus famously called papaya the 'Fruit of the Angels'!",
        "Papaya trunks are actually soft and hollow inside—not solid wood.",
        "Crushed papaya seeds look like black peppercorns and have a surprisingly spicy, peppery flavor!"
      ]
    },
    {
      id: "orange",
      name: "Sweet Orange / Citrus",
      localName: "బత్తాయి / నారింజ (Batthai / Narinja)",
      scientificName: "Citrus × sinensis",
      otherNames: ["Mosambi", "Sweet Lime Cousin", "Sathukudi", "Naranj"],
      family: "Rutaceae",
      origin: "Subtropical Southeast Asia (Himalayan foothills)",
      category: "citrus",
      emoji: "🍊",
      theme: { from: "#ffedd5", to: "#fde68a", accent: "#ea580c", leaf: "#166534" },
      difficulty: "Moderate",
      potFriendly: true,
      lifespan: "50+ years",
      harvestTime: "3–4 years (budded/grafted)",
      height: "4–10 m (2 m dwarf patio)",
      climate: "Warm Subtropical with cool dry nights for color",
      sunlight: "Full Sun (6–8 hrs)",
      water: "Moderate (consistent, deep)",
      soilPh: "6.0 – 7.0",
      profitScore: 8,
      nutritionScore: 9,
      waterScore: 5,
      summary:
        "Fragrant white blossoms, glossy aromatic leaves, and refreshing vitamin-packed juice make Sweet Orange (Batthai/Citrus) a timeless orchard and terrace favorite with huge essential oil value.",
      keywords: ["orange", "citrus", "batthai", "mosambi", "narinja", "sweet lime", "lemon", "sathukudi"],
      quickTags: ["Aromatic Leaves", "Essential Oils", "Vitamin C", "Fragrant Blooms"],
      diseases: [
        {
          name: "Citrus Canker",
          severity: "High",
          symptoms: ["leaf spots", "corky spots", "fruit drop"],
          description: "Raised corky brown crater-like lesions surrounded by a bright yellow halo on leaves, twigs, and fruits.",
          organic: "Prune infected twigs during dry weather; spray neem oil + Bordeaux mixture (1%) before monsoon.",
          chemical: "Copper oxychloride (3 g/L) with approved bactericide protocol in commercial groves.",
          prevention: "Control citrus leaf miner insects whose leaf tunnels let bacteria enter."
        },
        {
          name: "Citrus Leaf Miner",
          severity: "Medium",
          symptoms: ["leaf curling", "silvery trails", "deformed shoots"],
          description: "Tiny larvae tunnel silvery zigzag tracks inside tender new leaves, causing them to curl and twist.",
          organic: "Spray neem oil (5 ml/L) every 7 days during new flush growth; encourage natural parasitic wasps.",
          chemical: "Avoid unnecessary broad pesticides that wipe out beneficial ladybugs.",
          prevention: "Avoid heavy late-summer nitrogen that pushes vulnerable soft flushes."
        },
        {
          name: "Gummosis (Phytophthora)",
          severity: "High",
          symptoms: ["oozing gum", "yellow leaves", "stem splitting"],
          description: "Sticky amber gum oozes from cracks in the lower trunk bark while upper leaves turn pale yellow.",
          organic: "Scrape dead bark gently and coat with Bordeaux paste; switch to ring irrigation keeping trunk dry.",
          chemical: "Phosphite/fosetyl-based trunk paints as recommended by agri-experts.",
          prevention: "Always plant budded trees with the graft union at least 20 cm above soil level."
        }
      ],
      benefits: {
        nutritional: [
          "Excellent Vitamin C, hesperidin flavonoid, potassium, and refreshing natural electrolytes.",
          "Supports immunity, skin collagen synthesis, and hydration."
        ],
        medicinal: [
          "Peel contains D-limonene aromatic oil widely used in aromatherapy for mood lift and natural cleaning.",
          "Whole citrus pith fiber helps balance cholesterol."
        ],
        environmental: [
          "Glossy dense leaves act as year-round fragrance diffusers and air filters.",
          "Flowers draw honeybees supporting orchard-wide pollination."
        ],
        culinary: [
          "Fresh juice, marmalades, zesty desserts, dried peel tea, candied orange peel."
        ]
      },
      growingGuide: [
        { stage: "Feed Heavy", tip: "Citrus are 'hungry' trees—feed compost + Epsom salt (magnesium) + trace zinc/iron every 3 months." },
        { stage: "Drainage", tip: "Never bury the graft joint! Elevated planting keeps trunk bark dry and gum-free." },
        { stage: "Watering", tip: "Deep watering twice a week beats daily shallow splashes. Ease back slightly right before harvest for sweeter juice." },
        { stage: "Harvest Tip", tip: "Citrus does not ripen further after picking—taste one fruit before harvesting the rest!" }
      ],
      newIdeas: [
        "Citrus Peel Bio-Enzyme Cleaner: Ferment orange/lemon peels + jaggery + water for 90 days to create a powerful zero-chemical floor and kitchen cleaner!",
        "Essential Oil Steam Distillation: Turn discarded juice-shop peels into high-value citrus essential oil.",
        "Miniature Terrace Hedge: Grafted dwarf citrus grows beautifully along sunny apartment railings."
      ],
      businessIdeas: [
        "Zero-waste cold-pressed orange juice + peel bio-enzyme cleaner dual product line.",
        "Artisanal dehydrated orange wheel garnishes for cafes & craft tea makers.",
        "Organic citrus peel essential oil and natural scented candles."
      ],
      curiosityFacts: [
        "An orange is actually a specialized type of berry called a 'hesperidium'.",
        "The color 'orange' in English was named after the fruit—before that, people called it 'yellow-red'!",
        "In warm tropical climates, ripe sweet oranges can stay green on the outside even when super sweet inside because cool nights trigger orange pigment."
      ]
    },
    {
      id: "custard-apple",
      name: "Custard Apple",
      localName: "సీతాఫలం (Sitaphal)",
      scientificName: "Annona squamosa",
      otherNames: ["Sugar Apple", "Sharifa", "Sweetsop", "Atis"],
      family: "Annonaceae",
      origin: "Tropical Americas & West Indies",
      category: "arid",
      emoji: "🍈",
      theme: { from: "#ecfdf5", to: "#d1fae5", accent: "#059669", leaf: "#065f46" },
      difficulty: "Easy",
      potFriendly: true,
      lifespan: "30–50 years",
      harvestTime: "2–3 years",
      height: "3–6 m",
      climate: "Hot Dry to Semi-Arid (thrives in rocky poor soil)",
      sunlight: "Full Sun",
      water: "Very Low (drought champion)",
      soilPh: "6.0 – 7.5",
      profitScore: 8,
      nutritionScore: 9,
      waterScore: 2,
      summary:
        "Creamy, custard-sweet, and miraculously tough! Sitaphal thrives on rocky hillsides with almost zero watering and naturally resists most grazing animals and major pests.",
      keywords: ["custard apple", "sitaphal", "sharifa", "sugar apple", "annona", "sweetsop", "balanagar"],
      quickTags: ["Ultra-Low Water", "Creamy Pulp", "Rocky Soil Hero", "Natural Pest Shield"],
      diseases: [
        {
          name: "Mealybug Infestation",
          severity: "Medium",
          symptoms: ["white powder", "sticky residue", "fruit rot"],
          description: "Cottony white insects cluster in crevices between fruit segments, excreting honeydew that turns into black sooty mold.",
          organic: "Blast gently with pressurized water; spray neem oil + soap emulsion; encourage Australian ladybugs (Cryptolaemus).",
          chemical: "Targeted oil-based sprays only in severe commercial clusters.",
          prevention: "Wrap sticky bands around trunks to stop ants that 'farm' and protect mealybugs."
        },
        {
          name: "Fruit Stone / Mummification (Black Fruit)",
          severity: "Medium",
          symptoms: ["black spots", "fruit rot", "stunted growth"],
          description: "Immature fruits turn hard, dark brown-black, and hang dried on the tree due to poor pollination or fungal attack.",
          organic: "Remove mummified fruits promptly; mist water lightly during peak dry flowering to boost humidity for pollination.",
          chemical: "Preventive organic copper-free spray during wet fruiting periods.",
          prevention: "Hand-pollinate or plant multiple trees to attract nitidulid beetles."
        }
      ],
      benefits: {
        nutritional: [
          "Rich in Vitamin B6, Vitamin C, magnesium, iron, and natural creamy carbohydrates.",
          "Supports mood balance, muscle function, and instant natural energy."
        ],
        medicinal: [
          "High antioxidant acetogenins and polyphenols studied in botanical research.",
          "Note: Keep crushed seeds out of eyes and do not swallow seeds—only enjoy the delicious white pulp!"
        ],
        environmental: [
          "Restores degraded rocky wastelands with minimal water input.",
          "Leaves are naturally bitter so goats and cattle avoid destroying young saplings."
        ],
        culinary: [
          "Fresh scooping, Sitaphal milkshake, rabdi, natural ice cream, and frozen pulp tubs."
        ]
      },
      growingGuide: [
        { stage: "Low-Water Secret", tip: "Once established, Sitaphal sheds leaves in peak summer to rest—don't mistake dormancy for death!" },
        { stage: "Hand Pollination", tip: "Collecting pollen in the morning and brushing open flowers triples fruit set and creates rounder symmetric fruits." },
        { stage: "Mulch", tip: "A simple ring of dry grass retains rainwater for months in arid regions." },
        { stage: "Harvest Cue", tip: "Pick when the grooves between fruit segments widen and turn creamy-yellow—it ripens softly indoors." }
      ],
      newIdeas: [
        "Seed-Free Pulp Processing: Use a simple stainless pulping machine to separate sweet pulp from black seeds for booming ice-cream brands!",
        "Wasteland Greening Project: Ideal flagship tree for community hills, schools, and highway belts where water trucks can't reach.",
        "Natural Leaf Insect Spray: Boiled diluted sitaphal leaf extract is traditionally explored as an organic garden deterrent."
      ],
      businessIdeas: [
        "Frozen vacuum-packed Sitaphal pulp (massive year-round demand in ice-cream & sweet shops).",
        "Sitaphal milk powder / milkshake premixes and artisanal kulfi popsicles.",
        "High-yielding grafted 'Balanagar' & 'NMK-1 Gold' nursery sapling business."
      ],
      curiosityFacts: [
        "Each individual creamy segment of a custard apple actually grows from its own separate tiny flower fused together!",
        "The tree naturally drops its leaves in dry heat to hibernate like a desert cactus.",
        "Even though it's super sweet, Sitaphal seeds naturally contain compounds that repel common leaf-eating bugs."
      ]
    },
    {
      id: "dragon-fruit",
      name: "Dragon Fruit",
      localName: "డ్రాగన్ ఫ్రూట్ / కమలం (Kamalam)",
      scientificName: "Selenicereus undatus (formerly Hylocereus)",
      otherNames: ["Pitaya", "Kamalam", "Queen of the Night", "Strawberry Pear"],
      family: "Cactaceae",
      origin: "Southern Mexico & Central America",
      category: "arid",
      emoji: "🐉",
      theme: { from: "#fce7f3", to: "#fbcfe8", accent: "#db2777", leaf: "#15803d" },
      difficulty: "Easy",
      potFriendly: true,
      lifespan: "20–30 years",
      harvestTime: "12–18 months from cuttings",
      height: "Climbs 1.5–2 m on trellis/pillar",
      climate: "Tropical & Semi-Arid (uses 70% less water than orchards)",
      sunlight: "Full Sun (slight shade net in 42°C+ heat)",
      water: "Very Low (cactus roots hate soggy soil)",
      soilPh: "6.0 – 7.0",
      profitScore: 10,
      nutritionScore: 9,
      waterScore: 2,
      summary:
        "A futuristic climbing cactus that blooms giant white flowers only at night! Dragon fruit uses a fraction of the water of normal fruit trees and delivers premium market returns in just 1 year.",
      keywords: ["dragon fruit", "kamalam", "pitaya", "hylocereus", "selenicereus", "cactus"],
      quickTags: ["Night Bloomer", "Modern Cash Crop", "Cactus Superfruit", "Terrace Ready"],
      diseases: [
        {
          name: "Stem Canker / Brown Spots",
          severity: "Medium",
          symptoms: ["black spots", "yellow leaves", "soft spots"],
          description: "Raised orange-yellow to dark brown spots along the fleshy green triangular stems, often from high humidity.",
          organic: "Scrape soft rot spots cleanly to healthy green tissue, dust with wood ash or cinnamon, and spray copper-free bio-fungicide.",
          chemical: "Copper oxychloride (2.5 g/L) during continuous rainy spells.",
          prevention: "Provide airy spacing and avoid overhead sprinkler wetting of stems."
        },
        {
          name: "Sunburn Yellowing",
          severity: "Low",
          symptoms: ["yellow leaves", "deformed shoots"],
          description: "Bleached yellow patches on sun-facing sides of stems during extreme 42°C+ summer heatwaves.",
          organic: "Install 30–35% green shade net during April–June peak sun or apply mild white kaolin clay spray.",
          chemical: "Not applicable (physiological stress).",
          prevention: "Gradually harden young cuttings before moving into blazing midday sun."
        }
      ],
      benefits: {
        nutritional: [
          "Rich in prebiotic oligosaccharides, Vitamin C, iron, magnesium, and betalain antioxidants (in pink/red flesh).",
          "Tiny edible black seeds provide healthy omega-3 and omega-6 fatty acids."
        ],
        medicinal: [
          "Low calories and high fiber support healthy digestion, hydration, and glowing skin."
        ],
        environmental: [
          "CAM photosynthesis absorbs CO2 mostly at night, losing dramatically less water than leafy trees!",
          "Thrives even in semi-arid rooftop concrete heat."
        ],
        culinary: [
          "Smoothie bowls, vivid pink natural food coloring, chilled summer salads, sorbets, and sparkling drinks."
        ]
      },
      growingGuide: [
        { stage: "Pillar Support", tip: "Train 4 cuttings up a strong concrete/PVC pillar topped with an old tire/ring so branches cascade down like an umbrella." },
        { stage: "Cactus Soil", tip: "Mix 50% sandy soil, 25% compost, 25% cocopeat/perlite—drainage is rule #1!" },
        { stage: "Night Magic", tip: "Most flowers open around 8 PM and close by sunrise. Use a soft brush to cross-pollinate red-flesh varieties for jumbo fruits!" },
        { stage: "Pruning", tip: "Trim drooping branches touching the ground and cut off weak cluttered side-shoots to channel energy into fruit." }
      ],
      newIdeas: [
        "Off-Season LED Lighting: Farmers in Vietnam & India use gentle warm LED bulbs at night to trigger extra winter flowering waves!",
        "Rooftop Tyre-Pillar Setup: Just one 2-ft terrace pot + PVC pipe + ring can produce 10–15 kg of fresh dragon fruit yearly.",
        "Natural Pink Dye: Red-flesh dragon fruit creates stunning chemical-free pink coloring for cakes, yogurts, and lip balms."
      ],
      businessIdeas: [
        "Premium farm-direct red-flesh dragon fruit boxes (higher profit than regular white-flesh).",
        "Freeze-dried bright magenta dragon fruit powder for global smoothie cafes.",
        "Selling healthy rooted stem cuttings to new hobby gardeners."
      ],
      curiosityFacts: [
        "Every dragon fruit flower blooms for ONLY ONE single night in its entire life— earning the name 'Queen of the Night'!",
        "Its fruit-bearing cactus stems open their microscopic breathing pores at night to save precious desert water.",
        "The Indian government officially nicknamed Dragon Fruit 'Kamalam' because its outer scales resemble a blooming lotus!"
      ]
    },
    {
      id: "apple",
      name: "Apple",
      localName: "యాపిల్ / సేబ్ (Apple / Seb)",
      scientificName: "Malus domestica",
      otherNames: ["Seb", "Orchard Apple", "Temperate Jewel"],
      family: "Rosaceae",
      origin: "Central Asia (Kazakhstan mountains)",
      category: "temperate",
      emoji: "🍏",
      theme: { from: "#fee2e2", to: "#dcfce7", accent: "#dc2626", leaf: "#15803d" },
      difficulty: "Moderate–Hard",
      potFriendly: false,
      lifespan: "50–100 years (dwarf 15–25 yrs)",
      harvestTime: "2–4 years (grafted dwarf)",
      height: "3–8 m",
      climate: "Cool Temperate (new low-chill varieties grow in warm hills!)",
      sunlight: "Full Sun (6–8 hrs)",
      water: "Moderate",
      soilPh: "6.0 – 7.0",
      profitScore: 9,
      nutritionScore: 9,
      waterScore: 5,
      summary:
        "A beloved global orchard icon. Exciting modern low-chill varieties (like HRMN-99 and Anna) now allow gardeners even in warmer subtropical zones to experience growing crisp home apples!",
      keywords: ["apple", "seb", "malus", "hrmn-99", "kashmiri", "himachal"],
      quickTags: ["Low-Chill Breakthrough", "Crisp Fiber", "Long Storage", "High Demand"],
      diseases: [
        {
          name: "Apple Scab",
          severity: "High",
          symptoms: ["black spots", "leaf spots", "fruit cracking"],
          description: "Velvety olive-green to dark brown fungal scabs on leaves and fruits causing premature leaf fall and deformed skin.",
          organic: "Collect and compost/remove fallen autumn leaves thoroughly; spray potassium bicarbonate or sulfur-lime schedules.",
          chemical: "Targeted protective fungicide before rainy spring periods.",
          prevention: "Prune to keep canopy wide open for morning breeze drying."
        },
        {
          name: "Powdery Mildew",
          severity: "Medium",
          symptoms: ["white powder", "leaf curling", "stunted growth"],
          description: "Silvery white fungal layer coats young spring shoot tips, curling leaves upward.",
          organic: "Neem oil emulsion + prune out infected whitish twig tips early.",
          chemical: "Wettable sulfur sprays in warm dry spring weather.",
          prevention: "Avoid excessive nitrogen fertilizer producing weak succulent shoots."
        },
        {
          name: "Fire Blight",
          severity: "High",
          symptoms: ["wilting", "black spots", "deformed shoots"],
          description: "Twigs suddenly blacken and bend into a shepherd's crook shape, looking scorched by fire.",
          organic: "Prune 20–30 cm below blackened bark using alcohol-sterilized shears after EVERY single cut!",
          chemical: "Preventive copper sprays during dormancy.",
          prevention: "Choose blight-resistant rootstocks and avoid heavy pruning during wet bloom season."
        }
      ],
      benefits: {
        nutritional: [
          "Packed with soluble pectin fiber, quercetin antioxidant, Vitamin C, and hydration.",
          "Low glycemic crunch that keeps you full longer."
        ],
        medicinal: [
          "Prebiotic pectin feeds beneficial gut bacteria and supports heart health."
        ],
        environmental: [
          "Spring apple blossoms provide critical early-season nectar for bees.",
          "Long-lived orchards sequester substantial carbon."
        ],
        culinary: [
          "Fresh snacking, apple cider vinegar, dried rings, pies, sauces, and natural jams."
        ]
      },
      growingGuide: [
        { stage: "Warm-Climate Hack", tip: "For plains or mild hills, choose ultra low-chill varieties like HRMN-99, Anna, or Dorsett Golden (needs minimal winter cold!)." },
        { stage: "Pollination Pair", tip: "Most apples produce 3× more fruit when two different varieties bloom nearby so bees can cross-pollinate." },
        { stage: "Dormancy Care", tip: "In winter, the tree sleeps bare—this is the best time for structural pruning." },
        { stage: "Mulching", tip: "Keep soil cool and moist with woodchips or dried leaves (leaving a gap around the trunk bark)." }
      ],
      newIdeas: [
        "Low-Chill Revolution: Thanks to farmer-developed varieties like HRMN-99, apples are now being grown experimentally in warm Indian states far outside the Himalayas!",
        "Espalier Wall Training: Train apple branches flat like a living fence against a sunny wall to save 80% of garden space.",
        "Family Multi-Graft Tree: One trunk hosting both red sweet and green tart branches."
      ],
      businessIdeas: [
        "Raw unfiltered apple cider vinegar ('with the mother')—huge wellness trend.",
        "Cinnamon-dusted dehydrated apple chips with zero added sugar.",
        "Scenic orchard stays & seasonal harvest festivals."
      ],
      curiosityFacts: [
        "Apples float in water because roughly 25% of an apple's volume is actually air!",
        "Apple seeds do NOT grow true to parent—planting a store apple seed gives a totally new unique variety!",
        "There are over 7,500 documented apple varieties worldwide; tasting one new type a day would take 20+ years."
      ]
    },
    {
      id: "grapes",
      name: "Grapes",
      localName: "ద్రాక్ష (Draksha)",
      scientificName: "Vitis vinifera",
      otherNames: ["Angoor", "Vine Fruit", "Draksha"],
      family: "Vitaceae",
      origin: "Near East & Mediterranean",
      category: "berry",
      emoji: "🍇",
      theme: { from: "#f3e8ff", to: "#e9d5ff", accent: "#7e22ce", leaf: "#15803d" },
      difficulty: "Moderate",
      potFriendly: true,
      lifespan: "50–100+ years",
      harvestTime: "1.5–2 years",
      height: "Climbing vine (trained 2–5 m on pergola)",
      climate: "Warm Dry Summers & Mild Winters",
      sunlight: "Full Sun (7+ hrs)",
      water: "Moderate (reduce during ripening for sweetness)",
      soilPh: "6.5 – 7.5",
      profitScore: 9,
      nutritionScore: 9,
      waterScore: 5,
      summary:
        "An ancient climbing vine that turns sunlit pergolas and terraces into living green ceilings dripping with jewel-like fruit clusters. Surprisingly resilient once its sturdy woody stem matures!",
      keywords: ["grapes", "draksha", "angoor", "vitis", "vine", "raisin", "black grapes", "green grapes"],
      quickTags: ["Living Shade Canopy", "High Profit", "Raisin Making", "Climbing Vine"],
      diseases: [
        {
          name: "Downy Mildew",
          severity: "High",
          symptoms: ["yellow leaves", "white powder", "fruit rot"],
          description: "Yellow oily spots appear on top of leaves while fluffy white fungal growth develops on the undersides in wet humid weather.",
          organic: "Improve pergola airflow; apply potassium bicarbonate or preventive copper-soap / Bordeaux mixture.",
          chemical: "Targeted systemic fungicides timed around monsoon humidity.",
          prevention: "Train vines high enough off wet soil and prune overlapping crowded leaves."
        },
        {
          name: "Powdery Mildew",
          severity: "Medium",
          symptoms: ["white powder", "leaf curling", "fruit cracking"],
          description: "Ashy-white coating on young shoots, leaves, and berries causing skin to split as berries swell.",
          organic: "Wettable sulfur dust/spray (avoid during 35°C+ midday sun) or diluted neem oil.",
          chemical: "Approved sulfur or triazole rotations in commercial vineyards.",
          prevention: "Allow morning sunlight to pierce right through the vine canopy."
        },
        {
          name: "Anthracnose (Bird's Eye Spot)",
          severity: "Medium",
          symptoms: ["black spots", "leaf spots", "fruit rot"],
          description: "Circular grayish sunken spots with dark reddish-brown borders resembling a tiny bird's eye on stems and berries.",
          organic: "Remove infected canes during winter pruning and spray Bordeaux paste on dormant wood.",
          chemical: "Protective fungicide during wet spring growth flush.",
          prevention: "Sanitize pruning tools and clear fallen debris."
        }
      ],
      benefits: {
        nutritional: [
          "Rich in resveratrol (dark/red grapes), Vitamin K, Vitamin C, copper, and hydrating electrolytes.",
          "Supports cardiovascular health and brain wellness."
        ],
        medicinal: [
          "Grape seed extract is valued globally as one of the richest antioxidant sources.",
          "Dried black raisins (kishmish) support natural iron and digestion."
        ],
        environmental: [
          "Creates natural cooling shade arbors over parking spaces, patios, and terraces—cutting indoor AC use!",
          "Deciduous leaves let warm winter sun in while blocking harsh summer heat."
        ],
        culinary: [
          "Fresh bunches, sun-dried raisins, natural grape juice, jams, balsamic vinegar, and fruit salads."
        ]
      },
      growingGuide: [
        { stage: "Trellis Strength", tip: "Install a sturdy wire pergola or bow-frame BEFORE planting—heavy mature vines live for decades!" },
        { stage: "Rule of Pruning", tip: "Grapes ONLY fruit on new shoots sprouting from 1-year-old canes. Bold seasonal pruning equals giant sweet bunches!" },
        { stage: "Sweetness Hack", tip: "Cut back watering gently during the final 2–3 weeks before harvest so sugars concentrate inside the berries." },
        { stage: "Sun + Air", tip: "Thin excess leaves directly blocking grape clusters so morning sun dries dew fast." }
      ],
      newIdeas: [
        "Cooling Home Pergola: Turn a hot concrete terrace roof into a cool grapevine tunnel that drops roof temperature while feeding your family.",
        "Solar Dryer Raisin Unit: Convert surplus market grapes into clean, dust-free golden or black raisins earning 3× the fresh price.",
        "Grape Leaf Upcycling: Tender chemical-free grape leaves are prized in Mediterranean cuisine (stuffed dolmas)."
      ],
      businessIdeas: [
        "Natural sulfite-free sun-dried black raisins (munakka) & green kishmish.",
        "Cold-pressed unpasteurized grape juice & grape seed oil skincare products.",
        "Weekend vineyard tours and grape-picking family experiences."
      ],
      curiosityFacts: [
        "Grapes actually ARE true berries—and the frosty white film on fresh grape skin is natural protective wax called 'bloom'!",
        "The world's oldest living grapevine in Slovenia is over 400 years old and still produces fruit every year.",
        "Freezing washed grapes turns them into healthy instant bite-sized sorbet snacks!"
      ]
    },
    {
      id: "jackfruit",
      name: "Jackfruit",
      localName: "పనస (Panasa)",
      scientificName: "Artocarpus heterophyllus",
      otherNames: ["Kathal", "Chakka", "Giant Tree Fruit", "Vegan Meat"],
      family: "Moraceae",
      origin: "Southwestern India (Western Ghats)",
      category: "tropical",
      emoji: "🍈",
      theme: { from: "#fef3c7", to: "#d9f99d", accent: "#65a30d", leaf: "#14532d" },
      difficulty: "Easy",
      potFriendly: false,
      lifespan: "80–100+ years",
      harvestTime: "3–5 years (grafted; 7–8 yrs seed)",
      height: "10–25 m",
      climate: "Humid Tropical (very low maintenance)",
      sunlight: "Full Sun",
      water: "Low to Moderate (deep roots)",
      soilPh: "6.0 – 7.5",
      profitScore: 9,
      nutritionScore: 9,
      waterScore: 4,
      summary:
        "The largest fruit growing on a tree in the world! Single jackfruits can weigh 30+ kg. Celebrated globally right now as a climate-hero food tree and the ultimate plant-based meat alternative.",
      keywords: ["jackfruit", "panasa", "kathal", "artocarpus", "chakka", "vegan meat"],
      quickTags: ["World's Largest Fruit", "Plant-Based Meat", "Carbon Giant", "Low Care"],
      diseases: [
        {
          name: "Rhizopus Fruit Rot",
          severity: "Medium",
          symptoms: ["fruit rot", "white powder", "soft spots"],
          description: "Fuzzy grayish-white mold develops on young developing fruits during humid rainy spells, turning them soft and black.",
          organic: "Thin crowded fruits so they don't touch; spray dilute copper-free bio-fungicide and remove rotten fruits promptly.",
          chemical: "Approved fungicide protectant during peak wet fruit set.",
          prevention: "Prune dead inner twigs for better sun and wind circulation around the trunk."
        },
        {
          name: "Shoot & Fruit Borer",
          severity: "Medium",
          symptoms: ["holes in fruit", "stunted growth", "oozing gum"],
          description: "Caterpillars bore into tender shoots and young fruits leaving sawdust-like frass.",
          organic: "Hand-remove early infested tips; wrap young valuable fruits in breathable cloth bags; apply neem oil spray.",
          chemical: "Rarely needed for mature backyard trees.",
          prevention: "Keep ground under the canopy clean of fallen decaying fruit."
        }
      ],
      benefits: {
        nutritional: [
          "Rich in dietary fiber, potassium, Vitamin B6, magnesium, and slow-release complex carbs.",
          "Boiled jackfruit seeds are packed with protein, iron, and resistant starch!"
        ],
        medicinal: [
          "Green unripe jackfruit flour is widely researched for lowering meal glycemic load.",
          "Supports healthy gut flora and sustained fullness."
        ],
        environmental: [
          "Produces massive tonnage of food per tree with zero synthetic chemicals needed.",
          "Huge canopy gives extraordinary shade, bird habitat, and prized golden hardwood."
        ],
        culinary: [
          "Unripe: savory biryani, pulled-jackfruit tacos, cutlets, curries. Ripe: fragrant golden bulbs, chips, payasam, ice cream!"
        ]
      },
      growingGuide: [
        { stage: "Space Wisely", tip: "Give this majestic giant at least 8–10 m space—keep away from shallow house walls or drains." },
        { stage: "Grafted Shortcut", tip: "Plant early-bearing grafted varieties (like 'Vietnam Super Early' or 'Sindhoor') to harvest in ~3 years at waist height!" },
        { stage: "Cauliflory Care", tip: "Because giant fruits hang straight from the main trunk, tie sling nets under extra-heavy 20 kg fruits." },
        { stage: "Zero-Stress Tree", tip: "Minimal pruning—just clear dead wood and add rich leaf-mulch once a year." }
      ],
      newIdeas: [
        "Green Jackfruit Flour Revolution: Dehydrate and mill raw jackfruit bulbs into neutral-tasting flour—a booming health additive mixed into rotis and dosas!",
        "Global Plant-Based Meat Export: Seasoned shredded young jackfruit replaces pulled pork/chicken in restaurants worldwide.",
        "Edible Roasted Seeds: Treat jackfruit seeds like gourmet chestnuts—boil, roast, or grind into pancake flour!"
      ],
      businessIdeas: [
        "Vacuum-packed ready-to-cook tender jackfruit shreds for vegan & international markets.",
        "Raw jackfruit glycemic-friendly flour pouches (surging diabetic-wellness demand).",
        "Crispy Kerala-style coconut-oil jackfruit chips & freeze-dried sweet bulbs."
      ],
      curiosityFacts: [
        "One giant jackfruit holds 100 to 500 sweet golden bulbs—enough to feed an entire neighborhood!",
        "Jackfruit is 'cauliflorous'—fruits burst straight out of the main wooden trunk instead of thin branch tips.",
        "Rubbing coconut oil on your knife and hands keeps the tree's super-sticky white latex from sticking!"
      ]
    },
    {
      id: "strawberry",
      name: "Strawberry",
      localName: "స్ట్రాబెర్రీ (Strawberry)",
      scientificName: "Fragaria × ananassa",
      otherNames: ["Garden Strawberry", "Red Berry", "Winter Jewel"],
      family: "Rosaceae",
      origin: "Europe (hybrid of North & South American species)",
      category: "berry",
      emoji: "🍓",
      theme: { from: "#ffe4e6", to: "#fecaca", accent: "#e11d48", leaf: "#15803d" },
      difficulty: "Easy–Moderate",
      potFriendly: true,
      lifespan: "2–3 years (renews via runners)",
      harvestTime: "60–90 days from runners!",
      height: "20–30 cm low rosette",
      climate: "Cool Mild (15–26°C — ideal winter balcony crop)",
      sunlight: "Full Sun (5–6 hrs morning sun)",
      water: "Moderate (keep soil moist, leaves dry)",
      soilPh: "5.5 – 6.5",
      profitScore: 10,
      nutritionScore: 10,
      waterScore: 5,
      summary:
        "Fastest, cutest, and most rewarding container fruit plant! Strawberries fit in hanging baskets, vertical PVC towers, or sunny windowsills and reward you with bright crimson berries in just 2–3 months.",
      keywords: ["strawberry", "fragaria", "berry", "hydroponic", "vertical farm"],
      quickTags: ["90-Day Harvest", "Hanging Basket Star", "Vertical Hydroponics", "Self-Multiplying"],
      diseases: [
        {
          name: "Gray Mold (Botrytis)",
          severity: "High",
          symptoms: ["fruit rot", "white powder", "soft spots"],
          description: "Fuzzy gray-brown rot hits ripe berries lying directly on wet soil or packed inside humid leaves.",
          organic: "Lay clean dry straw or plastic mulch so berries NEVER touch soil; water only the roots in morning.",
          chemical: "Avoid sprays on ripe edible berries; prioritize airflow and sanitation.",
          prevention: "Harvest berries promptly every morning and pluck away any moldy fruit immediately."
        },
        {
          name: "Spider Mites",
          severity: "Medium",
          symptoms: ["yellow leaves", "fine webbing", "stunted growth"],
          description: "Tiny speck-like pests spin delicate webbing under leaves in hot dry weather, sucking out green chlorophyll.",
          organic: "Wash leaf undersides with gentle plain water spray; apply diluted neem oil every 5 days.",
          chemical: "Rarely needed on small home setups.",
          prevention: "Maintain moderate humidity around potted plants in dry indoor balconies."
        },
        {
          name: "Leaf Spot",
          severity: "Low",
          symptoms: ["leaf spots", "black spots"],
          description: "Small purple-red circles with gray centers dot older leaves.",
          organic: "Snip off spotted lower leaves to keep airflow brisk; avoid splashing soil upward when watering.",
          chemical: "Not usually needed unless severely widespread.",
          prevention: "Drip-water directly at the soil surface."
        }
      ],
      benefits: {
        nutritional: [
          "More Vitamin C per serving than oranges, plus manganese, folate, and anthocyanin antioxidants.",
          "Very low calories and naturally sweet—great everyday snack."
        ],
        medicinal: [
          "Rich ellagic acid and flavonoids studied for heart, skin collagen, and cognitive support."
        ],
        environmental: [
          "Ultra-compact vertical towers grow 40+ plants in just 1 square meter of balcony space!",
          "Tiny white blooms feed urban hoverflies and bees."
        ],
        culinary: [
          "Fresh snacking, smoothies, jams, chocolate dips, yogurts, milkshakes, and desserts."
        ]
      },
      growingGuide: [
        { stage: "Crown Rule", tip: "Plant so the central green 'crown' sits RIGHT at soil level—too deep rots it, too high dries roots out!" },
        { stage: "Pot Mix", tip: "Use light airy mix: 40% cocopeat, 30% vermicompost, 20% garden soil, 10% perlite/sand." },
        { stage: "Pinch First Flowers", tip: "For young transplants, pluck the first tiny flower wave so the plant grows stronger roots and triples later yield." },
        { stage: "Free Baby Plants", tip: "Guide long trailing 'runner' shoots into neighboring small cups—you get dozens of free new plants every season!" }
      ],
      newIdeas: [
        "Vertical PVC Hydroponic Tower: Drill angled pockets in a 5-foot pipe to grow 25–30 strawberries vertically on a tiny apartment balcony!",
        "Winter Relay Hack: Even in warm tropical cities, start runners in October–November for a sweet cool-season harvest through February.",
        "U-Pick Micro Farm: Small 10-cent polyhouse strawberry plots attract paying families for weekend photo + picking trips."
      ],
      businessIdeas: [
        "Agritourism 'Pick Your Own Strawberry' weekend experiences.",
        "Artisanal small-batch strawberry jam, freeze-dried crunch berries, and chocolate-dipped gift boxes.",
        "Selling potted fruiting strawberry runners to urban balcony gardeners."
      ],
      curiosityFacts: [
        "A strawberry isn't botanically a berry—and those ~200 tiny yellow specks on the outside are actually individual tiny fruits called 'achenes'!",
        "Strawberries are the ONLY fruit that wear their seeds on the outside.",
        "They belong to the exact same botanical family (Rosaceae) as roses, apples, and almonds!"
      ]
    },
    {
      id: "coconut",
      name: "Coconut",
      localName: "కొబ్బరి (Kobbari)",
      scientificName: "Cocos nucifera",
      otherNames: ["Tree of Life", "Kalpavriksha", "Nariyal", "Thenga"],
      family: "Arecaceae",
      origin: "Indo-Pacific Coastal Tropics",
      category: "tropical",
      emoji: "🥥",
      theme: { from: "#ecfeff", to: "#d9f99d", accent: "#0d9488", leaf: "#166534" },
      difficulty: "Easy",
      potFriendly: false,
      lifespan: "60–90 years",
      harvestTime: "3–4 yrs (dwarf) / 6–8 yrs (tall)",
      height: "8–30 m (dwarf 4–8 m)",
      climate: "Warm Coastal & Humid Tropical",
      sunlight: "Full Sun",
      water: "Moderate to High (tolerates mildly salty soil)",
      soilPh: "5.5 – 8.0",
      profitScore: 9,
      nutritionScore: 9,
      waterScore: 6,
      summary:
        "Revered as 'Kalpavriksha' (the Tree of Life) because literally EVERY part—water, flesh, shell, husk, fronds, trunk, and nectar—creates food, shelter, eco-products, and income year-round.",
      keywords: ["coconut", "kobbari", "nariyal", "cocos", "kalpavriksha", "palm", "tender coconut"],
      quickTags: ["Tree of Life", "Zero Waste", "Year-Round Harvest", "Coastal Champion"],
      diseases: [
        {
          name: "Rhinoceros Beetle",
          severity: "Medium",
          symptoms: ["deformed shoots", "holes in fruit", "V-shaped leaf cuts"],
          description: "Large horned beetles bore into the tender growing crown causing dramatic symmetrical V-shaped notches on opening fronds.",
          organic: "Hook beetles out carefully; fill leaf axils with sand + neem cake mix; place pheromone traps.",
          chemical: "Only in severe commercial outbreaks under agri-extension guidance.",
          prevention: "Keep manure pits covered and away from coconut trunks where larvae breed."
        },
        {
          name: "Bud Rot (Phytophthora)",
          severity: "High",
          symptoms: ["wilting", "yellow leaves", "stunted growth"],
          description: "Central spear leaf turns pale yellow, droops, and easily pulls out with a foul odor during heavy monsoons.",
          organic: "Clean rotting crown tissue carefully and treat with Bordeaux paste; tie a protective cover against direct rainwater.",
          chemical: "Preventive copper fungicide placement in the leaf axils before monsoons.",
          prevention: "Ensure brisk orchard drainage and wide spacing."
        },
        {
          name: "Eriophyid Mite",
          severity: "Medium",
          symptoms: ["corky spots", "fruit cracking", "stunted growth"],
          description: "Microscopic mites feed beneath the calyx causing triangular brownish scars and hardened cracked husks.",
          organic: "Apply root-zone neem cake + potassium-rich organic compost; neem-garlic emulsion spray on young buttons.",
          chemical: "Eco-friendly wettable sulfur or azadirachtin treatments.",
          prevention: "Balanced nutrition (especially boron & potassium) strengthens nut defense."
        }
      ],
      benefits: {
        nutritional: [
          "Tender coconut water is sterile, naturally balanced electrolyte hydration packed with potassium and magnesium.",
          "Mature flesh provides lauric acid, fiber, manganese, and clean cooking fats."
        ],
        medicinal: [
          "Virgin coconut oil supports skin barrier repair, hair conditioning, and traditional oral pulling routines."
        ],
        environmental: [
          "Husk turns into cocopeat—a sustainable peat-moss replacement for modern urban gardening!",
          "Strong flexible trunks anchor sandy coastlines against storm surges."
        ],
        culinary: [
          "Tender water, creamy coconut milk, chutneys, virgin oil, coconut sugar, flour, and grated desserts."
        ]
      },
      growingGuide: [
        { stage: "Dwarf vs Tall", tip: "For home gardens, choose Dwarf or Hybrid (D×T) palms—they yield 100+ tender nuts a year within easy ladder reach!" },
        { stage: "Ring Trench", tip: "Bury fallen coconut husks upside-down in a circular trench around the tree—each husk acts like a rainwater sponge!" },
        { stage: "Salt Myth", tip: "Coconuts don't need sea salt, though tiny amounts of sea breeze don't harm them—balanced potassium + compost is key." },
        { stage: "Harvest Cycle", tip: "Produces a fresh bunch almost every single month for decades!" }
      ],
      newIdeas: [
        "Coir & Cocopeat Circular Economy: Convert waste husks into compressed hydroponic grow blocks, biodegradable nursery pots, and erosion-control mats.",
        "Coconut Shell Activated Charcoal: Pyrolyze empty shells into premium water-filter carbon and eco-friendly tableware bowls!",
        "Multi-Layer Food Forest: Intercrop cocoa, black pepper vines (climbing up the trunk!), banana, and pineapple under coconut shade to multiply farm income 3×."
      ],
      businessIdeas: [
        "Cold-pressed Virgin Coconut Oil & natural skincare lip balms/lotions.",
        "Eco-friendly coconut shell bowls, spoons, candles, and biochar water filters.",
        "Low-GI organic coconut blossom sugar (Neera / Sap) & bottled tender water."
      ],
      curiosityFacts: [
        "Coconuts float across thousands of kilometers of ocean salt water and sprout happily on distant tropical islands!",
        "Tender coconut water is naturally so pure and mineral-balanced that it was historically used as emergency IV hydration during WWII.",
        "It's not actually a nut—it's a giant fibrous seed called a 'drupe'."
      ]
    },
    {
      id: "watermelon",
      name: "Watermelon",
      localName: "పుచ్చకాయ (Puchakaya)",
      scientificName: "Citrullus lanatus",
      otherNames: ["Tarbuj", "Summer Melon", "Water Fruit"],
      family: "Cucurbitaceae",
      origin: "Southern Africa",
      category: "arid",
      emoji: "🍉",
      theme: { from: "#dcfce7", to: "#fecdd3", accent: "#e11d48", leaf: "#15803d" },
      difficulty: "Easy",
      potFriendly: true,
      lifespan: "Seasonal annual (3–4 months)",
      harvestTime: "75–90 days",
      height: "Spreading vine (2–3 m) or vertical trellis",
      climate: "Hot Sunny & Dry (24–35°C)",
      sunlight: "Full Sun (8+ hrs)",
      water: "Moderate (reduce 10 days before harvest for sweetness)",
      soilPh: "6.0 – 6.8",
      profitScore: 8,
      nutritionScore: 8,
      waterScore: 5,
      summary:
        "Composed of 92% pure hydrating water, Watermelon is a rapid 90-day summer cash crop that thrives on sandy riverbeds, home terraces (in grow bags), and warm dry farmlands.",
      keywords: ["watermelon", "puchakaya", "tarbuj", "citrullus", "melon", "sugar baby"],
      quickTags: ["92% Water", "90-Day Crop", "High Lycopene", "Summer Profit"],
      diseases: [
        {
          name: "Powdery Mildew",
          severity: "Medium",
          symptoms: ["white powder", "yellow leaves", "leaf curling"],
          description: "White dusty fungal patches spread across older vine leaves reducing fruit sugar sweetness.",
          organic: "Spray diluted milk-water (1:9) or potassium bicarbonate + neem oil early morning.",
          chemical: "Wettable sulfur (2 g/L) at evening only if severe.",
          prevention: "Water directly at soil base—keep vine foliage dry."
        },
        {
          name: "Fusarium Wilt",
          severity: "High",
          symptoms: ["wilting", "yellow leaves", "stunted growth"],
          description: "One runner suddenly wilts at midday and eventually fails to recover overnight due to soil-borne fungus.",
          organic: "Drench soil with Trichoderma viride + neem cake; rotate non-cucurbit crops for 3 years.",
          chemical: "No cure once wilted—remove promptly and plant wilt-resistant hybrids.",
          prevention: "Ensure loose well-drained sandy loam and avoid continuous mono-cropping."
        },
        {
          name: "Fruit Fly & Blossom End Rot",
          severity: "Medium",
          symptoms: ["holes in fruit", "fruit rot", "soft spots"],
          description: "Dark sunken end rot from uneven watering/calcium or soft punctures from melon fruit flies.",
          organic: "Rest fruits on dry straw/cardboard off damp soil; add crushed eggshell/gypsum for calcium and hang pheromone traps.",
          chemical: "Low-impact bait traps only when pest pressure spikes.",
          prevention: "Consistent drip moisture during fruit swelling."
        }
      ],
      benefits: {
        nutritional: [
          "More bioavailable lycopene antioxidant than raw tomatoes, plus Vitamin C and Vitamin A.",
          "Contains L-citrulline amino acid studied for post-workout muscle recovery."
        ],
        medicinal: [
          "Ultra-hydrating electrolytes make it ideal for cooling summer heat fatigue."
        ],
        environmental: [
          "Ground-hugging vines act as living mulch reducing soil moisture loss in summer."
        ],
        culinary: [
          "Fresh chilled slices, mint-lime coolers, pickled white rind curry, roasted edible seeds!"
        ]
      },
      growingGuide: [
        { stage: "Warm Start", tip: "Sow seeds straight into warm soil—melons hate root disturbance during transplanting." },
        { stage: "Vine Hammock", tip: "Growing vertically on a balcony? Support swelling fruits inside an old T-shirt/mesh sling tied to the trellis." },
        { stage: "Sweetness Trick", tip: "Dial back watering sharply 10 days before harvest so sugars concentrate vividly inside." },
        { stage: "Ripe Test", tip: "Check the pale yellow 'ground spot', a dried curly tendril next to the stem, and a deep hollow drum thump!" }
      ],
      newIdeas: [
        "Seedless Mini-Melons: Compact 2 kg personal-sized melons fit modern apartment fridges and sell at premium urban prices.",
        "Square / Heart Molded Melons: Place growing fruit inside a clear vented polycarbonate frame for luxury gifting markets!",
        "Roasted Watermelon Seed Protein Snacks: Don't waste seeds—they are packed with plant protein and magnesium."
      ],
      businessIdeas: [
        "Summer fresh-cut chilled juice stalls & bottled cold-pressed watermelon-mint coolers.",
        "Export-grade seedless mini-melon subscription boxes.",
        "Dehydrated watermelon jerky & salted roasted snack seeds."
      ],
      curiosityFacts: [
        "Watermelon is 92% water AND botanically counts as both a fruit and a gourd vegetable!",
        "Farmers in Japan grow famous cube-shaped watermelons purely so they stack neatly in small refrigerators.",
        "The white rind you normally throw away is completely edible and makes crunchy pickles and curries."
      ]
    },
    {
      id: "sapota",
      name: "Sapota (Chikoo)",
      localName: "సపోటా (Sapota)",
      scientificName: "Manilkara zapota",
      otherNames: ["Chikoo", "Sapodilla", "Naseberry", "Brown Sugar Fruit"],
      family: "Sapotaceae",
      origin: "Southern Mexico & Central America",
      category: "tropical",
      emoji: "🥔",
      theme: { from: "#fef3c7", to: "#e7e5e4", accent: "#92400e", leaf: "#14532d" },
      difficulty: "Easy",
      potFriendly: true,
      lifespan: "60–100 years",
      harvestTime: "3–4 years (grafted)",
      height: "5–15 m (compact 3 m pruned)",
      climate: "Warm Coastal & Tropical (very wind-hardy)",
      sunlight: "Full Sun",
      water: "Low to Moderate",
      soilPh: "6.0 – 8.0",
      profitScore: 8,
      nutritionScore: 8,
      waterScore: 4,
      summary:
        "Tasting uncannily like warm brown-sugar caramel, Sapota is one of the toughest, lowest-pest evergreen fruit trees on Earth—surviving strong coastal winds, salty breeze, and mild droughts effortlessly.",
      keywords: ["sapota", "chikoo", "sapodilla", "manilkara", "kalipatti"],
      quickTags: ["Caramel Flavor", "Cyclone Hardy", "Nearly Pest-Free", "Year-Round Yield"],
      diseases: [
        {
          name: "Chikoo Moth (Leaf Webbing)",
          severity: "Medium",
          symptoms: ["leaf curling", "fine webbing", "flower drop"],
          description: "Tiny caterpillars weave delicate webs between tender leaves and buds, hollowing young flowers.",
          organic: "Prune webbed clusters early; spray neem seed kernel extract (5%) during flowering flushes.",
          chemical: "Approved selective sprays only if bud drop exceeds 25%.",
          prevention: "Regular canopy aeration reduces sheltered hiding pockets."
        },
        {
          name: "Sooty Mold",
          severity: "Low",
          symptoms: ["black spots", "sticky residue", "leaf spots"],
          description: "Black flaky coating covers leaves after aphids or scale insects leave sticky honeydew.",
          organic: "Wash gently with mild soap-water + neem oil to control sap-sucking insects first.",
          chemical: "Rarely required once ant/scale insects are cleared.",
          prevention: "Block ants climbing the trunk with sticky barriers."
        }
      ],
      benefits: {
        nutritional: [
          "Natural quick energy from fructose & sucrose, packed with dietary fiber, iron, copper, and Vitamin C.",
          "Gentle soothing pulp great for growing kids and active athletes."
        ],
        medicinal: [
          "Traditionally appreciated for soothing digestion due to natural tannins and soft fiber."
        ],
        environmental: [
          "Deep anchored roots resist heavy cyclones better than almost any other fruit tree."
        ],
        culinary: [
          "Chikoo milkshakes, halwas, smoothies, natural caramel ice cream, and dried slices."
        ]
      },
      growingGuide: [
        { stage: "Grafted Choice", tip: "Pick 'Kalipatti' or 'Cricket Ball' grafted on Khirni rootstock for rapid fruiting and sweet soft texture." },
        { stage: "Two Main Peaks", tip: "Sapota bears almost year-round with two bumper peaks (Oct–Dec and Feb–Apr)." },
        { stage: "Light Pruning", tip: "Simply remove crossed inner branches and low twigs touching the ground." },
        { stage: "Ripening Tip", tip: "Scratch skin lightly—if it's bright brown/tan underneath (not green), it's ready to pick and ripen in 3–5 days." }
      ],
      newIdeas: [
        "Natural Chewing Gum History: Sapota tree sap ('chicle') was the ORIGINAL natural base used to invent modern chewing gum!",
        "Windbreak Orchard Shield: Plant a row of sapota along the windy border of a farm to shelter delicate bananas and papayas.",
        "Dehydrated Caramel Chips: Thinly sliced dried sapota tastes like natural organic toffee candy with zero added sugar."
      ],
      businessIdeas: [
        "Frozen chikoo milkshake pulp packs for cafes and sweet shops.",
        "Sugar-free sun-dried chikoo strips & natural chikoo powder for baking.",
        "Low-maintenance evergreen farm plots yielding steady year-round cashflow."
      ],
      curiosityFacts: [
        "The word 'Chicle' from Mexico's sapota trees gave birth to the chewing gum brand 'Chiclets'!",
        "Sapota pulp naturally tastes like brown sugar, pear, and warm cinnamon caramel mixed together.",
        "A mature healthy sapota tree can produce 1,500 to 2,500 fruits EVERY single year!"
      ]
    },
    {
      id: "pineapple",
      name: "Pineapple",
      localName: "అనాసపండు (Anasapandu)",
      scientificName: "Ananas comosus",
      otherNames: ["Ananas", "Royal Fruit", "Crown Fruit"],
      family: "Bromeliaceae",
      origin: "South America (Paraguay & Brazil)",
      category: "tropical",
      emoji: "🍍",
      theme: { from: "#fef9c3", to: "#fde68a", accent: "#d97706", leaf: "#15803d" },
      difficulty: "Easy",
      potFriendly: true,
      lifespan: "Perennial clump (3–4 yrs)",
      harvestTime: "14–18 months from crown",
      height: "0.8–1.2 m spiky rosette",
      climate: "Warm Humid Tropical (18–32°C)",
      sunlight: "Full Sun to Dappled Shade",
      water: "Low (stores rainwater in leaf cups!)",
      soilPh: "4.5 – 5.8 (loves slightly acidic soil)",
      profitScore: 9,
      nutritionScore: 9,
      waterScore: 3,
      summary:
        "You can literally regrow a full pineapple plant from the leafy green top of a store-bought fruit! Compact, drought-tough, and packed with bromelain enzyme and eco-friendly leaf fiber.",
      keywords: ["pineapple", "anasapandu", "ananas", "bromeliad", "crown"],
      quickTags: ["Regrow From Crown", "Ultra-Low Water", "Vegan Leather Leaf", "Shade Tolerant"],
      diseases: [
        {
          name: "Heart / Crown Rot",
          severity: "High",
          symptoms: ["yellow leaves", "wilting", "fruit rot"],
          description: "Central leaf whorl turns yellow-brown, softens, and pulls out cleanly with foul rot from soggy soil.",
          organic: "Ensure gritty acidic draining soil; tilt watering away from stagnant mud; dust crown base with wood ash/Trichoderma.",
          chemical: "Approved phosphite dip prior to planting in commercial wet plots.",
          prevention: "Never plant pineapples in low waterlogged clay puddles."
        },
        {
          name: "Mealybug Wilt",
          severity: "Medium",
          symptoms: ["yellow leaves", "white powder", "stunted growth"],
          description: "Leaves turn reddish-yellow and droop inward from root/base mealybugs tended by ants.",
          organic: "Release ladybugs; treat base with dilute neem oil + soap spray and block ant colonies.",
          chemical: "Use targeted safe treatments only in wide farm outbreaks.",
          prevention: "Always use clean healthy suckers or sun-dried crowns for 3 days before planting."
        }
      ],
      benefits: {
        nutritional: [
          "Loaded with Vitamin C, manganese, and bromelain—a rare natural protein-digesting enzyme.",
          "Refreshing tropical sweetness with high hydration and gut-soothing fiber."
        ],
        medicinal: [
          "Bromelain is widely researched for soothing inflammation, post-injury swelling, and digestion."
        ],
        environmental: [
          "Discarded pineapple leaves weave into 'Piñatex'—famous sustainable cruelty-free vegan leather!",
          "Thrives naturally beneath tall coconut and rubber tree shade."
        ],
        culinary: [
          "Fresh rings, grilled BBQ pineapple, tangy rasam/curries, juices, jams, and tepache fermented drink."
        ]
      },
      growingGuide: [
        { stage: "Free Crown Hack", tip: "Twist off a fresh green store crown, strip 4 bottom leaves, air-dry 2–3 days, then plant straight into moist cocopeat-soil." },
        { stage: "Acidic Mix", tip: "Mix coffee grounds, pine bark, or extra compost so soil stays slightly acidic (pH 5.0–5.8)." },
        { stage: "Apple Trick", tip: "Mature plant refusing to bloom? Place a ripe apple slice beside the center leaves inside a clear bag for 4 days—natural ethylene gas triggers flowering!" },
        { stage: "Pick Fully Ripe", tip: "Pineapples DO NOT sweeten after harvest—pick when golden color climbs up the bottom 2/3 and smells wonderfully sweet!" }
      ],
      newIdeas: [
        "Piñatex Vegan Leather: Transform leftover spiny farm leaves into eco-friendly bags, shoes, and car upholstery!",
        "Coconut Understory Cash Crop: Fill shady empty lanes between coconut palms with pineapples for double income on the same land.",
        "Tepache Probiotic Drink: Ferment clean pineapple peels with jaggery & cinnamon for 48 hours to brew a fizzy healthy summer beverage!"
      ],
      businessIdeas: [
        "Natural freeze-dried pineapple rings & dehydrated snack cubes.",
        "Sustainable pineapple-leaf fiber craft mats & vegan fashion textiles.",
        "Bromelain enzyme extraction for health supplements & food tenderizers."
      ],
      curiosityFacts: [
        "A single pineapple is NOT one fruit—it's 100 to 200 tiny individual berries fused together into one golden cone!",
        "That gentle tingly feeling on your tongue? That's bromelain enzyme playfully breaking down tiny proteins on your tongue!",
        "In 17th-century Europe, pineapples were SO rare that wealthy people literally rented them just to show off at parties."
      ]
    },
    {
      id: "lemon",
      name: "Lemon / Acid Lime",
      localName: "నిమ్మ (Nimma)",
      scientificName: "Citrus limon / Citrus aurantiifolia",
      otherNames: ["Nimbu", "Kagzi Lime", "Yellow Lemon", "Zesty Jewel"],
      family: "Rutaceae",
      origin: "Northeast India & Northern Myanmar",
      category: "citrus",
      emoji: "🍋",
      theme: { from: "#fef9c3", to: "#ecfccb", accent: "#ca8a04", leaf: "#166534" },
      difficulty: "Easy",
      potFriendly: true,
      lifespan: "30–50 years",
      harvestTime: "1.5–2 years (grafted/layered)",
      height: "2–4 m compact shrub/tree",
      climate: "Warm Tropical to Subtropical",
      sunlight: "Full Sun (6+ hrs)",
      water: "Low to Moderate",
      soilPh: "5.5 – 7.0",
      profitScore: 9,
      nutritionScore: 9,
      waterScore: 4,
      summary:
        "Every single Indian kitchen's daily essential! Compact, fragrant, wildly productive in terrace pots, and prized globally for fresh juice, Vitamin C, pickles, cleaning oils, and instant summer coolers.",
      keywords: ["lemon", "lime", "nimma", "nimbu", "kagzi", "citrus", "acid lime"],
      quickTags: ["Kitchen Essential", "Pot-Friendly", "Year-Round Fruit", "Zero-Waste Peel"],
      diseases: [
        {
          name: "Citrus Canker",
          severity: "High",
          symptoms: ["corky spots", "leaf spots", "flower drop"],
          description: "Rough brown crater spots with yellow halos on lime skins and leaves—very common during rains.",
          organic: "Prune infected twigs; spray neem oil + dilute Bordeaux (1%) before monsoon begins.",
          chemical: "Copper oxychloride schedule advised by local agri-officers.",
          prevention: "Keep inner canopy open and dry; manage leaf miners."
        },
        {
          name: "Citrus Leaf Miner",
          severity: "Medium",
          symptoms: ["leaf curling", "deformed shoots"],
          description: "Silvery zigzag trails twist new glossy green leaves into tiny tubes.",
          organic: "Spray neem oil (5 ml/L) weekly when new baby leaves appear.",
          chemical: "Rarely needed for home plants—avoid harsh sprays hurting pollinators.",
          prevention: "Moderate steady feeding rather than sudden excess nitrogen flushes."
        }
      ],
      benefits: {
        nutritional: [
          "Excellent Vitamin C, citric acid (supports iron absorption from veggies), and aromatic peel flavonoids.",
          "Zero-sugar flavor enhancer that upgrades everyday hydration and food."
        ],
        medicinal: [
          "Warm water with lemon is a timeless morning digestive refresher.",
          "Natural citric acid helps prevent buildup in home kettles and acts as a gentle disinfectant."
        ],
        environmental: [
          "Repels ants and mosquitoes gently with fragrant crushed leaves.",
          "Peels ferment into potent biodegradable home cleaner bio-enzymes."
        ],
        culinary: [
          "Fresh nimbu pani, lemon rice, pickles, salad dressings, chutneys, marinades, and marmalades."
        ]
      },
      growingGuide: [
        { stage: "Sunlight Rule", tip: "No sun = lots of leaves, zero lemons! Give at least 6 hours of direct bright sunshine daily." },
        { stage: "Epsom Boost", tip: "Add 1 tbsp Epsom salt per pot every 2 months to prevent yellowing leaves and keep fruit super juicy." },
        { stage: "Fruit-Drop Fix", tip: "Consistent watering (never bone-dry then flooded) stops baby green lemons from falling off." },
        { stage: "Best Home Type", tip: "Pick 'Balaji' or 'Baramasi Seedless' lime for continuous fruiting almost 10 months a year!" }
      ],
      newIdeas: [
        "All-Season Terrace Container Hedge: Two dwarf lime pots produce 150+ fresh lemons a year right outside your kitchen door.",
        "Instant Lemon Powder & Dried Slices: Solar-dry sliced lemons into gourmet tea wheels and zero-mess travel lemonade powder.",
        "Essential Oil & Natural Home Cleaner Line: Zero-waste business turning surplus summer peels into multi-purpose sprays."
      ],
      businessIdeas: [
        "Ready-to-mix traditional nimbu masala powder & dehydrated lemon zest.",
        "Organic homemade spiced lemon pickle jars (high gift & export margin).",
        "Natural lemon peel bio-enzyme eco-cleaner refill pouches."
      ],
      curiosityFacts: [
        "A lemon actually has slightly MORE sugar than a strawberry—it just tastes sour because citric acid hides the sweetness!",
        "Lemons float in water because of their thick bubbly oil-rich peel, while limes sink because they're denser!",
        "Lemon juice works as classic invisible ink—messages written on paper magically appear brown when gently warmed."
      ]
    },
    {
      id: "avocado",
      name: "Avocado (Butter Fruit)",
      localName: "అవోకాడో / బటర్ ఫ్రూట్ (Butter Fruit)",
      scientificName: "Persea americana",
      otherNames: ["Butter Fruit", "Alligator Pear", "Makhanphal"],
      family: "Lauraceae",
      origin: "Central & South Mexico",
      category: "tropical",
      emoji: "🥑",
      theme: { from: "#ecfccb", to: "#d1fae5", accent: "#15803d", leaf: "#14532d" },
      difficulty: "Moderate",
      potFriendly: true,
      lifespan: "50–100+ years",
      harvestTime: "3–4 yrs (grafted; 7–10 yrs seed)",
      height: "6–15 m (dwarf 3–4 m)",
      climate: "Mild Subtropical / Highlands (15–28°C)",
      sunlight: "Full Sun (light afternoon shade for young trees)",
      water: "Moderate (shallow roots hate soggy puddles!)",
      soilPh: "6.0 – 6.8",
      profitScore: 10,
      nutritionScore: 10,
      waterScore: 7,
      summary:
        "One of the world's fastest-growing luxury superfruits! Packed with heart-healthy monounsaturated fats, butter fruit earns massive market prices per kg and thrives wonderfully in Indian highlands and mild-climate farms.",
      keywords: ["avocado", "butter fruit", "persea", "makhanphal", "hass", "guacamole"],
      quickTags: ["Heart-Healthy Fats", "Luxury Market", "Superfruit", "High Value"],
      diseases: [
        {
          name: "Phytophthora Root Rot",
          severity: "High",
          symptoms: ["wilting", "yellow leaves", "stunted growth"],
          description: "The #1 killer of avocados—soggy clay soil causes roots to rot rapidly, dropping leaves from the top down.",
          organic: "Plant on high mounds (45 cm tall) with thick woodchip mulch (keep off trunk!) and Trichoderma soil inoculant.",
          chemical: "Approved phosphite injections/drenches if caught early in commercial groves.",
          prevention: "Fast-draining sandy-loam soil is mandatory before planting!"
        },
        {
          name: "Anthracnose Fruit Spot",
          severity: "Medium",
          symptoms: ["black spots", "fruit rot", "soft spots"],
          description: "Circular sunken dark spots expand as harvested fruit ripens softly indoors.",
          organic: "Handle harvested fruits gently without bruising; spray neem/copper-free bio-protectants pre-harvest.",
          chemical: "Copper spray before heavy rainy spells.",
          prevention: "Prune dead twigs that harbor fungal spores."
        }
      ],
      benefits: {
        nutritional: [
          "Rich in oleic acid (same heart-healthy fat as olive oil!), MORE potassium than bananas, folate, Vitamin E & fiber.",
          "Helps the body absorb fat-soluble vitamins (A, D, E, K) from salads up to 5× better!"
        ],
        medicinal: [
          "Creamy cold-pressed avocado oil deeply nourishes dry skin, hair, and high-heat healthy cooking."
        ],
        environmental: [
          "Deep shady canopy creates cool microclimates; zero aggressive thorns."
        ],
        culinary: [
          "Guacamole, avocado toast, creamy smoothies, natural butter substitute in baking, and rich salads."
        ]
      },
      growingGuide: [
        { stage: "Grafted Rule", tip: "Growing a seed in a glass of water is fun science, but buy a grafted 'Hass' or 'Arka Supreme' sapling for real fast fruit!" },
        { stage: "A & B Pollination", tip: "Avocado flowers open male/female at different times! Planting one Type A (Hass) + one Type B (Fuerte/Zutano) boosts yield sharply." },
        { stage: "Leave Own Leaves", tip: "Never sweep away fallen dry avocado leaves—they naturally break down into anti-fungal root-protecting mulch!" },
        { stage: "Tree Fridge", tip: "Avocados stay firm and fresh ON THE TREE for weeks and only soften AFTER you pick them!" }
      ],
      newIdeas: [
        "Indian Highland Cash Crop: Farmers in Coorg, Kodaikanal, Araku, and Chikmagalur earn premium rates replacing low-margin crops with Hass avocado!",
        "Avocado Seed Natural Pink Dye: Boil washed avocado seeds to create a gorgeous soft millennial-pink fabric dye with zero chemicals!",
        "Natural Butter Swap: Replace dairy butter 1:1 with mashed avocado in brownies and muffins."
      ],
      businessIdeas: [
        "Farm-direct Hass & Indian butter fruit delivery boxes to urban gyms and cafes.",
        "Cold-pressed culinary & cosmetic avocado oil.",
        "Ready-to-eat frozen guacamole packs for restaurants."
      ],
      curiosityFacts: [
        "Avocado is botanically a giant single-seeded berry!",
        "Its ancient Aztec name 'āhuacatl' reflects the plant's centuries-old cultural history in Mexico.",
        "Avocados literally DO NOT ripen while hanging on the tree—they wait until picked to turn creamy."
      ]
    },
    {
      id: "amla",
      name: "Amla (Indian Gooseberry)",
      localName: "ఉసిరి (Usiri)",
      scientificName: "Phyllanthus emblica",
      otherNames: ["Nellikkai", "Indian Gooseberry", "Amritphal", "Super Immunity Berry"],
      family: "Phyllanthaceae",
      origin: "India & Tropical Southeast Asia",
      category: "arid",
      emoji: "🟢",
      theme: { from: "#ecfccb", to: "#bbf7d0", accent: "#4d7c0f", leaf: "#14532d" },
      difficulty: "Easy",
      potFriendly: false,
      lifespan: "60–100+ years",
      harvestTime: "3–4 yrs (grafted)",
      height: "6–12 m graceful feathery tree",
      climate: "Hot Dry to Semi-Arid (handles 45°C heat!)",
      sunlight: "Full Sun",
      water: "Very Low (drought warrior)",
      soilPh: "6.5 – 8.5 (handles alkaline soils!)",
      profitScore: 9,
      nutritionScore: 10,
      waterScore: 2,
      summary:
        "Revered in Ayurveda as 'Amritphal' (Fruit of Immortality), Amla packs extraordinary Vitamin C stability (even after heating/drying!), survives blistering dry heat, and has massive demand across wellness industries.",
      keywords: ["amla", "usiri", "nellikkai", "gooseberry", "phyllanthus", "immunity"],
      quickTags: ["Immunity King", "Drought Warrior", "Zero-Heat Vitamin C", "Wellness Cash Crop"],
      diseases: [
        {
          name: "Amla Rust",
          severity: "Medium",
          symptoms: ["corky spots", "black spots", "leaf spots"],
          description: "Reddish-brown powdery rings appear on fruits and leaves during humid late-monsoon months.",
          organic: "Prune dead twigs for sun flow; spray wettable sulfur or neem-based bio-fungicide.",
          chemical: "Protective fungicide at early fruiting if commercial orchard loss threatens.",
          prevention: "Select resistant improved cultivars like 'NA-7' (Neelam) or 'Chakaiya'."
        },
        {
          name: "Bark-Eating Caterpillar",
          severity: "Low",
          symptoms: ["oozing gum", "holes in fruit", "stunted growth"],
          description: "Ribbon-like silk tunnels lined with wood shavings appear on trunk bark forks.",
          organic: "Clean webbing cleanly and inject tiny cotton plug soaked in neem oil inside tunnel.",
          chemical: "Rarely required in healthy backyard trees.",
          prevention: "Keep orchard weed-free and regularly inspect trunk forks."
        }
      ],
      benefits: {
        nutritional: [
          "600–700 mg Vitamin C per 100g (~10× oranges!) locked inside protective polyphenols so cooking barely destroys it.",
          "Rich in antioxidants, iron, chromium, and gut-soothing fiber."
        ],
        medicinal: [
          "Star ingredient in Chyawanprash, Triphala, hair oils, immunity shots, and traditional winter tonics."
        ],
        environmental: [
          "Reclaims alkaline salty wasteland soils where delicate crops completely fail!",
          "Delicate feathery leaves give filtered dappled shade perfect for under-story medicinal herbs."
        ],
        culinary: [
          "Usirikaya pickles, sweet honey-amla murabba, tangy candy, hair-skin wellness juice, and sun-dried supari."
        ]
      },
      growingGuide: [
        { stage: "Grafted Variety", tip: "Choose 'NA-7' or 'Kanchan' grafted saplings for jumbo crisp berries in just 3–4 years." },
        { stage: "Self-Reliant", tip: "Once established for 2 summers, Amla practically thrives on natural rainfall alone!" },
        { stage: "Winter Harvest", tip: "Peak harvest arrives Nov–Jan when fruits turn glossy translucent pale green-yellow." },
        { stage: "Soil Tip", tip: "Even rocky calcareous soil works great—just mix 10 kg compost + neem cake in the planting pit." }
      ],
      newIdeas: [
        "Immunity Shot Processing: Small-scale cold-pressed Amla + Ginger + Turmeric glass bottles sell briskly in urban wellness stores.",
        "Alkaline Land Greening: Transform unproductive salty barren acres into high-value Ayurvedic ingredient farms.",
        "Natural Hair-Care Line: Shade-dried Amla powder paired with hibiscus & shikakai commands huge organic beauty margins."
      ],
      businessIdeas: [
        "Organic honey-soaked Amla murabba & spiced digestive candy.",
        "Cold-pressed pure Amla wellness juice & instant vitamin powder sachets.",
        "Herbal Amla hair oil & natural scalp mask pouches."
      ],
      curiosityFacts: [
        "Unlike almost every other fruit, Amla's Vitamin C doesn't vanish easily when boiled or sun-dried thanks to protective tannins!",
        "Drink plain water right after biting raw Amla—it magically tastes surprisingly SWEET for a whole minute!",
        "In ancient texts, Amla is honored as one of the very first fruits to appear when nurturing soil health."
      ]
    },
    {
      id: "fig",
      name: "Fig (Anjeer)",
      localName: "అంజీర (Anjeera)",
      scientificName: "Ficus carica",
      otherNames: ["Anjeer", "Common Fig", "Inverted Flower Fruit"],
      family: "Moraceae",
      origin: "Mediterranean & Western Asia",
      category: "arid",
      emoji: "🫐",
      theme: { from: "#ede9fe", to: "#fce7f3", accent: "#6d28d9", leaf: "#14532d" },
      difficulty: "Easy",
      potFriendly: true,
      lifespan: "50–100+ years",
      harvestTime: "1–1.5 years (from cuttings!)",
      height: "2.5–6 m (easy 1.8 m in pot)",
      climate: "Hot Dry Sunny (super drought-hardy)",
      sunlight: "Full Sun (6–8 hrs)",
      water: "Low to Moderate",
      soilPh: "6.0 – 7.0",
      profitScore: 10,
      nutritionScore: 9,
      waterScore: 3,
      summary:
        "One of the oldest cultivated fruits in human history! Anjeer grows rapidly from simple stem cuttings, loves sunny balcony pots, survives low-water farms, and sells fresh or dried at extraordinary premium prices.",
      keywords: ["fig", "anjeer", "anjeera", "ficus", "poona fig", "diana"],
      quickTags: ["Inverted Flower", "Luxury Dried Fruit", "Pot Superstar", "1-Year Harvest"],
      diseases: [
        {
          name: "Fig Rust",
          severity: "Medium",
          symptoms: ["leaf spots", "yellow leaves", "black spots"],
          description: "Tiny rusty orange-brown speckles cover leaf undersides during wet monsoons, triggering early leaf drop.",
          organic: "Collect fallen leaves immediately so spores don't spread; improve sunlight spacing; spray neem + copper-free bio-fungicide.",
          chemical: "Approved sulfur or copper spray only in humid farm peaks.",
          prevention: "Water soil directly without wetting large velvety leaves."
        },
        {
          name: "Fruit Splitting / Souring",
          severity: "Medium",
          symptoms: ["fruit cracking", "fruit rot", "soft spots"],
          description: "Ripe figs split open at the bottom eye after sudden heavy rain or overwatering.",
          organic: "Keep soil moisture steady and moderate as figs swell; harvest ripe fruits daily at dawn.",
          chemical: "Not applicable (moisture imbalance).",
          prevention: "Choose varieties with tight closed eyes like 'Poona Fig' or 'Black Mission'."
        }
      ],
      benefits: {
        nutritional: [
          "Loaded with calcium, potassium, iron, manganese, and soft soluble + insoluble fiber.",
          "Dried anjeer packs dense clean natural energy for students, athletes, and expectant mothers."
        ],
        medicinal: [
          "Soaked overnight anjeer is a beloved traditional gentle aid for healthy digestion and iron balance."
        ],
        environmental: [
          "Dramatic sculpted leaves cast cool summer shade over terraces and thrive in poor stony soils."
        ],
        culinary: [
          "Fresh honey-sweet halves on toast, soaked dried anjeer, royal dry-fruit shakes, jams, and energy bars."
        ]
      },
      growingGuide: [
        { stage: "Self-Fruiting Hack", tip: "Choose modern self-pollinating varieties ('Poona Fig', 'Diana', 'Brown Turkey')—no special wasps needed!" },
        { stage: "Easy Cuttings", tip: "Stick a pencil-thick woody branch cutting straight into sandy compost—roots sprout in 3–4 weeks!" },
        { stage: "Pinch Tip", tip: "Once a shoot grows 5–6 large leaves, gently pinch the tip to force sweeter figs to swell right away." },
        { stage: "Ripeness Cue", tip: "Pick ONLY when the neck droops softly downward and skin feels tender—figs stop sweetening once plucked." }
      ],
      newIdeas: [
        "High-Value Solar-Dried Anjeer: Fresh figs perish in 2 days—drying turns them into luxury ₹800–₹1,200/kg dry-fruit rings lasting a full year!",
        "Pot-Grown Root Restriction Trick: Slightly cozy pots actually push fig trees to produce MORE fruit and fewer wild branches.",
        "Natural Dairy-Free Fig Caramel: Blend soaked figs + warm water into velvety guilt-free sweetener for desserts."
      ],
      businessIdeas: [
        "Artisanal farm-direct dried anjeer rings & dry-fruit gift hampers.",
        "Small-batch fig & walnut gourmet jam for boutique bakeries.",
        "Healthy no-added-sugar fig-almond protein energy bites."
      ],
      curiosityFacts: [
        "A fig isn't technically a normal fruit—it's an 'inverted flower' (syconium) blooming completely INSIDE its own skin!",
        "Ancient Olympic athletes in Greece were awarded figs as energy medals and nutritious training fuel.",
        "Commercial supermarket figs today are usually self-fertile varieties that grow with zero fig wasps involved."
      ]
    }
  ],

  symptoms: [
    { id: "white powder", label: "White Powder / Fuzzy Coating", icon: "❄️" },
    { id: "black spots", label: "Black / Dark Spots", icon: "⚫" },
    { id: "yellow leaves", label: "Yellowing Leaves", icon: "🍂" },
    { id: "leaf curling", label: "Leaf Curling / Twisting", icon: "🌀" },
    { id: "fruit rot", label: "Fruit Rot / Mold", icon: "🦠" },
    { id: "wilting", label: "Wilting / Drooping", icon: "🥀" },
    { id: "fruit cracking", label: "Fruit Cracking / Splits", icon: "💔" },
    { id: "holes in fruit", label: "Holes / Pest Tunnels", icon: "🐛" },
    { id: "flower drop", label: "Flower / Fruit Drop", icon: "🌸" },
    { id: "stunted growth", label: "Stunted / Deformed Growth", icon: "📉" },
    { id: "corky spots", label: "Corky / Raised Scabs", icon: "🪨" },
    { id: "oozing gum", label: "Sticky Gum Oozing", icon: "💧" },
    { id: "fine webbing", label: "Fine Webbing / Mites", icon: "🕸️" },
    { id: "sticky residue", label: "Sticky Honeydew / Ants", icon: "🐜" },
    { id: "mosaic spots", label: "Mosaic / Ring Patterns", icon: "🎨" },
    { id: "soft spots", label: "Soft Watery Punctures", icon: "🫧" },
    { id: "leaf spots", label: "Leaf Spots / Blotches", icon: "🔴" },
    { id: "deformed shoots", label: "Deformed / Bunchy Shoots", icon: "🌿" },
    { id: "stem splitting", label: "Stem Splitting / Collar Rot", icon: "🪵" },
    { id: "fruit drop", label: "Premature Fruit Drop", icon: "⬇️" },
    { id: "silvery trails", label: "Silvery Leaf Miner Trails", icon: "〰️" },
    { id: "V-shaped leaf cuts", label: "V-Shaped Leaf Cuts", icon: "✂️" }
  ],

  // Per-100g nutritional profile dataset for all 20 fruit plants
  nutrition100g: {
    mango: { calories: 60, vitaminC: 36, fiber: 1.6, potassium: 168, sugar: 13.7, gi: 51 },
    banana: { calories: 89, vitaminC: 8.7, fiber: 2.6, potassium: 358, sugar: 12.2, gi: 51 },
    guava: { calories: 68, vitaminC: 228, fiber: 5.4, potassium: 417, sugar: 8.9, gi: 12 },
    pomegranate: { calories: 83, vitaminC: 10.2, fiber: 4.0, potassium: 236, sugar: 13.7, gi: 53 },
    papaya: { calories: 43, vitaminC: 61, fiber: 1.7, potassium: 182, sugar: 7.8, gi: 60 },
    orange: { calories: 47, vitaminC: 53, fiber: 2.4, potassium: 181, sugar: 9.4, gi: 43 },
    "custard-apple": { calories: 94, vitaminC: 36, fiber: 4.4, potassium: 247, sugar: 14.0, gi: 54 },
    "dragon-fruit": { calories: 57, vitaminC: 4.3, fiber: 3.1, potassium: 212, sugar: 7.7, gi: 48 },
    apple: { calories: 52, vitaminC: 4.6, fiber: 2.4, potassium: 107, sugar: 10.4, gi: 36 },
    grapes: { calories: 69, vitaminC: 3.2, fiber: 0.9, potassium: 191, sugar: 15.5, gi: 59 },
    jackfruit: { calories: 95, vitaminC: 13.7, fiber: 1.5, potassium: 448, sugar: 19.1, gi: 50 },
    strawberry: { calories: 32, vitaminC: 59, fiber: 2.0, potassium: 153, sugar: 4.9, gi: 41 },
    coconut: { calories: 19, vitaminC: 2.4, fiber: 1.1, potassium: 250, sugar: 2.6, gi: 42 }, // tender coconut water
    watermelon: { calories: 30, vitaminC: 8.1, fiber: 0.4, potassium: 112, sugar: 6.2, gi: 72 },
    sapota: { calories: 83, vitaminC: 14.7, fiber: 5.3, potassium: 193, sugar: 14.0, gi: 55 },
    pineapple: { calories: 50, vitaminC: 48, fiber: 1.4, potassium: 109, sugar: 9.9, gi: 59 },
    lemon: { calories: 29, vitaminC: 53, fiber: 2.8, potassium: 138, sugar: 2.5, gi: 20 },
    avocado: { calories: 160, vitaminC: 10, fiber: 6.7, potassium: 485, sugar: 0.7, gi: 15 },
    amla: { calories: 44, vitaminC: 600, fiber: 4.3, potassium: 198, sugar: 1.2, gi: 18 },
    fig: { calories: 74, vitaminC: 2.0, fiber: 2.9, potassium: 232, sugar: 16.3, gi: 55 }
  },

  // DIY Organic Fertilizers, Soil Boosters & Natural Pest Sprays
  organicRecipes: [
    {
      id: "banana-k",
      type: "Soil Booster",
      icon: "🍌",
      title: "Banana Peel Potassium Tonic",
      bestFor: "Bigger sweeter fruits & heavy flowering (Mango, Citrus, Tomato, Fig)",
      ingredients: ["3–4 chopped ripe banana peels", "1 liter plain water", "1 tsp jaggery (optional)"],
      steps: "Soak peels in a covered jar for 48–72 hours. Strain the golden liquid, dilute 1:3 with water, and pour directly around roots every 15 days.",
      frequency: "Every 15 days during flowering & fruiting"
    },
    {
      id: "neem-garlic",
      type: "Pest Shield",
      icon: "🛡️",
      title: "Neem + Garlic + Soap Bio-Spray",
      bestFor: "Aphids, leaf miners, whiteflies, powdery mildew & mealybugs",
      ingredients: ["5 ml cold-pressed neem oil", "2 ml mild liquid soap", "5 crushed garlic cloves (strained water)", "1 liter warm water"],
      steps: "Mix soap into water first so oil emulsifies smoothly. Add neem oil & garlic extract, shake well, and spray leaf undersides at sunset.",
      frequency: "Every 7–10 days (preventive or early pest sign)"
    },
    {
      id: "eggshell-ca",
      type: "Soil Booster",
      icon: "🥚",
      title: "Eggshell + Vinegar Calcium Boost",
      bestFor: "Stopping blossom-end rot & fruit cracking (Watermelon, Pomegranate, Guava)",
      ingredients: ["6 clean dried crushed eggshells", "50 ml white vinegar", "1 liter water (for dilution)"],
      steps: "Toast/dry shells, crush fine, soak in vinegar for 48 hrs until fizzing stops. Dilute 2 tbsp of solution per liter of water for root drench.",
      frequency: "Once a month during fruit swelling"
    },
    {
      id: "jeevamrutham",
      type: "Microbe Tonic",
      icon: "🌾",
      title: "Mini Home Jeevamrutham",
      bestFor: "Waking up tired dead soil with billions of beneficial microbes (all fruit trees)",
      ingredients: ["1 kg fresh desi cow dung", "1 L cow urine (or skip in pots & add extra compost)", "200 g jaggery", "200 g besan (gram flour)", "1 handful living forest/garden soil", "20 L water"],
      steps: "Stir clockwise in a shaded drum for 2 minutes morning & evening for 4–5 days until earthy-fermented. Dilute 1:10 around tree drip lines.",
      frequency: "Once every 21–30 days"
    },
    {
      id: "wood-ash",
      type: "Fungus Guard",
      icon: "🔥",
      title: "Wood Ash & Cinnamon Wound Seal",
      bestFor: "Healing pruning cuts & stem cankers (Dragon Fruit, Mango, Papaya)",
      ingredients: ["2 tbsp clean unpainted wood ash", "1 tsp cinnamon powder", "Few drops clean water (paste)"],
      steps: "After trimming an infected branch or cactus spot, pat dry and brush this natural mineral antifungal paste directly onto the fresh cut.",
      frequency: "Immediately after pruning"
    },
    {
      id: "milk-mildew",
      type: "Fungus Guard",
      icon: "🥛",
      title: "1:9 Milk-Water Mildew Spray",
      bestFor: "Early powdery mildew on Mango, Grapes, Papaya & Watermelon leaves",
      ingredients: ["100 ml raw/unskimmed milk", "900 ml clean water"],
      steps: "Combine in a spray bottle and mist both tops and undersides of leaves on a bright morning—natural milk proteins react gently against surface fungus.",
      frequency: "Weekly when humidity rises"
    }
  ],

  // Tropical / Indian Seasonal Growing Calendar (Jan–Dec)
  seasonalCalendar: [
    { month: "Jan", season: "Cool Winter", plantNow: ["strawberry", "grapes", "papaya"], harvestNow: ["amla", "guava", "orange", "sapota", "strawberry"], flowering: ["mango", "lemon", "coconut"], careTip: "Give light morning irrigation & check mango blossoms for powdery mildew." },
    { month: "Feb", season: "Early Spring", plantNow: ["watermelon", "mango", "coconut"], harvestNow: ["guava", "sapota", "orange", "strawberry", "grapes"], flowering: ["mango", "pomegranate", "avocado"], careTip: "Time for light citrus feeding & planting warm-season watermelon seeds." },
    { month: "Mar", season: "Spring Heat", plantNow: ["watermelon", "dragon-fruit", "papaya", "banana"], harvestNow: ["grapes", "papaya", "watermelon", "sapota"], flowering: ["lemon", "custard-apple", "jackfruit"], careTip: "Apply thick dry leaf mulch around every tree base before peak summer." },
    { month: "Apr", season: "Peak Summer", plantNow: ["dragon-fruit", "banana", "lemon"], harvestNow: ["mango", "watermelon", "jackfruit", "coconut"], flowering: ["dragon-fruit", "pomegranate", "banana"], careTip: "Install 35% shade net on young dragon fruit & seedlings; water at dawn/dusk." },
    { month: "May", season: "Hot Summer", plantNow: ["pit prep for monsoon trees"], harvestNow: ["mango", "jackfruit", "watermelon", "fig", "coconut"], flowering: ["dragon-fruit", "custard-apple"], careTip: "Dig planting pits (1m³) now so harsh sunlight naturally sterilizes soil!" },
    { month: "Jun", season: "Monsoon Onset", plantNow: ["mango", "guava", "pomegranate", "amla", "avocado", "jackfruit", "sapota"], harvestNow: ["mango", "dragon-fruit", "pineapple", "fig"], flowering: ["guava", "dragon-fruit", "papaya"], careTip: "Golden month for planting saplings! Ensure drainage channels stay open." },
    { month: "Jul", season: "Monsoon", plantNow: ["mango", "coconut", "papaya", "pineapple", "banana", "lemon", "fig"], harvestNow: ["dragon-fruit", "pineapple", "banana", "coconut"], flowering: ["guava", "pomegranate"], careTip: "Inspect citrus for canker & papaya trunks for waterlogging collar rot." },
    { month: "Aug", season: "Late Monsoon", plantNow: ["guava", "custard-apple", "avocado", "banana", "amla"], harvestNow: ["dragon-fruit", "custard-apple", "pomegranate", "pineapple"], flowering: ["orange", "sapota"], careTip: "Bag developing guavas & pomegranates with paper sleeves to stop fruit flies." },
    { month: "Sep", season: "Post-Monsoon", plantNow: ["fig", "grapes", "lemon", "papaya"], harvestNow: ["custard-apple", "pomegranate", "apple", "dragon-fruit"], flowering: ["sapota", "papaya", "lemon"], careTip: "Feed balanced compost + potassium after rains wash soil nutrients away." },
    { month: "Oct", season: "Autumn", plantNow: ["strawberry", "grapes", "apple", "guava"], harvestNow: ["custard-apple", "pomegranate", "sapota", "apple", "avocado"], flowering: ["orange", "guava", "lemon"], careTip: "Best window to plant cool-season strawberry runners in terrace pots!" },
    { month: "Nov", season: "Early Winter", plantNow: ["strawberry", "lemon", "avocado", "fig"], harvestNow: ["amla", "orange", "guava", "sapota", "papaya"], flowering: ["strawberry", "banana", "pomegranate"], careTip: "Reduce watering on mature mango trees to trigger abundant January blooms." },
    { month: "Dec", season: "Cool Winter", plantNow: ["strawberry", "grapes", "apple"], harvestNow: ["amla", "orange", "guava", "strawberry", "avocado"], flowering: ["mango", "lemon", "grapes"], careTip: "Prune dormant grape vines & protect young sensitive pots from chilly nights." }
  ],

  // Interactive Curiosity Quiz Questions
  quizQuestions: [
    {
      q: "Botanically speaking, which of these is actually a TRUE berry?",
      options: ["Strawberry", "Banana", "Coconut", "Custard Apple"],
      answer: 1,
      explain: "A banana is botanically a true berry! Strawberries are 'aggregate accessory fruits' wearing their seeds outside."
    },
    {
      q: "Which fruit gives roughly 600 mg of Vitamin C per 100g — even surviving light boiling?",
      options: ["Orange", "Apple", "Amla (Usiri)", "Watermelon"],
      answer: 2,
      explain: "Amla packs ~600 mg Vitamin C per 100g locked inside tannins that shield it from heat destruction."
    },
    {
      q: "Which cactus fruit blooms giant white flowers for ONLY ONE single night?",
      options: ["Pomegranate", "Dragon Fruit (Kamalam)", "Fig (Anjeer)", "Papaya"],
      answer: 1,
      explain: "Dragon fruit flowers open around 8 PM and close forever by sunrise—earning the title 'Queen of the Night'!"
    },
    {
      q: "Which fruit is famously called an 'inverted flower' blooming inside its own skin?",
      options: ["Fig (Anjeer)", "Mango", "Avocado", "Sapota"],
      answer: 0,
      explain: "Every fig is a 'syconium'—hundreds of tiny flowers hidden safely inside the soft fleshy pod!"
    },
    {
      q: "Why do apples float when dropped into a bucket of water?",
      options: ["Waxy peel repels water", "They are 25% trapped air", "Seeds act like floats", "Sugar pushes them up"],
      answer: 1,
      explain: "Roughly 25% of an apple's volume is tiny pockets of air, making it lighter than water."
    },
    {
      q: "Which fruit tree's sticky sap ('chicle') inspired the invention of chewing gum?",
      options: ["Jackfruit", "Sapota (Chikoo)", "Guava", "Mango"],
      answer: 1,
      explain: "Natural sap from Manilkara zapota (Sapota/Chikoo) gave birth to traditional chewing gum!"
    },
    {
      q: "What natural fruit enzyme gives pineapple that playful tingly feeling on your tongue?",
      options: ["Papain", "Bromelain", "Pectin", "Resveratrol"],
      answer: 1,
      explain: "Bromelain is a natural protein-digesting enzyme (also used in anti-inflammatory wellness research)."
    },
    {
      q: "Which mango-growing trick lets you harvest 3–5 mango varieties from ONE single trunk?",
      options: ["Hydroponics", "Multi-variety Grafting (Cocktail Tree)", "Night LEDs", "Mulch Flooding"],
      answer: 1,
      explain: "Grafting compatible varieties onto one rootstock saves 75% garden space and extends harvest for months!"
    }
  ],

  innovationIdeas: [
    {
      category: "Smart Space",
      badge: "Urban",
      title: "Multi-Variety 'Cocktail' Fruit Trees",
      icon: "🌳",
      summary: "Graft 3 to 5 compatible varieties (like Banganapalli, Alphonso, and Totapuri mangoes) onto one single trunk so a small backyard delivers different flavors across 4+ months.",
      benefit: "Saves 75% space & extends harvest season",
      starter: "Works best with Mango, Citrus, Guava, and Apple."
    },
    {
      category: "Eco Innovation",
      badge: "Zero Waste",
      title: "Citrus & Fruit Peel Bio-Enzymes",
      icon: "♻️",
      summary: "Ferment leftover orange/lemon peels, jaggery, and water (3:1:10 ratio) for 90 days in a plastic bottle to craft an aromatic natural floor cleaner, dish liquid, and drain fresher.",
      benefit: "Cuts chemical waste & creates side-income",
      starter: "Burp the bottle cap daily during week 1–2 to release natural gas."
    },
    {
      category: "Water Saving",
      badge: "Climate Smart",
      title: "Banana Circle Greywater Filter",
      icon: "💧",
      summary: "Dig a shallow mulch-filled pit ringed by 4–5 banana plants and papayas. Kitchen wash water (with mild biodegradable soap) feeds the center, naturally filtering clean moisture into lush fruit.",
      benefit: "Reuses 100% kitchen greywater",
      starter: "Add taro or lemongrass around the outer edge for extra filtering."
    },
    {
      category: "Income Boost",
      badge: "Agri-Tech",
      title: "Multi-Layer Orchard Food Forest",
      icon: "🏡",
      summary: "Instead of a single crop, stack 4 height levels together: Coconut/Mango (top), Banana/Guava (mid), Black Pepper/Vanilla (climbers), and Turmeric/Ginger/Pineapple (ground).",
      benefit: "Up to 3× higher income per acre",
      starter: "Natural shade suppresses weeds and cuts evaporation dramatically."
    },
    {
      category: "Balcony Farming",
      badge: "DIY",
      title: "Vertical PVC Strawberry & Herb Tower",
      icon: "🗼",
      summary: "Cut angled planting pockets along a vertical 110mm pipe filled with airy cocopeat-compost mix and a trickle bottle on top. Grow 25+ berry plants in less than 2 sq ft!",
      benefit: "Zero soil mess & 10× vertical yield",
      starter: "Rotate the tower 90° twice a week so every pocket gets even sunlight."
    },
    {
      category: "Value Addition",
      badge: "Business",
      title: "Solar-Dried Fruit & Natural Powders",
      icon: "☀️",
      summary: "Fresh ripe fruits spoil in days—solar dehydrating turns surplus mango, banana, dragon fruit, and raw jackfruit into shelf-stable chips, leathers, and high-value superfood powders.",
      benefit: "3×–5× profit margin & 12-month shelf life",
      starter: "Use a simple polycarbonate solar cabinet dryer to preserve vibrant color dust-free."
    },
    {
      category: "Natural Care",
      badge: "Organic",
      title: "DIY Neem + Soap + Garlic Shield",
      icon: "🛡️",
      summary: "Emulsify 5 ml cold-pressed neem oil + 2 ml mild liquid soap + crushed garlic water per liter. Spray early evening to deter aphids, leaf miners, powdery mildew, and whiteflies without harming bees.",
      benefit: "Low-cost, food-safe crop protection",
      starter: "Test on 2 leaves first and never spray under blazing midday sun."
    },
    {
      category: "Pollination Boost",
      badge: "Nature Hack",
      title: "Companion Flower Borders",
      icon: "🌼",
      summary: "Plant marigolds, basil, sunflowers, and cosmos around fruit trees. They repel soil nematodes, lure hungry pollinators, and host beneficial ladybugs that eat pests for you!",
      benefit: "Natural 20–40% fruit-set boost",
      starter: "Keep a shallow pebble-water dish nearby for thirsty honeybees."
    }
  ]
};
