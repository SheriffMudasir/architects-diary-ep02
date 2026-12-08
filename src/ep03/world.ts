// Storyboard for Episode 03 — "Palm Jumeirah: The Island Made of Sea Sand"
// All animation is driven by beatClock(tl, t) so it stays locked to narration timing.
import { ease, easeOut, Item, lerp } from "../iso/engine";
import { beatClock, makeCamAt, Shot } from "../shared/camera";
import { Timeline } from "../shared/timeline";
import { Tag, World } from "../shared/types";
import { grainCompare, oceanPlate, palmIsland, vibroCutaway } from "./models";

const SHOTS: Record<string, Shot> = {
  hook: { yaw: 0.32, scale: 2.35, target: [0, 8, 6], drift: 0.04, zoom: 0.012 },
  why: { yaw: 0.65, scale: 2.25, target: [0, -8, 4], drift: 0.03 },
  desert: { yaw: 0.78, scale: 3.45, target: [0, 0, 12], drift: 0.025 },
  rainbow: { yaw: 0.42, scale: 2.55, target: [-18, 6, 18], drift: -0.03 },
  breakwater: { yaw: 0.22, scale: 2.2, target: [0, -10, 8], drift: 0.04 },
  quake: { yaw: 0.48, scale: 3.35, target: [0, 4, 4], drift: 0.025 },
  stagnant: { yaw: 0.58, scale: 2.3, target: [0, -14, 6], drift: 0.02 },
  gaps: { yaw: 0.48, scale: 2.35, target: [0, -18, 6], drift: -0.025, zoom: 0.01 },
  villas: { yaw: 0.28, scale: 2.45, target: [0, -8, 12], drift: 0.035 },
  sky: { yaw: 0.72, scale: 2.15, target: [0, -6, 8], drift: 0.04 },
  erosion: { yaw: -0.22, scale: 2.35, target: [26, 4, 8], drift: 0.025 },
  outro: { yaw: 0.2, scale: 1.38, target: [-125, -14, 8], drift: 0.02, zoom: -0.004 },
};

export const camAt = makeCamAt(SHOTS);

export const worldAt = (tl: Timeline, t: number): World => {
  const { fr, since } = beatClock(tl, t);
  const items: Item[] = [];
  const tags: Tag[] = [];

  // =========================================================================
  // BEAT 3: DESERT vs SEABED SAND (schematic grain comparison)
  // =========================================================================
  if (since("desert") && !since("rainbow")) {
    const p = easeOut(fr("desert", 0.05, 0.75));
    items.push(...oceanPlate({ opacity: 0.45, mainland: 0 }));
    items.push(...grainCompare({ progress: p, opacity: 1, time: t }));
    tags.push(
      {
        key: "des-grain",
        text: "DESERT SAND · SMOOTH",
        at: [-58, 0, 38],
        opacity: fr("desert", 0.08, 0.25) * (1 - fr("desert", 0.46, 0.52)),
        tone: "accent",
        align: "right",
      },
      {
        key: "sea-grain",
        text: "SEABED SAND · ANGULAR",
        at: [58, 0, 38],
        opacity: fr("desert", 0.22, 0.4) * (1 - fr("desert", 0.46, 0.52)),
        tone: "ink",
        align: "left",
      },
      {
        key: "schem-g",
        text: "SCHEMATIC · NOT TO SCALE",
        at: [0, 48, 4],
        opacity: fr("desert", 0.15, 0.3) * (1 - fr("desert", 0.46, 0.52)),
        tone: "paper",
      },
    );
    return { items, tags };
  }

  // =========================================================================
  // BEAT 6: VIBRO-COMPACTION CUTAWAY (200,000 holes, 12 m deep)
  // =========================================================================
  if (since("quake") && !since("stagnant")) {
    const p = easeOut(fr("quake", 0.08, 0.85));
    items.push(...oceanPlate({ opacity: 0.55, mainland: 0 }));
    items.push(...vibroCutaway({ progress: p, opacity: 1, time: t }));
    tags.push(
      {
        key: "vib-title",
        text: "VIBRO-COMPACTION · 12 M DEEP",
        at: [0, 0, 56],
        opacity: fr("quake", 0.08, 0.22) * (1 - fr("quake", 0.44, 0.48)),
        tone: "accent",
      },
      {
        key: "vib-schem",
        text: "SCHEMATIC · NOT TO SCALE",
        at: [0, 56, -24],
        opacity: fr("quake", 0.18, 0.32) * (1 - fr("quake", 0.44, 0.48)),
        tone: "paper",
      },
    );
    return { items, tags };
  }

  // =========================================================================
  // ALL OTHER BEATS: FULL ISOMETRIC PALM JUMEIRAH WORLD
  // =========================================================================
  let trunk = 1;
  let fronds = 1;
  let breakwater = 1;
  let gapCut = 0;
  let tidalFlow = 0;
  let dredging = 0;
  let gps = 0;
  let buildings = 0;
  let monorail = 0;
  let compareCircle = 0;
  let stagnant = 0;
  let erosion = 0;
  let jebelAli = 0;

  if (!since("why")) {
    // Beat 1 (hook): Palm rises from the sea after the opening aerial photo
    trunk = easeOut(fr("hook", 0.28, 0.62));
    fronds = easeOut(fr("hook", 0.4, 0.78));
    breakwater = easeOut(fr("hook", 0.34, 0.76));
    buildings = easeOut(fr("hook", 0.65, 0.96));
    gapCut = 1;
    tags.push({
      key: "hook-pj",
      text: "PALM JUMEIRAH · DUBAI",
      at: [0, -14, 34],
      opacity: fr("hook", 0.48, 0.65),
      tone: "paper",
    });
  } else if (!since("desert")) {
    // Beat 2 (why): Circle perimeter vs 17 fronds coastline multiplier
    compareCircle = easeOut(fr("why", 0.08, 0.42));
    trunk = easeOut(fr("why", 0.35, 0.65));
    fronds = easeOut(fr("why", 0.45, 0.92));
    breakwater = 0;
    tags.push(
      {
        key: "circ-tag",
        text: "CIRCLE · MIN SHORELINE",
        at: [-78, -50, 12],
        opacity: fr("why", 0.18, 0.35) * (1 - fr("why", 0.65, 0.8)),
        tone: "accent",
      },
      {
        key: "frond-tag",
        text: "17 FRONDS · ≈2× COASTLINE",
        at: [0, -14, 24],
        opacity: fr("why", 0.58, 0.76),
        tone: "ink",
      },
    );
  } else if (!since("breakwater")) {
    // Beat 4 (rainbow): Dredger rainbowing sand onto growing fronds + GPS satellite
    breakwater = 0.65;
    trunk = 1;
    fronds = lerp(0.28, 0.92, easeOut(fr("rainbow", 0.05, 0.92)));
    dredging = easeOut(fr("rainbow", 0.05, 0.3));
    gps = easeOut(fr("rainbow", 0.38, 0.72));
    tags.push(
      {
        key: "rain-tag",
        text: "RAINBOWING · 11 KM OFFSHORE",
        at: [-86, 56, 26],
        opacity: fr("rainbow", 0.12, 0.28),
        tone: "accent",
      },
      {
        key: "gps-tag",
        text: "GPS SATELLITE GUIDANCE",
        at: [38, -28, 138],
        opacity: fr("rainbow", 0.5, 0.68),
        tone: "ink",
      },
    );
  } else if (!since("quake")) {
    // Beat 5 (breakwater): Quarry-rock crescent wraps the entire palm (continuous!)
    trunk = 1;
    fronds = 1;
    breakwater = lerp(0.65, 1, easeOut(fr("breakwater", 0.05, 0.55)));
    gapCut = 0;
    tags.push({
      key: "bw-tag",
      text: "QUARRY ROCK CRESCENT",
      at: [0, -144, 16],
      opacity: fr("breakwater", 0.12, 0.28) * (1 - fr("breakwater", 0.48, 0.54)),
      tone: "paper",
    });
  } else if (!since("gaps")) {
    // Beat 7 (stagnant): Sealed breakwater traps lagoon water
    trunk = 1;
    fronds = 1;
    breakwater = 1;
    gapCut = 0;
    stagnant = ease(fr("stagnant", 0.12, 0.65));
    tags.push({
      key: "stag-tag",
      text: "SOLID WALL · NO TIDES",
      at: [0, -142, 16],
      opacity: fr("stagnant", 0.15, 0.32) * (1 - fr("stagnant", 0.46, 0.52)),
      tone: "accent",
    });
  } else if (!since("villas")) {
    // Beat 8 (gaps): Two 100 m gaps cut right through the crescent + tidal flush!
    trunk = 1;
    fronds = 1;
    breakwater = 1;
    gapCut = ease(fr("gaps", 0.12, 0.52));
    stagnant = 1 - ease(fr("gaps", 0.45, 0.92));
    tidalFlow = easeOut(fr("gaps", 0.42, 0.95));
    tags.push(
      {
        key: "gap-w",
        text: "100 M TIDAL GAP",
        at: [-126, -54, 18],
        opacity: fr("gaps", 0.32, 0.52),
        tone: "accent",
        align: "right",
      },
      {
        key: "gap-e",
        text: "100 M TIDAL GAP",
        at: [126, -54, 18],
        opacity: fr("gaps", 0.38, 0.58),
        tone: "accent",
        align: "left",
      },
      {
        key: "flush-tag",
        text: "FULL FLUSH · EVERY 2 WEEKS",
        at: [0, 32, 16],
        opacity: fr("gaps", 0.65, 0.85),
        tone: "ink",
      },
    );
  } else if (!since("sky")) {
    // Beat 9 (villas): Micro-city rises — villas, Atlantis & Palm Monorail
    trunk = 1;
    fronds = 1;
    breakwater = 1;
    gapCut = 1;
    buildings = easeOut(fr("villas", 0.05, 0.55));
    monorail = easeOut(fr("villas", 0.48, 0.95));
    tags.push({
      key: "atl-tag",
      text: "ATLANTIS · 2008",
      at: [0, -140, 38],
      opacity: fr("villas", 0.1, 0.24) * (1 - fr("villas", 0.24, 0.28)),
      tone: "paper",
    });
  } else if (!since("erosion")) {
    // Beat 10 (sky): Panoramic satellite silhouette
    trunk = 1;
    fronds = 1;
    breakwater = 1;
    gapCut = 1;
    buildings = 1;
    monorail = 1;
    tags.push({
      key: "sky-tag",
      text: "READABLE ONLY FROM ABOVE",
      at: [0, -14, 34],
      opacity: fr("sky", 0.1, 0.28) * (1 - fr("sky", 0.46, 0.52)),
      tone: "paper",
    });
  } else if (!since("outro")) {
    // Beat 11 (erosion): 2024 beach replenishment + wave erosion
    trunk = 1;
    fronds = 1;
    breakwater = 1;
    gapCut = 1;
    buildings = 1;
    monorail = 1;
    erosion = easeOut(fr("erosion", 0.12, 0.65));
    tags.push({
      key: "ero-tag",
      text: "2024 BEACH NOURISHMENT",
      at: [110, 74, 26],
      opacity: fr("erosion", 0.18, 0.36) * (1 - fr("erosion", 0.48, 0.54)),
      tone: "accent",
    });
  } else {
    // Beat 12 (outro): Palm Jumeirah beside giant dashed ghost of Palm Jebel Ali (2× size)
    trunk = 1;
    fronds = 1;
    breakwater = 1;
    gapCut = 1;
    buildings = 1;
    monorail = 1;
    jebelAli = easeOut(fr("outro", 0.22, 0.68));
    tags.push(
      {
        key: "pj-out",
        text: "PALM JUMEIRAH",
        at: [0, -14, 34],
        opacity: fr("outro", 0.08, 0.22) * (1 - fr("outro", 0.64, 0.7)),
        tone: "paper",
      },
      {
        key: "pja-out",
        text: "PALM JEBEL ALI · 2× SIZE",
        at: [-275, -14, 24],
        opacity: fr("outro", 0.38, 0.58) * (1 - fr("outro", 0.64, 0.7)),
        tone: "accent",
      },
    );
  }

  items.push(...oceanPlate({ opacity: 1, mainland: 1, stagnant }));
  items.push(
    ...palmIsland({
      trunk,
      fronds,
      breakwater,
      gapCut,
      tidalFlow,
      dredging,
      gps,
      buildings,
      monorail,
      compareCircle,
      erosion,
      jebelAli,
      opacity: 1,
      time: t,
    }),
  );

  return { items, tags };
};
