import type { EpisodeScript } from "../shared/types";

export const SCRIPT: EpisodeScript = {
  id: "ep05",
  number: 5,
  title: "Zaha Hadid's Rebel Thesis: Malevich's Tektonik",
  years: [1915, 2016],
  headlines: {
    hook: { lead: "The student project that", accent: "broke the 90° box" },
    aa: { lead: "Inside London's", accent: "Diploma Unit 9" },
    movement: { lead: "Kazimir Malevich and", accent: "Suprematism" },
    tektonik: { lead: "Malevich's Tektonik on", accent: "Hungerford Bridge" },
    method: { lead: "Throwing away", accent: "the blueprint" },
    teachers: { lead: "What her tutors", accent: "saw in 1977" },
    legacy: { lead: "From paper architect", accent: "to concrete proof" },
    coda: { lead: "A painting that", accent: "flew across the Thames" },
  },
  beats: [
    {
      id: "hook",
      act: "hook",
      label: "LONDON · 1976",
      year: 1976,
      text: "In 1976, a twenty-six-year-old architecture student in London scribbled a confession in her notebook: the lecture on Russian abstract art was one of the most boring she had ever attended. Yet that artist's ideas would help her break architecture's ninety-degree box forever.",
      em: ["1976", "most", "boring", "ninety-degree", "forever"],
    },
    {
      id: "bedford",
      act: "aa",
      label: "36 BEDFORD SQUARE · 1972",
      year: 1972,
      text: "Born in Baghdad and trained in mathematics in Beirut, Zaha Hadid arrived at London's Architectural Association in 1972. Unlike conventional universities, the AA had no fixed syllabus—just competing studio laboratories called units, pushing architecture past every accepted rule.",
      em: ["Baghdad", "Zaha", "Hadid", "Architectural", "Association", "units"],
    },
    {
      id: "unit9",
      act: "aa",
      label: "DIPLOMA UNIT 9 · 1976",
      year: 1976,
      text: "She joined Diploma Unit Nine, led by two radical tutors who had just co-founded OMA: Rem Koolhaas and Elia Zenghelis. Their studio chased the unfinished dream of utopian modernism—especially the explosive Russian avant-garde of the early twentieth century.",
      em: ["Unit", "Nine", "Rem", "Koolhaas", "Elia", "Zenghelis", "Russian", "avant-garde"],
    },
    {
      id: "malevich",
      act: "movement",
      label: "PETROGRAD · 1915",
      year: 1915,
      text: "At the center of that revolution stood Kazimir Malevich. In 1915, he shocked the art world with Black Square, launching Suprematism—a radical art movement that stripped away realism, gravity, and the horizon line altogether.",
      em: ["Kazimir", "Malevich", "Black", "Square", "Suprematism", "gravity"],
    },
    {
      id: "suprematism",
      act: "movement",
      label: "SUPREMATISM & CONSTRUCTIVISM · 1916",
      year: 1916,
      text: "Alongside Russian Constructivism, Suprematism treated rectangles, bars, and diagonals as pure weightless forces drifting in infinite space. No up, no down, no ornament—only kinetic tension between floating geometric planes.",
      em: ["Constructivism", "Suprematism", "weightless", "floating", "planes"],
    },
    {
      id: "arkhitekton",
      act: "movement",
      label: "LENINGRAD · 1920",
      year: 1920,
      text: "By 1920, Malevich extruded those flat canvases into three-dimensional white plaster models called Arkhitektons. His horizontal Architekton Alpha had no doors, no scale, no site, and no function—a gravity-free sculpture waiting to become real architecture.",
      em: ["Arkhitektons", "Architekton", "Alpha", "no", "function", "gravity-free"],
    },
    {
      id: "brief",
      act: "tektonik",
      label: "RIVER THAMES · 1976",
      year: 1976,
      text: "For her breakthrough fourth-year Unit Nine project—the work that launched her graduation thesis and won the 1977 AA Diploma Prize—Zaha took Malevich's weightless Alpha sculpture and crashed it straight onto London's Hungerford Bridge over the River Thames.",
      em: ["fourth-year", "Diploma", "Prize", "Hungerford", "Bridge", "Thames"],
    },
    {
      id: "hotel",
      act: "tektonik",
      label: "MALEVICH'S TEKTONIK · 1976–77",
      year: 1977,
      text: "She named the project Malevich's Tektonik. It was a fourteen-story horizontal skyscraper housing a hotel and social club suspended over the water. Instead of rising vertically like a conventional tower, it stretched sideways—stitching London's Brutalist South Bank to the nineteenth-century North Bank.",
      em: ["Malevich's", "Tektonik", "fourteen-story", "horizontal", "skyscraper", "South", "Bank"],
    },
    {
      id: "tictic",
      act: "tektonik",
      label: "THE TIC-TIC METHOD",
      year: 1977,
      text: "Rather than dividing the studio brief with classmates, Zaha ignored the rules and mutated the whole sculpture single-handed. Inside Malevich's seemingly random blocks, she uncovered a rhythmic system she called tic-tic—sliding and snapping slabs apart to carve out hotel rooms, clubs, lobbies, and public river crossings.",
      em: ["ignored", "rules", "single-handed", "tic-tic", "sliding", "slabs"],
    },
    {
      id: "painting",
      act: "method",
      label: "PAINTING AS ARCHITECTURE",
      year: 1977,
      text: "How did she finish the project? She found flat architectural blueprints and rigid orthographic elevations far too limiting. So she traded technical drafting for vivid acrylic paintings, Constructivist collages, and exploded axonometrics showing multiple perspectives at the exact same time.",
      em: ["blueprints", "limiting", "acrylic", "paintings", "exploded", "axonometrics"],
    },
    {
      id: "canvas",
      act: "method",
      label: "ACRYLIC ON CARD · 1976–77",
      year: 1977,
      text: "Look closely at her actual painting: the cobalt River Thames bends diagonally beneath a razor-sharp white strip of bridge, while black, grey, and vermilion volumes fracture outward like a controlled detonation. For Zaha, painting was never mere illustration—it was her design engine.",
      em: ["actual", "painting", "cobalt", "vermilion", "detonation", "design", "engine"],
    },
    {
      id: "orbit",
      act: "teachers",
      label: "AA GRADUATION · 1977",
      year: 1977,
      text: "Her teachers knew immediately they were watching architecture shift on its axis. At her 1977 graduation, Rem Koolhaas described Zaha Hadid in six unforgettable words: a planet in her own orbit.",
      em: ["1977", "Rem", "Koolhaas", "planet", "own", "orbit"],
    },
    {
      id: "deg89",
      act: "teachers",
      label: "THE 89-DEGREE RULE",
      year: 1977,
      text: "Elia Zenghelis called her the most outstanding student he had ever taught—and nicknamed her the inventor of the eighty-nine degrees. Nothing in her drawings ever stayed at ninety degrees. In Zenghelis's words, every building she designed was exploding into tiny little pieces.",
      em: ["Elia", "Zenghelis", "inventor", "eighty-nine", "degrees", "exploding"],
    },
    {
      id: "staircase",
      act: "teachers",
      label: "THE STAIRCASE STORY",
      year: 1977,
      text: "He even joked about her staircases: draw one Zaha's way, and you would smash your head straight into the ceiling as the space narrowed to a point. She refused to obsess over tiny details—her mind was on the broader picture. The joinery could be fixed later. And as Zenghelis admitted, she was right.",
      em: ["staircases", "smash", "head", "broader", "picture", "she", "was", "right"],
    },
    {
      id: "paper",
      act: "legacy",
      label: "THE PAPER ARCHITECT · 1980s",
      year: 1983,
      text: "Koolhaas and Zenghelis invited her straight into OMA before she founded her own London studio. Through the 1980s, she won global competitions—from Hong Kong's Peak to MoMA's Deconstructivism exhibition—yet critics dismissed her as a paper architect whose explosive paintings could never actually be built.",
      em: ["OMA", "1980s", "Peak", "Deconstructivism", "paper", "architect"],
    },
    {
      id: "vitra",
      act: "legacy",
      label: "WEIL AM RHEIN · 1993",
      year: 1993,
      text: "Sixteen years after Malevich's Tektonik, she proved them all wrong. In 1993, Germany's Vitra Fire Station opened—razor-sharp cantilevered concrete slabs slicing the sky without a single right angle. A literal frozen explosion, lifted straight off her 1976 canvas.",
      em: ["Sixteen", "years", "Vitra", "Fire", "Station", "frozen", "explosion"],
    },
    {
      id: "pritzker",
      act: "legacy",
      label: "PRITZKER PRIZE · 2004",
      year: 2004,
      text: "In 2004, Zaha Hadid became the first woman to win the Pritzker Prize. Even when digital software finally caught up to let her sculpt fluid curves—and flawless sweeping staircases—later landmarks like Antwerp's hovering Port House still carried the exact DNA of her Thames bridge hotel.",
      em: ["2004", "first", "woman", "Pritzker", "Prize", "staircases", "Port", "House"],
    },
    {
      id: "coda",
      act: "coda",
      label: "ARCHITECT'S DIARY",
      year: 2016,
      text: "One rebellious student project—sparked by a lecture she called boring—rewrote the geometry of twenty-first-century architecture. All it took was refusing the ninety-degree box, and letting a painting fly across the Thames.",
      em: ["student", "project", "rewrote", "geometry", "fly", "Thames"],
    },
  ],
  music: {
    style:
      "Modernist minimalist chamber documentary score in D minor, 94 BPM: taut muted upright piano ostinato, dry pizzicato cello and double bass, crisp light brushed snare and woodblock ticks, warm sustained viola and subtle analog synth pads. Clean, architectural, intellectually gripping, never overpowering speech.",
    sections: [
      { from: "hook", to: "unit9", mood: "Crisp inquisitive solo piano and plucked bass pulses, London 1970s art-school intrigue" },
      { from: "malevich", to: "arkhitekton", mood: "Stark avant-garde Russian minimalist tension: spare low strings, angular piano intervals, hovering open fifths" },
      { from: "brief", to: "canvas", mood: "Kinetic forward momentum: rhythmic woodblock 'tic-tic' pulse, driving cello ostinato, bright architectural energy" },
      { from: "orbit", to: "staircase", mood: "Playful yet reverent chamber lift, lighter upper piano voicings and warm suspended viola" },
      { from: "paper", to: "pritzker", mood: "Deep determined build from tense sparse chords in the paper years into triumphant swelling strings for Vitra and Pritzker" },
      { from: "coda", mood: "Reflective spacious piano and warm decaying cello harmonic resolving cleanly to stillness" },
    ],
    dips: ["orbit", "vitra"],
  },
  sfx: [
    { sfx: "whoosh", beat: "hook", offset: 0.25, volume: 0.30 },
    { sfx: "thud", beat: "hook", offset: 0.52, volume: 0.42 },
    { sfx: "whoosh", beat: "bedford", offset: 0.02, volume: 0.32 },
    { sfx: "tick", beat: "bedford", offset: 0.56, volume: 0.28 },
    { sfx: "whoosh", beat: "unit9", offset: 0.04, volume: 0.30 },
    { sfx: "thud", beat: "malevich", offset: 0.28, volume: 0.46 },
    { sfx: "whoosh", beat: "suprematism", offset: 0.04, volume: 0.32 },
    { sfx: "tick", beat: "suprematism", offset: 0.62, volume: 0.28 },
    { sfx: "whoosh", beat: "arkhitekton", offset: 0.05, volume: 0.32 },
    { sfx: "whoosh", beat: "brief", offset: 0.05, volume: 0.36 },
    { sfx: "thud", beat: "brief", offset: 0.68, volume: 0.44 },
    { sfx: "thud", beat: "hotel", offset: 0.06, volume: 0.44 },
    { sfx: "whoosh", beat: "hotel", offset: 0.48, volume: 0.32 },
    { sfx: "tick", beat: "tictic", offset: 0.20, volume: 0.36 },
    { sfx: "tick", beat: "tictic", offset: 0.45, volume: 0.36 },
    { sfx: "thud", beat: "tictic", offset: 0.72, volume: 0.48 },
    { sfx: "whoosh", beat: "painting", offset: 0.04, volume: 0.34 },
    { sfx: "whoosh", beat: "canvas", offset: 0.04, volume: 0.34 },
    { sfx: "swell", beat: "orbit", offset: 0.08, volume: 0.42 },
    { sfx: "thud", beat: "deg89", offset: 0.05, volume: 0.46 },
    { sfx: "whoosh", beat: "deg89", offset: 0.54, volume: 0.34 },
    { sfx: "tick", beat: "staircase", offset: 0.32, volume: 0.34 },
    { sfx: "thud", beat: "paper", offset: 0.52, volume: 0.48 },
    { sfx: "swell", beat: "vitra", offset: 0.04, volume: 0.44 },
    { sfx: "whoosh", beat: "vitra", offset: 0.48, volume: 0.34 },
    { sfx: "swell", beat: "pritzker", offset: 0.04, volume: 0.44 },
    { sfx: "whoosh", beat: "coda", offset: 0.04, volume: 0.34 },
  ],
  inserts: [
    // ── Beat 1: hook (~16s) -> 5 rapid cuts (~3s each) ──
    { kind: "video", beat: "hook", from: 0.00, to: 0.30, src: "vid-aa-sketchbook" },
    { kind: "photo", beat: "hook", from: 0.30, to: 0.50, src: "zaha-hadid-young", layout: "card", side: "left", tilt: -2.2, grade: "mono", caption: "Zaha Hadid · London", focus: [0.5, 0.22] },
    { kind: "quote", beat: "hook", from: 0.50, to: 0.72, text: "One of the most boring lectures I've been to.", by: "Zaha Hadid · AA Notebook, 1976" },
    { kind: "video", beat: "hook", from: 0.72, to: 0.99, src: "vid-89-shatter" },

    // ── Beat 2: bedford (~19s) -> 6 rapid cuts (~3s each) ──
    { kind: "photo", beat: "bedford", from: 0.02, to: 0.24, src: "ai-baghdad-to-london", layout: "card", side: "left", tilt: -2.0, caption: "Baghdad to London" },
    { kind: "person", beat: "bedford", from: 0.24, to: 0.44, name: "Zaha Hadid", role: "AA Student · 1972–1977", photo: "zaha-hadid-young" },
    { kind: "photo", beat: "bedford", from: 0.44, to: 0.64, src: "bedford-square", layout: "card", side: "right", tilt: 2.2, grade: "warm", caption: "Bedford Square · AA" },
    { kind: "stamp", beat: "bedford", from: 0.64, to: 0.80, text: "NO RULES", sub: "COMPETING AA STUDIO UNITS" },
    { kind: "photo", beat: "bedford", from: 0.80, to: 0.98, src: "ai-aa-studio", layout: "card", side: "left", tilt: -1.8, caption: "AA Studio Laboratory" },

    // ── Beat 3: unit9 (~17.5s) -> 5 rapid cuts (~3.3s each) ──
    { kind: "person", beat: "unit9", from: 0.02, to: 0.30, name: "Rem Koolhaas", role: "Unit 9 Tutor · OMA Co-Founder", photo: "rem-koolhaas" },
    { kind: "person", beat: "unit9", from: 0.18, to: 0.46, name: "Elia Zenghelis", role: "Unit 9 Tutor · OMA Co-Founder", photo: "elia-zenghelis" },
    { kind: "photo", beat: "unit9", from: 0.46, to: 0.66, src: "ai-malevich-gallery", layout: "card", side: "right", tilt: 2.0, caption: "Russian Avant-Garde" },
    { kind: "video", beat: "unit9", from: 0.66, to: 0.98, src: "vid-suprematism-motion" },

    // ── Beat 4: malevich (~14.5s) -> 5 rapid cuts (~2.8s each) ──
    { kind: "person", beat: "malevich", from: 0.02, to: 0.26, name: "Kazimir Malevich", role: "Founder of Suprematism · 1879–1935", photo: "kazimir-malevich" },
    { kind: "number", beat: "malevich", from: 0.26, to: 0.44, value: 1915, format: "plain", label: "PETROGRAD · ZERO GRAVITY", sub: "The birth of Suprematism", accent: true },
    { kind: "photo", beat: "malevich", from: 0.44, to: 0.68, src: "malevich-black-square", layout: "card", side: "right", tilt: 2.0, caption: "Black Square · 1915" },
    { kind: "photo", beat: "malevich", from: 0.68, to: 0.98, src: "ai-malevich-gallery", layout: "full", focus: [0.5, 0.45] },

    // ── Beat 5: suprematism (~16s) -> 5 rapid cuts (~3s each) ──
    { kind: "video", beat: "suprematism", from: 0.00, to: 0.34, src: "vid-suprematism-motion" },
    { kind: "photo", beat: "suprematism", from: 0.34, to: 0.56, src: "malevich-suprematism", layout: "card", side: "left", tilt: -2.4, caption: "Suprematist Composition" },
    { kind: "stamp", beat: "suprematism", from: 0.56, to: 0.72, text: "ZERO-G", sub: "PURE FLOATING GEOMETRY" },
    { kind: "photo", beat: "suprematism", from: 0.72, to: 0.98, src: "malevich-dynamic-suprematism", layout: "card", side: "right", tilt: 2.2, caption: "Dynamic Suprematism" },

    // ── Beat 6: arkhitekton (~19s) -> 5 rapid cuts (~3.5s each) ──
    { kind: "video", beat: "arkhitekton", from: 0.00, to: 0.36, src: "vid-arkhitekton-extrude" },
    { kind: "photo", beat: "arkhitekton", from: 0.36, to: 0.62, src: "malevich-architekton-alpha", layout: "card", side: "right", tilt: 1.8, grade: "warm", caption: "Architekton Alpha · 1920" },
    { kind: "stamp", beat: "arkhitekton", from: 0.62, to: 0.78, text: "NO SITE", sub: "NO DOORS · NO SCALE · NO FUNCTION" },
    { kind: "video", beat: "arkhitekton", from: 0.78, to: 0.98, src: "vid-arkhitekton-extrude" },

    // ── Beat 7: brief (~15s) -> 5 rapid cuts (~3s each) ──
    { kind: "number", beat: "brief", from: 0.02, to: 0.24, value: 1977, format: "plain", label: "AA DIPLOMA PRIZE", sub: "Breakthrough Unit 9 project", accent: true },
    { kind: "photo", beat: "brief", from: 0.24, to: 0.48, src: "hungerford-bridge", layout: "card", side: "left", tilt: -2.0, grade: "warm", caption: "Hungerford Bridge" },
    { kind: "video", beat: "brief", from: 0.48, to: 0.98, src: "vid-tektonik-assemble" },

    // ── Beat 8: hotel (~18s) -> 5 rapid cuts (~3.5s each) ──
    { kind: "number", beat: "hotel", from: 0.02, to: 0.24, value: 14, suffix: " levels", label: "HORIZONTAL SKYSCRAPER", sub: "Hotel & club · River Thames", accent: true },
    { kind: "photo", beat: "hotel", from: 0.24, to: 0.52, src: "ai-thames-tektonik", layout: "full", focus: [0.5, 0.45] },
    { kind: "photo", beat: "hotel", from: 0.52, to: 0.74, src: "ai-tictic-section", layout: "card", side: "right", tilt: 1.8, caption: "14-Level Bridge Section" },
    { kind: "video", beat: "hotel", from: 0.74, to: 0.99, src: "vid-thames-finale" },

    // ── Beat 9: tictic (~20.5s) -> 6 rapid cuts (~3.2s each) ──
    { kind: "photo", beat: "tictic", from: 0.04, to: 0.26, src: "ai-tictic-section", layout: "full", focus: [0.5, 0.48] },
    { kind: "video", beat: "tictic", from: 0.26, to: 0.50, src: "vid-tektonik-assemble" },
    { kind: "stamp", beat: "tictic", from: 0.50, to: 0.68, text: "TIC-TIC", sub: "SLABS MUTATE TO FIT PROGRAMME" },
    { kind: "photo", beat: "tictic", from: 0.68, to: 0.86, src: "ai-thames-tektonik", layout: "card", side: "left", tilt: -2.0, caption: "Hotel, Club & Crossings" },

    // ── Beat 10: painting (~18.3s) -> 5 rapid cuts (~3.5s each) ──
    { kind: "photo", beat: "painting", from: 0.02, to: 0.26, src: "ai-aa-studio", layout: "full", focus: [0.5, 0.5] },
    { kind: "stamp", beat: "painting", from: 0.26, to: 0.42, text: "PAINTED", sub: "NO TRADITIONAL BLUEPRINTS" },
    { kind: "video", beat: "painting", from: 0.42, to: 0.74, src: "vid-acrylic-explode" },
    { kind: "photo", beat: "painting", from: 0.74, to: 0.98, src: "malevichs-tektonik-painting", layout: "card", side: "right", tilt: 1.6, caption: "Malevich's Tektonik", focus: [0.5, 0.46] },

    // ── Beat 11: canvas (~19.3s) -> 5 rapid cuts (~3.6s each) ──
    { kind: "photo", beat: "canvas", from: 0.02, to: 0.34, src: "malevichs-tektonik-painting", layout: "card", side: "left", tilt: -1.2, caption: "Malevich's Tektonik", focus: [0.5, 0.35] },
    { kind: "video", beat: "canvas", from: 0.34, to: 0.68, src: "vid-acrylic-explode" },
    { kind: "photo", beat: "canvas", from: 0.68, to: 0.98, src: "malevichs-tektonik-painting", layout: "card", side: "right", tilt: 1.4, caption: "Acrylic on Card · 1976", focus: [0.5, 0.65] },

    // ── Beat 12: orbit (~13.2s) -> 4 rapid cuts (~3.2s each) ──
    { kind: "person", beat: "orbit", from: 0.02, to: 0.28, name: "Rem Koolhaas", role: "AA Graduation · 1977", photo: "rem-koolhaas" },
    { kind: "photo", beat: "orbit", from: 0.28, to: 0.56, src: "ai-planet-orbit", layout: "card", side: "right", tilt: 2.0, caption: "Her Own Orbit" },
    { kind: "quote", beat: "orbit", from: 0.56, to: 0.96, text: "A planet in her own orbit.", by: "Rem Koolhaas · 1977" },

    // ── Beat 13: deg89 (~18.8s) -> 6 rapid cuts (~3s each) ──
    { kind: "person", beat: "deg89", from: 0.02, to: 0.22, name: "Elia Zenghelis", role: "AA Diploma Unit 9 Tutor", photo: "elia-zenghelis" },
    { kind: "number", beat: "deg89", from: 0.22, to: 0.44, value: 89, suffix: "°", label: "NO RIGHT ANGLES", sub: "Elia Zenghelis · AA Unit 9", accent: true },
    { kind: "video", beat: "deg89", from: 0.44, to: 0.74, src: "vid-89-shatter" },
    { kind: "photo", beat: "deg89", from: 0.74, to: 0.98, src: "ai-89-explosion", layout: "card", side: "right", tilt: 2.0, caption: "The 89° Explosion" },

    // ── Beat 14: staircase (~18s) -> 5 rapid cuts (~3.4s each) ──
    { kind: "photo", beat: "staircase", from: 0.02, to: 0.30, src: "ai-staircase-ceiling", layout: "full", focus: [0.52, 0.48] },
    { kind: "person", beat: "staircase", from: 0.30, to: 0.54, name: "Elia Zenghelis", role: "On Zaha's Staircases", photo: "elia-zenghelis" },
    { kind: "photo", beat: "staircase", from: 0.54, to: 0.72, src: "ai-staircase-ceiling", layout: "card", side: "left", tilt: -2.0, caption: "Acute Headroom" },
    { kind: "quote", beat: "staircase", from: 0.72, to: 0.98, text: "We could fix the joinery later. She was right.", by: "Elia Zenghelis" },

    // ── Beat 15: paper (~20.6s) -> 6 rapid cuts (~3.3s each) ──
    { kind: "photo", beat: "paper", from: 0.02, to: 0.24, src: "zaha-hadid-young", layout: "card", side: "right", tilt: 2.0, grade: "mono", caption: "London Studio · 1980s", focus: [0.5, 0.22] },
    { kind: "photo", beat: "paper", from: 0.24, to: 0.48, src: "zaha-hadid-hermitage", layout: "card", side: "left", tilt: -2.0, caption: "Paintings & Models" },
    { kind: "stamp", beat: "paper", from: 0.48, to: 0.68, text: "UNBUILT", sub: "16 YEARS BEFORE HER FIRST BUILDING" },
    { kind: "photo", beat: "paper", from: 0.68, to: 0.98, src: "ai-paper-to-concrete", layout: "full", focus: [0.35, 0.5] },

    // ── Beat 16: vitra (~19.5s) -> 5 rapid cuts (~3.6s each) ──
    { kind: "photo", beat: "vitra", from: 0.02, to: 0.26, src: "ai-paper-to-concrete", layout: "card", side: "left", tilt: -1.8, caption: "From Paper to Concrete" },
    { kind: "video", beat: "vitra", from: 0.26, to: 0.60, src: "vid-vitra-concrete" },
    { kind: "photo", beat: "vitra", from: 0.60, to: 0.82, src: "vitra-fire-station", layout: "full", focus: [0.46, 0.44] },
    { kind: "stamp", beat: "vitra", from: 0.82, to: 0.98, text: "BUILT!", sub: "VITRA FIRE STATION · 1993" },

    // ── Beat 17: pritzker (~19.1s) -> 5 rapid cuts (~3.6s each) ──
    { kind: "number", beat: "pritzker", from: 0.02, to: 0.24, value: 2004, format: "plain", label: "FIRST WOMAN · PRITZKER PRIZE", sub: "Architecture's highest honor", accent: true },
    { kind: "photo", beat: "pritzker", from: 0.24, to: 0.48, src: "heydar-aliyev-center", layout: "card", side: "left", tilt: -2.0, caption: "Heydar Aliyev Center" },
    { kind: "photo", beat: "pritzker", from: 0.48, to: 0.72, src: "zaha-antwerp", layout: "card", side: "right", tilt: 2.0, caption: "Antwerp Port House" },
    { kind: "video", beat: "pritzker", from: 0.72, to: 0.98, src: "vid-thames-finale" },

    // ── Beat 18: coda (~14.6s) -> 4 rapid cuts (~3.4s each) ──
    { kind: "video", beat: "coda", from: 0.00, to: 0.36, src: "vid-thames-finale" },
    { kind: "person", beat: "coda", from: 0.36, to: 0.62, name: "Dame Zaha Hadid", role: "1950–2016 · Pritzker Laureate", photo: "zaha-hadid-young" },
    { kind: "quote", beat: "coda", from: 0.62, to: 0.98, text: "Through painting, we discover more than anticipated.", by: "Zaha Hadid" },
  ],
};
