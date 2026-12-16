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
    { sfx: "whoosh", beat: "bedford", offset: 0, volume: 0.32 },
    { sfx: "thud", beat: "malevich", offset: 0.35, volume: 0.45 },
    { sfx: "whoosh", beat: "brief", offset: 0.1, volume: 0.35 },
    { sfx: "tick", beat: "tictic", offset: 0.25, volume: 0.36 },
    { sfx: "thud", beat: "tictic", offset: 0.56, volume: 0.48 },
    { sfx: "whoosh", beat: "canvas", offset: 0.05, volume: 0.32 },
    { sfx: "swell", beat: "orbit", offset: 0.1, volume: 0.4 },
    { sfx: "thud", beat: "deg89", offset: 0.08, volume: 0.42 },
    { sfx: "thud", beat: "paper", offset: 0.52, volume: 0.48 },
    { sfx: "swell", beat: "vitra", offset: 0.05, volume: 0.44 },
    { sfx: "swell", beat: "pritzker", offset: 0.05, volume: 0.42 },
  ],
  inserts: [
    // Beat 1: Hook — Young Zaha portrait card, then her actual AA notebook quote
    { kind: "photo", beat: "hook", from: 0.04, to: 0.46, src: "zaha-hadid-young", layout: "card", side: "left", tilt: -2.2, grade: "mono", caption: "Zaha Hadid · London", focus: [0.5, 0.22] },
    { kind: "quote", beat: "hook", from: 0.48, to: 0.96, text: "One of the most boring lectures I've been to.", by: "Zaha Hadid · AA Notebook, 1976" },

    // Beat 2: Bedford Square — Real Georgian square photo + Zaha person card
    { kind: "photo", beat: "bedford", from: 0.05, to: 0.55, src: "bedford-square", layout: "card", side: "right", tilt: 2.0, grade: "warm", caption: "Bedford Square · AA" },
    { kind: "person", beat: "bedford", from: 0.50, to: 0.96, name: "Zaha Hadid", role: "AA Student · 1972–1977", photo: "zaha-hadid-young" },

    // Beat 3: Unit 9 — Both tutors stacked cleanly on left
    { kind: "person", beat: "unit9", from: 0.06, to: 0.96, name: "Rem Koolhaas", role: "Unit 9 Tutor · OMA Co-Founder", photo: "rem-koolhaas" },
    { kind: "person", beat: "unit9", from: 0.38, to: 0.96, name: "Elia Zenghelis", role: "Unit 9 Tutor · OMA Co-Founder", photo: "elia-zenghelis" },

    // Beat 4: Kazimir Malevich & Black Square (1915)
    { kind: "person", beat: "malevich", from: 0.04, to: 0.48, name: "Kazimir Malevich", role: "Founder of Suprematism · 1879–1935", photo: "kazimir-malevich" },
    { kind: "photo", beat: "malevich", from: 0.46, to: 0.98, src: "malevich-black-square", layout: "card", side: "right", tilt: 2.0, caption: "Black Square · 1915" },

    // Beat 5: Suprematist paintings (real Public Domain scans)
    { kind: "photo", beat: "suprematism", from: 0.04, to: 0.50, src: "malevich-suprematism", layout: "card", side: "left", tilt: -2.4, caption: "Suprematist Composition" },
    { kind: "photo", beat: "suprematism", from: 0.52, to: 0.98, src: "malevich-dynamic-suprematism", layout: "card", side: "right", tilt: 2.2, caption: "Dynamic Suprematism" },

    // Beat 6: Actual Architekton Alpha (1920) plaster model photo
    { kind: "photo", beat: "arkhitekton", from: 0.14, to: 0.95, src: "malevich-architekton-alpha", layout: "card", side: "right", tilt: 1.8, grade: "warm", caption: "Architekton Alpha · 1920" },

    // Beat 7: Real Hungerford Bridge photo over the Thames
    { kind: "photo", beat: "brief", from: 0.12, to: 0.94, src: "hungerford-bridge", layout: "card", side: "left", tilt: -2.0, grade: "warm", caption: "Hungerford Bridge" },

    // Beat 8: 14 levels big number, then bespoke AI risograph print full-bleed
    { kind: "number", beat: "hotel", from: 0.04, to: 0.42, value: 14, suffix: " levels", label: "HORIZONTAL SKYSCRAPER", sub: "Hotel & club · River Thames", accent: true },
    { kind: "photo", beat: "hotel", from: 0.44, to: 0.98, src: "ai-thames-tektonik", layout: "full", focus: [0.5, 0.45] },

    // Beat 9: 3D animated "tic-tic" cutaway + stamp impact
    { kind: "stamp", beat: "tictic", from: 0.54, to: 0.96, text: "TIC-TIC", sub: "SLABS MUTATE TO FIT PROGRAMME" },

    // Beat 10: AI studio desk editorial print
    { kind: "photo", beat: "painting", from: 0.08, to: 0.94, src: "ai-aa-studio", layout: "card", side: "left", tilt: -2.0, caption: "AA Studio Painting" },

    // Beat 11: Zaha Hadid's ACTUAL Malevich's Tektonik (1976-77) painting!
    { kind: "photo", beat: "canvas", from: 0.04, to: 0.96, src: "malevichs-tektonik-painting", layout: "card", side: "right", tilt: 1.2, caption: "Malevich's Tektonik", focus: [0.5, 0.46] },

    // Beat 12: Rem Koolhaas verdict
    { kind: "person", beat: "orbit", from: 0.04, to: 0.44, name: "Rem Koolhaas", role: "AA Graduation · 1977", photo: "rem-koolhaas" },
    { kind: "quote", beat: "orbit", from: 0.44, to: 0.96, text: "A planet in her own orbit.", by: "Rem Koolhaas · 1977" },

    // Beat 13: 89 degrees big number + AI 89-degree explosion print
    { kind: "number", beat: "deg89", from: 0.04, to: 0.44, value: 89, suffix: "°", label: "NO RIGHT ANGLES", sub: "Elia Zenghelis · AA Unit 9", accent: true },
    { kind: "photo", beat: "deg89", from: 0.46, to: 0.98, src: "ai-89-explosion", layout: "card", side: "right", tilt: 2.0, caption: "The 89° Explosion" },

    // Beat 14: Elia Zenghelis staircase quote
    { kind: "person", beat: "staircase", from: 0.04, to: 0.44, name: "Elia Zenghelis", role: "AA Diploma Unit 9 Tutor", photo: "elia-zenghelis" },
    { kind: "quote", beat: "staircase", from: 0.44, to: 0.96, text: "We could fix the joinery later. She was right.", by: "Elia Zenghelis" },

    // Beat 15: Paper Architect decade — Hermitage exhibition photo + UNBUILT stamp
    { kind: "photo", beat: "paper", from: 0.04, to: 0.50, src: "zaha-hadid-hermitage", layout: "card", side: "left", tilt: -2.0, caption: "Paintings & Models" },
    { kind: "stamp", beat: "paper", from: 0.52, to: 0.96, text: "UNBUILT", sub: "16 YEARS BEFORE HER FIRST BUILDING" },

    // Beat 16: Vitra Fire Station (1993) — 3D reveal into full-bleed real photo
    { kind: "photo", beat: "vitra", from: 0.16, to: 0.96, src: "vitra-fire-station", layout: "full", focus: [0.46, 0.44] },

    // Beat 17: Pritzker 2004 + Heydar Aliyev Staircase + Antwerp Port House
    { kind: "number", beat: "pritzker", from: 0.03, to: 0.36, value: 2004, format: "plain", label: "FIRST WOMAN · PRITZKER PRIZE", sub: "Architecture's highest honor", accent: true },
    { kind: "photo", beat: "pritzker", from: 0.38, to: 0.68, src: "heydar-aliyev-center", layout: "card", side: "left", tilt: -2.0, caption: "Heydar Aliyev Center" },
    { kind: "photo", beat: "pritzker", from: 0.70, to: 0.98, src: "zaha-antwerp", layout: "card", side: "right", tilt: 2.0, caption: "Antwerp Port House" },

    // Beat 18: Coda — Clean person card + Zaha's quote on painting
    { kind: "person", beat: "coda", from: 0.04, to: 0.46, name: "Dame Zaha Hadid", role: "1950–2016 · Pritzker Laureate", photo: "zaha-hadid-young" },
    { kind: "quote", beat: "coda", from: 0.50, to: 0.96, text: "Through painting, we discover more than anticipated.", by: "Zaha Hadid" },
  ],
};
