// Episode 02 — "AI Is Coming for Architects. So What Exactly Is Our Job Now?"
// Node-safe data file: read by Remotion AND by scripts/voice.mjs + scripts/music.mjs.
import type { Beat, EpisodeScript } from "../shared/types";

const beats: Beat[] = [
  {
    id: "hook1",
    act: "hook",
    label: "ARCHITECT'S DIARY · EPISODE 02",
    em: ["serious question", "minutes", "paying us"],
    text: "Architects, I have a serious question for you. If AI can design a building, produce architectural drawings and generate a 3D model in minutes, what exactly are clients still paying us for?",
  },
  {
    id: "hook2",
    act: "hook",
    label: "THE REAL THREAT",
    em: ["comments", "isn't", "centuries"],
    text: "I want your honest answer in the comments. Because I think the biggest threat to architecture isn't actually artificial intelligence. It's something we've been doing to ourselves for centuries.",
  },
  {
    id: "master",
    act: "problem",
    label: "ORIGIN · THE MASTER BUILDER",
    em: ["Master Builder", "One person"],
    text: "Think about it. For centuries, the architect was the Master Builder. One person understood the design, the structure, the materials, the cost and the construction.",
  },
  {
    id: "sliced",
    act: "problem",
    label: "SPECIALISATION · SLICED APART",
    em: ["specialised", "construction", "cost", "interiors"],
    text: "But gradually, the industry became specialised. Contractors took over construction. Quantity surveyors took over cost management. Interior designers took over interiors.",
  },
  {
    id: "sliver",
    act: "problem",
    label: "THE LAST SLIVER · DESIGN",
    em: ["one thing", "design", "irrelevant"],
    text: "And architects became increasingly identified with one thing: design. Now, AI is coming for that too. So, are we about to become irrelevant?",
  },
  {
    id: "truth1",
    act: "truth",
    label: "THE UNCOMFORTABLE TRUTH",
    em: ["exposing", "producing drawings"],
    text: "Here's where things get interesting. AI isn't necessarily replacing the architect. It's exposing how much of our professional value we've tied to producing drawings.",
  },
  {
    id: "truth2",
    act: "truth",
    label: "THE BILLING TRAP",
    em: ["three days", "thirty minutes", "bigger problem"],
    text: "Think about it. If a task that previously took you three days can now be completed in thirty minutes, should your client still be paying you for three days of work? And if you're charging only for the hours you spend drawing, you might have a much bigger problem than AI.",
  },
  {
    id: "turning",
    act: "turn",
    label: "GENERATION ≠ RESPONSIBILITY",
    em: ["responsibility", "regulations", "on site", "evolve"],
    text: "Because generating a building is not the same as taking responsibility for one. AI can suggest a design. But who understands the client's actual needs? Who navigates regulations, coordinates consultants, evaluates risks, makes decisions on site and takes professional responsibility when something goes wrong? That's where the architect's value must evolve.",
  },
  {
    id: "move1",
    act: "moves",
    label: "OPPORTUNITY 01 · OUTCOMES",
    em: ["stop selling drawings", "outcomes", "value creation"],
    text: "So, what should architects do? I think there are four major opportunities. First, stop selling drawings. Start selling outcomes. Feasibility, problem-solving, strategic design and value creation.",
  },
  {
    id: "move2",
    act: "moves",
    label: "OPPORTUNITY 02 · THE BUSINESS",
    em: ["business of building", "design-build", "development"],
    text: "Second, move closer to the business of building. Explore design-build, real estate development and property investment.",
  },
  {
    id: "move3",
    act: "moves",
    label: "OPPORTUNITY 03 · ORCHESTRATION",
    em: ["orchestrators", "direct", "verify"],
    text: "Third, become orchestrators of technology. Understand AI, BIM, computational design and automation. Don't just use these tools. Learn how to direct and verify them.",
  },
  {
    id: "move4",
    act: "moves",
    label: "OPPORTUNITY 04 · DIVERSIFY",
    em: ["diversify", "proptech", "expand"],
    text: "Fourth, diversify. Explore proptech, sustainable building consultancy, furniture and product design, architectural education and digital products. The goal is not to abandon architecture. It's to expand what being an architect can mean.",
  },
  {
    id: "outro",
    act: "outro",
    label: "MASTER BUILDER 2.0 · DEBATE",
    em: ["entire process", "reclaim", "Master Builders", "draftsmen"],
    text: "Maybe the future doesn't belong to the architect who can draw the fastest. Maybe it belongs to the architect who understands the entire process, makes better decisions and knows how to bring people, technology and buildings together. AI might actually give us an opportunity to reclaim some of the territory we've gradually lost. But here's my question: Are we training architects to become Master Builders again, or are we training them to become better draftsmen? Let me know what you think. And if you're an architecture student or a practising architect, I especially want to hear your perspective.",
  },
];

export const SCRIPT: EpisodeScript = {
  id: "ep02",
  number: 2,
  title: "AI Is Coming for Architects. So What Exactly Is Our Job Now?",
  beats,
  headlines: {
    hook: { lead: "AI is coming for architects.", accent: "What are we still paid for?" },
    problem: { lead: "We didn't lose our role to AI.", accent: "We sliced it away." },
    truth: { lead: "AI isn't replacing architects.", accent: "It's exposing hourly drafting." },
    turn: { lead: "Generating a building is easy.", accent: "Owning the risk isn't." },
    moves: { lead: "Reclaiming the role:", accent: "four ways forward." },
    outro: { lead: "Master Builder 2.0,", accent: "or better draftsman?" },
  },
  inserts: [
    { kind: "quote", beat: "hook1", from: 0.68, to: 1, text: "What are architects still paid for?", by: "Architect's Diary · Comment below" },
    { kind: "photo", beat: "sliver", from: 0.45, to: 1, src: "ai-wireframe", layout: "card", caption: "Prompt → 3D BIM", side: "right", focus: [0.5, 0.45] },
    { kind: "stamp", beat: "truth2", from: 0.58, to: 1, text: "HOURS ≠", sub: "VALUE · 3 DAYS → 30 MIN" },
    { kind: "photo", beat: "turning", from: 0.36, to: 0.76, src: "site-accountability", layout: "card", caption: "Site accountability", side: "left", focus: [0.45, 0.4] },
    { kind: "stamp", beat: "turning", from: 0.8, to: 1, text: "LICENSED", sub: "AI CANNOT STAMP A DRAWING" },
    { kind: "photo", beat: "move4", from: 0.5, to: 0.96, src: "master-builder-studio", layout: "card", caption: "Master Builder 2.0", side: "right", focus: [0.5, 0.45] },
    { kind: "quote", beat: "outro", from: 0.68, to: 1, text: "Master Builder, or better draftsman?", by: "Drop your take in the comments" },
  ],
  music: {
    style:
      "Minimalist architectural documentary score: warm felt piano, muted upright bass pulse, crisp pizzicato strings, subtle analog synth arpeggio for technology moments, soft cello swells. Key: D minor moving to F major. Tempo around 92 BPM. Thoughtful, modern, editorial — never cheesy tech-corporate.",
    sections: [
      { from: "hook1", to: "hook2", mood: "provocative and sharp: ticking muted pulse, sparse felt piano notes, subtle tension" },
      { from: "master", to: "sliver", mood: "reflective historical arc: warm cello enters, then strips back to a single exposed piano line as the slices pull away" },
      { from: "truth1", to: "truth2", mood: "sharp and analytical: rhythmic pizzicato and subtle analog pulse, building tension" },
      { from: "turning", mood: "grounded shift: deep warm bass and resonant piano chords, authoritative and human" },
      { from: "move1", to: "move4", mood: "constructive momentum: layered pizzicato, warm strings, confident forward motion as each pillar locks in" },
      { from: "outro", mood: "open and resonant: warm major resolution with a lingering final piano question, fading out cleanly" },
    ],
    dips: ["hook2", "truth2"],
  },
  sfx: [
    { sfx: "swell", beat: "hook1", offset: 0.8, volume: 0.28 },
    { sfx: "tick", beat: "sliced", offset: 1.2, volume: 0.35 },
    { sfx: "tick", beat: "move1", offset: 1.5, volume: 0.35 },
    { sfx: "tick", beat: "move2", offset: 0.5, volume: 0.35 },
    { sfx: "tick", beat: "move3", offset: 0.5, volume: 0.35 },
    { sfx: "tick", beat: "move4", offset: 0.5, volume: 0.35 },
    { sfx: "swell", beat: "outro", offset: 0.4, volume: 0.3 },
  ],
};
