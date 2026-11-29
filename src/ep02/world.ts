// Storyboard for Episode 02 — "AI Is Coming for Architects. So What Exactly Is Our Job Now?"
// All animation is driven by beatClock(tl, t) so it stays locked to narration timing.
import { ease, easeOut, Item, lerp } from "../iso/engine";
import { crane, eixample, people } from "../iso/models";
import { beatClock, makeCamAt, Shot } from "../shared/camera";
import { Timeline } from "../shared/timeline";
import { Tag, World } from "../shared/types";
import { aiNodeRing, aiTower, draftingSheet, licenseAnchor, masterBuilder2, masterMonument } from "./models";

const SHOTS: Record<string, Shot> = {
  hook1: { yaw: 0.15, scale: 3.7, target: [0, 0, 42], drift: 0.05, zoom: 0.015 },
  hook2: { yaw: 0.42, scale: 3.3, target: [0, 0, 45], drift: 0.03 },
  master: { yaw: 0.25, scale: 3.7, target: [0, 0, 46], drift: 0.04 },
  sliced: { yaw: 0.2, scale: 2.65, target: [0, 4, 42], drift: 0.02 },
  sliver: { yaw: 0.35, scale: 3.9, target: [0, 0, 46], drift: -0.03 },
  truth1: { yaw: -0.2, scale: 2.75, target: [0, 0, 44], drift: 0.04 },
  truth2: { yaw: -0.05, scale: 2.55, target: [0, 0, 48], drift: 0.03 },
  turning: { yaw: 0.22, scale: 3.8, target: [0, 0, 44], drift: -0.02 },
  move1: { yaw: 0.32, scale: 3.45, target: [-16, 0, 46], drift: 0.025 },
  move2: { yaw: 0.15, scale: 3.35, target: [0, 14, 42], drift: -0.02 },
  move3: { yaw: -0.28, scale: 3.25, target: [12, 0, 56], drift: 0.04 },
  move4: { yaw: 0.22, scale: 3.05, target: [0, 0, 56], drift: 0.03 },
  outro: { yaw: 0.45, scale: 3.15, target: [0, 0, 54], drift: 0.05, zoom: -0.008 },
};

export const camAt = makeCamAt(SHOTS);

export const worldAt = (tl: Timeline, t: number): World => {
  const { fr, since } = beatClock(tl, t);
  const items: Item[] = [];
  const tags: Tag[] = [];

  // Subtle architectural city grid context around the central plot
  const cityOpacity = since("master") ? 0.42 : 0.28;
  items.push(
    ...eixample({
      radius: 2,
      opacity: cityOpacity,
      skip: (ix, iy) => Math.abs(ix) <= 1 && Math.abs(iy) <= 1,
    }),
  );

  // =========================================================================
  // ACT 1: HOOK (hook1, hook2) — Drafting sheet → hyper-speed AI 3D tower
  // =========================================================================
  if (!since("master")) {
    const sheetProg = ease(fr("hook1", 0.0, 0.28));
    const towerRise = easeOut(fr("hook1", 0.18, 0.72));
    const toSolid = since("hook2") ? ease(fr("hook2", 0.0, 0.45)) : 0;

    items.push(...draftingSheet(124, sheetProg, 1));
    items.push(
      ...aiTower(0, 0, {
        rise: since("hook2") ? 1 : towerRise,
        ghost: lerp(0.88, 0.2, toSolid),
        scale: 1.05,
        opacity: 1,
        seed: 2,
      }),
    );

    if (!since("hook2")) {
      tags.push({
        key: "prompt",
        text: "PROMPT → PLAN → 3D",
        at: [0, 0, 114],
        opacity: fr("hook1", 0.22, 0.34) * (1 - fr("hook1", 0.62, 0.68)),
        tone: "accent",
      });
    } else {
      tags.push({
        key: "centuries",
        text: "CENTURIES IN THE MAKING",
        at: [0, 0, 114],
        opacity: fr("hook2", 0.48, 0.62),
        tone: "paper",
      });
    }
    return { items, tags };
  }

  // =========================================================================
  // ACT 2: THE PROBLEM (master, sliced, sliver) — Master Builder sliced apart
  // =========================================================================
  if (!since("truth1")) {
    const split = !since("sliced")
      ? 0
      : !since("sliver")
        ? ease(fr("sliced", 0.12, 0.82))
        : 1;
    const designGhost = since("sliver") ? ease(fr("sliver", 0.25, 0.6)) : 0;
    const fadeSpecialists = since("sliver") ? ease(fr("sliver", 0.0, 0.35)) * 0.85 : 0;

    items.push(...masterMonument({ split, designGhost, fadeSpecialists, opacity: 1 }));
    items.push(...people(14, 0.8, 3, [-70, 70, 62, 78]));

    if (!since("sliced")) {
      tags.push({
        key: "mb",
        text: "THE MASTER BUILDER",
        at: [0, 0, 102],
        opacity: fr("master", 0.15, 0.3),
        tone: "paper",
      });
      tags.push({
        key: "all",
        text: "DESIGN · STRUCTURE · COST · BUILD",
        at: [0, 0, 0],
        opacity: fr("master", 0.5, 0.68),
        tone: "ink",
        dy: 46,
      });
    } else if (!since("sliver")) {
      tags.push({
        key: "con",
        text: "CONTRACTORS",
        at: [-82, 0, 92],
        opacity: fr("sliced", 0.28, 0.42),
        tone: "ink",
        align: "right",
      });
      tags.push({
        key: "qs",
        text: "COST · QS",
        at: [0, 88, 52],
        opacity: fr("sliced", 0.48, 0.62),
        tone: "ink",
      });
      tags.push({
        key: "int",
        text: "INTERIORS",
        at: [82, 0, 84],
        opacity: fr("sliced", 0.66, 0.8),
        tone: "ink",
        align: "left",
      });
      tags.push({
        key: "des",
        text: "DESIGN",
        at: [0, 0, 98],
        opacity: fr("sliced", 0.35, 0.5),
        tone: "accent",
      });
    } else {
      tags.push({
        key: "last",
        text: "THE LAST SLIVER · DESIGN",
        at: [0, 0, 100],
        opacity: fr("sliver", 0.08, 0.22) * (1 - fr("sliver", 0.42, 0.48)),
        tone: "accent",
      });
    }
    return { items, tags };
  }

  // =========================================================================
  // ACT 3: UNCOMFORTABLE TRUTH & TURNING POINT (truth1, truth2, turning)
  // =========================================================================
  if (!since("move1")) {
    const inTurning = since("turning");
    const aiFade = inTurning ? 1 - ease(fr("turning", 0.05, 0.35)) : 1;

    // Ground drafting sheet
    items.push(...draftingSheet(136, 1, 0.85));

    // Rapid-fire AI wireframe options surrounding the core during truth1 & truth2
    if (aiFade > 0.02) {
      const variants: [number, number, number, number][] = [
        [-64, -52, 0.05, 1],
        [62, -48, 0.22, 2],
        [-58, 54, 0.38, 3],
        [64, 52, 0.55, 4],
      ];
      for (const [vx, vy, delay, seed] of variants) {
        const localRise = since("truth2")
          ? 1
          : easeOut(fr("truth1", delay, Math.min(1, delay + 0.35)));
        items.push(
          ...aiTower(vx, vy, {
            rise: localRise,
            ghost: 0.92,
            scale: 0.68,
            opacity: aiFade * 0.85,
            seed,
          }),
        );
      }
    }

    // Central core: ghost wireframe during truth1/truth2, then solidifies with License Anchor in turning!
    const coreGhost = inTurning ? lerp(0.85, 0, ease(fr("turning", 0.08, 0.36))) : 0.85;
    items.push(
      ...masterMonument({
        split: 1,
        designGhost: coreGhost,
        fadeSpecialists: 1,
        opacity: 1,
      }),
    );

    if (inTurning) {
      const sealProg = easeOut(fr("turning", 0.12, 0.38));
      items.push(...licenseAnchor(sealProg, 1));
      items.push(...people(10, sealProg, 9, [-52, 52, 46, 62]));
      tags.push({
        key: "resp",
        text: "HUMAN ACCOUNTABILITY",
        at: [0, 0, 104],
        opacity: fr("turning", 0.12, 0.24) * (1 - fr("turning", 0.34, 0.4)),
        tone: "accent",
      });
    } else if (!since("truth2")) {
      tags.push({
        key: "gen",
        text: "INFINITE DRAWINGS",
        at: [0, 0, 104],
        opacity: fr("truth1", 0.3, 0.45),
        tone: "accent",
      });
    } else {
      tags.push({
        key: "hrs",
        text: "3 DAYS → 30 MINUTES",
        at: [0, 0, 104],
        opacity: fr("truth2", 0.12, 0.26) * (1 - fr("truth2", 0.52, 0.58)),
        tone: "accent",
      });
    }
    return { items, tags };
  }

  // =========================================================================
  // ACT 4 & 5: FOUR WAYS FORWARD + OUTRO (move1..move4, outro)
  // =========================================================================
  const p1 = !since("move2") ? easeOut(fr("move1", 0.38, 0.88)) : 1;
  const p2 = !since("move2") ? 0 : !since("move3") ? easeOut(fr("move2", 0.12, 0.78)) : 1;
  const p3 = !since("move3") ? 0 : !since("move4") ? easeOut(fr("move3", 0.12, 0.78)) : 1;
  const p4 = !since("move4") ? 0 : !since("outro") ? easeOut(fr("move4", 0.08, 0.52)) : 1;

  items.push(...masterBuilder2({ p1, p2, p3, p4, opacity: 1 }));
  items.push(...people(20, 0.9, 11, [-76, 76, 64, 82]));

  // Orbiting AI/BIM nodes during Move 3 (AI Orchestration) and faintly in Outro
  if (since("move3")) {
    const nodeOp = !since("move4")
      ? ease(fr("move3", 0.25, 0.55))
      : !since("outro")
        ? lerp(1, 0.25, fr("move4", 0, 0.4))
        : 0.35;
    items.push(...aiNodeRing(t, nodeOp));
  }

  // Construction crane during Move 2 (Business of Building) & Outro
  if (since("move2")) {
    const craneOp = !since("move3") ? ease(fr("move2", 0.2, 0.5)) : since("outro") ? 0.85 : 0.35;
    items.push(...crane(56, 48, { h: 118, jib: 46, angle: 2.3 + t * 0.07, opacity: craneOp }));
  }

  // Beat tags
  if (!since("move2")) {
    tags.push({
      key: "m1",
      text: "01 · SELL OUTCOMES",
      at: [-34, 0, 84],
      opacity: fr("move1", 0.45, 0.6),
      tone: "accent",
    });
  } else if (!since("move3")) {
    tags.push({
      key: "m2",
      text: "02 · BUSINESS OF BUILDING",
      at: [0, 44, 68],
      opacity: fr("move2", 0.22, 0.38),
      tone: "accent",
    });
  } else if (!since("move4")) {
    tags.push({
      key: "m3",
      text: "03 · DIRECT & VERIFY AI",
      at: [24, 0, 112],
      opacity: fr("move3", 0.25, 0.42),
      tone: "accent",
    });
  } else if (!since("outro")) {
    tags.push({
      key: "m4",
      text: "04 · DIVERSIFY",
      at: [0, 0, 118],
      opacity: fr("move4", 0.14, 0.28) * (1 - fr("move4", 0.46, 0.52)),
      tone: "accent",
    });
  } else {
    tags.push({
      key: "mb2",
      text: "MASTER BUILDER 2.0",
      at: [0, 0, 122],
      opacity: fr("outro", 0.12, 0.26) * (1 - fr("outro", 0.62, 0.68)),
      tone: "paper",
    });
  }

  return { items, tags };
};
