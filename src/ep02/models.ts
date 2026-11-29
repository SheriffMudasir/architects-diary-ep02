// Episode 02 custom isometric 3D architectural models:
// - draftingSheet(): ground blueprint grid with floorplan partitions
// - wireframeTower(): rapid AI-generated isometric building rising from a plan
// - masterMonument(): hero multi-slab architectural monument that splits apart
//   into Construction, Cost/QS, Interiors, and a thin Design slice, then
//   rebuilds into Master Builder 2.0 with 4 reclaimed pillars.
// - licenseAnchor(): heavy octagonal architectural seal plinth
// - aiNodeRing(): orbiting vermilion MCP/BIM nodes directed by a central core
import { box, close, ellipse, Item, lerp, mix, V3 } from "../iso/engine";
import { C } from "../theme";

/** Ground architectural drafting sheet with floorplan lines and grid ticks. */
export const draftingSheet = (size = 110, progress = 1, opacity = 1): Item[] => {
  const items: Item[] = [];
  if (opacity <= 0.01) return items;
  const h = size / 2;

  // Paper plate
  items.push({
    kind: "poly",
    ground: true,
    flat: true,
    pts: [
      [-h, -h, 0],
      [h, -h, 0],
      [h, h, 0],
      [-h, h, 0],
    ],
    fill: C.massTop,
    stroke: C.ink,
    sw: 1.6,
    opacity,
  });

  // Architectural grid lines
  const step = size / 6;
  for (let i = -2; i <= 2; i++) {
    const o = i * step;
    items.push({
      kind: "line",
      ground: true,
      pts: [
        [-h + 8, o, 0.2],
        [h - 8, o, 0.2],
      ],
      stroke: mix(C.inkSoft, C.paper, 0.45),
      sw: 0.8,
      progress,
      opacity: opacity * 0.7,
    });
    items.push({
      kind: "line",
      ground: true,
      pts: [
        [o, -h + 8, 0.2],
        [o, h - 8, 0.2],
      ],
      stroke: mix(C.inkSoft, C.paper, 0.45),
      sw: 0.8,
      progress,
      opacity: opacity * 0.7,
    });
  }

  // Interior floorplan walls (ink)
  const walls: [V3, V3][] = [
    [[-34, -34, 0.3], [34, -34, 0.3]],
    [[34, -34, 0.3], [34, 34, 0.3]],
    [[34, 34, 0.3], [-34, 34, 0.3]],
    [[-34, 34, 0.3], [-34, -34, 0.3]],
    [[-34, 0, 0.3], [14, 0, 0.3]],
    [[0, -34, 0.3], [0, 34, 0.3]],
    [[14, -18, 0.3], [14, 34, 0.3]],
  ];
  for (const [a, b] of walls) {
    items.push({
      kind: "line",
      ground: true,
      pts: [a, b],
      stroke: C.ink,
      sw: 2.0,
      progress,
      opacity,
    });
  }

  // Title block corner
  items.push({
    kind: "line",
    ground: true,
    pts: [
      [18, 38, 0.3],
      [h - 6, 38, 0.3],
      [h - 6, h - 6, 0.3],
      [18, h - 6, 0.3],
      [18, 38, 0.3],
    ],
    stroke: C.accent,
    sw: 1.4,
    progress,
    opacity,
  });

  return items;
};

/** Helper: crisp outlined architectural box with optional ghost wireframe mode. */
const archBlock = (
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  opts: {
    fill?: string;
    stroke?: string;
    ghost?: number;
    opacity?: number;
    bias?: number;
    floors?: number;
  } = {},
): Item[] => {
  const { fill = C.mass, stroke = C.ink, ghost = 0, opacity = 1, bias = 0, floors = 0 } = opts;
  if (opacity <= 0.01 || h <= 0.2) return [];
  const items: Item[] = [];
  const isGhost = ghost > 0.45;
  const col = ghost > 0.05 ? mix(stroke, C.accent, Math.min(1, ghost * 1.4)) : stroke;

  items.push(
    ...box(x, y, z, w, d, h, {
      fill,
      stroke: isGhost ? C.accent : mix(fill, C.ink, 0.35),
      sw: isGhost ? 1.5 : 0.9,
      opacity,
      fillOpacity: Math.max(0, 1 - ghost),
      dash: isGhost ? "5 4" : undefined,
      bias,
    }),
  );

  // Crisp top & vertical edge contours
  const top: V3[] = [
    [x, y, z + h],
    [x + w, y, z + h],
    [x + w, y + d, z + h],
    [x, y + d, z + h],
  ];
  const bot: V3[] = [
    [x, y, z],
    [x + w, y, z],
    [x + w, y + d, z],
    [x, y + d, z],
  ];
  items.push({
    kind: "line",
    pts: close(top),
    stroke: col,
    sw: isGhost ? 1.8 : 1.5,
    dash: isGhost ? "6 4" : undefined,
    opacity,
    bias: bias + 4,
  });
  for (let i = 0; i < 4; i++) {
    items.push({
      kind: "line",
      pts: [bot[i], top[i]],
      stroke: col,
      sw: isGhost ? 1.4 : 1.1,
      dash: isGhost ? "5 4" : undefined,
      opacity: opacity * 0.85,
      bias: bias + 3,
    });
  }

  // Optional horizontal floorplate lines
  if (floors > 1 && h > 10) {
    for (let f = 1; f < floors; f++) {
      const fz = z + (h * f) / floors;
      items.push({
        kind: "line",
        pts: [
          [x, y + d, fz],
          [x + w, y + d, fz],
          [x + w, y, fz],
        ],
        stroke: isGhost ? C.accent : mix(C.ink, fill, 0.55),
        sw: 0.9,
        dash: isGhost ? "4 4" : undefined,
        opacity: opacity * 0.75,
        bias: bias + 2,
      });
    }
  }
  return items;
};

/** Hyper-speed AI-generated building extruding from the drafting sheet (Act 1 & Act 3). */
export const aiTower = (
  cx: number,
  cy: number,
  opts: { rise?: number; ghost?: number; scale?: number; opacity?: number; seed?: number } = {},
): Item[] => {
  const { rise = 1, ghost = 0.85, scale = 1, opacity = 1, seed = 0 } = opts;
  if (opacity <= 0.01 || rise <= 0.01) return [];
  const items: Item[] = [];
  const s = scale;
  const h1 = (26 + (seed % 3) * 8) * s * Math.min(1, rise * 1.4);
  const h2 = (54 + ((seed * 7) % 4) * 10) * s * Math.max(0, Math.min(1, (rise - 0.15) * 1.35));
  const h3 = (22 + ((seed * 5) % 3) * 6) * s * Math.max(0, Math.min(1, (rise - 0.45) * 1.85));

  // Podium
  items.push(...archBlock(cx - 28 * s, cy - 28 * s, 0, 56 * s, 56 * s, h1, { fill: C.mass, ghost, opacity, floors: 2 }));
  // Mid shaft
  if (h2 > 0.5) {
    items.push(
      ...archBlock(cx - 18 * s, cy - 20 * s, h1, 36 * s, 40 * s, h2, {
        fill: C.massTop,
        ghost,
        opacity,
        floors: 5,
        bias: 8,
      }),
    );
  }
  // Crown / cantilever
  if (h3 > 0.5) {
    const ox = seed % 2 === 0 ? -12 * s : -22 * s;
    items.push(
      ...archBlock(cx + ox, cy - 14 * s, h1 + h2, 34 * s, 28 * s, h3, {
        fill: C.stone,
        ghost,
        opacity,
        floors: 2,
        bias: 16,
      }),
    );
  }
  return items;
};

/**
 * The Hero "Master Builder" Monument:
 * One solid architectural building composed of 4 separable slices:
 *   - Core / Design (center thin vertical spine)
 *   - Construction / Structure (west heavy timber-and-stone wing)
 *   - Cost / Quantity Surveying (south modular wing)
 *   - Interiors (east atrium wing)
 *
 * `split` (0..1) slides the 3 specialist wings outward, exposing the razor-thin DESIGN slice.
 * `designGhost` (0..1) turns the exposed DESIGN slice into a dashed vermilion wireframe.
 * `fadeSpecialists` (0..1) fades out the detached specialist blocks.
 */
export const masterMonument = (opts: {
  split?: number;
  designGhost?: number;
  fadeSpecialists?: number;
  opacity?: number;
} = {}): Item[] => {
  const { split = 0, designGhost = 0, fadeSpecialists = 0, opacity = 1 } = opts;
  if (opacity <= 0.01) return [];
  const items: Item[] = [];
  const specOp = opacity * (1 - fadeSpecialists);
  const d = split * 58;

  // Base site plinth
  items.push({
    kind: "poly",
    ground: true,
    flat: true,
    pts: [
      [-82, -82, 0],
      [82, -82, 0],
      [82, 82, 0],
      [-82, 82, 0],
    ],
    fill: C.site,
    stroke: mix(C.inkSoft, C.paper, 0.35),
    sw: 1.2,
    opacity,
  });

  // 1. Central DESIGN core (thin architectural spine: width 14, depth 56, height 88)
  items.push(
    ...archBlock(-7, -28, 0, 14, 56, 88, {
      fill: C.massTop,
      stroke: C.ink,
      ghost: designGhost,
      opacity,
      floors: 6,
      bias: 12,
    }),
  );

  // 2. CONSTRUCTION / STRUCTURE wing (west, -X)
  if (specOp > 0.02) {
    items.push(
      ...archBlock(-38 - d, -28, 0, 30, 56, 76, {
        fill: C.stone,
        stroke: C.ink,
        opacity: specOp,
        floors: 5,
        bias: 6,
      }),
    );
    // Structural rooftop frame
    items.push(
      ...archBlock(-34 - d, -20, 76, 22, 40, 10, {
        fill: C.wood,
        stroke: C.ink,
        opacity: specOp,
        bias: 14,
      }),
    );
  }

  // 3. INTERIORS wing (east, +X)
  if (specOp > 0.02) {
    items.push(
      ...archBlock(8 + d, -28, 0, 30, 56, 68, {
        fill: C.mass,
        stroke: C.ink,
        opacity: specOp,
        floors: 4,
        bias: 8,
      }),
    );
    // Warm timber interior atrium skylight
    items.push(
      ...archBlock(13 + d, -16, 68, 20, 32, 8, {
        fill: C.woodTop,
        stroke: C.ink,
        opacity: specOp,
        bias: 15,
      }),
    );
  }

  // 4. COST / QUANTITY SURVEYING wing (front/south, +Y)
  if (specOp > 0.02) {
    items.push(
      ...archBlock(-28, 29 + d * 0.85, 0, 56, 24, 42, {
        fill: C.bowl,
        stroke: C.ink,
        opacity: specOp,
        floors: 3,
        bias: 20,
      }),
    );
  }

  // Dashed guide rails showing where the slices pulled apart
  if (split > 0.05 && specOp > 0.05) {
    const rails: [V3, V3][] = [
      [[-8, 0, 2], [-8 - d, 0, 2]],
      [[8, 0, 2], [8 + d, 0, 2]],
      [[0, 28, 2], [0, 28 + d * 0.85, 2]],
    ];
    for (const [a, b] of rails) {
      items.push({
        kind: "line",
        ground: true,
        pts: [a, b],
        stroke: C.accent,
        sw: 1.5,
        dash: "5 5",
        opacity: specOp * Math.min(1, split * 2),
      });
    }
  }

  return items;
};

/** Heavy octagonal architectural License Stamp / Structural Anchor locking the core (Act 3). */
export const licenseAnchor = (progress = 1, opacity = 1): Item[] => {
  if (opacity <= 0.01 || progress <= 0.01) return [];
  const items: Item[] = [];
  const rOuter = lerp(74, 52, progress);
  const rInner = lerp(60, 42, progress);

  items.push({
    kind: "poly",
    ground: true,
    flat: true,
    pts: ellipse(rOuter, rOuter, 0.6, 8, 0, 0, Math.PI / 8),
    fill: C.accent,
    fillOpacity: 0.14 * progress,
    stroke: C.accent,
    sw: 2.6,
    opacity,
  });
  items.push({
    kind: "line",
    ground: true,
    pts: close(ellipse(rInner, rInner, 0.8, 8, 0, 0, Math.PI / 8)),
    stroke: C.accent,
    sw: 1.6,
    dash: "6 4",
    opacity,
  });
  return items;
};

/**
 * Master Builder 2.0: The central human/architect core with 4 reclaimed architectural
 * pillars snapping back into place one by one:
 *   p1 (0..1): Outcomes / Strategy (west timber-and-stone wing)
 *   p2 (0..1): Business of Building / Equity (front/south solid plinth wing)
 *   p3 (0..1): AI & Tech Orchestration (east high-tech glass/wireframe-framed wing)
 *   p4 (0..1): Diversification / Systems (crowning rooftop pavilion + rear annex)
 */
export const masterBuilder2 = (opts: {
  p1?: number;
  p2?: number;
  p3?: number;
  p4?: number;
  opacity?: number;
} = {}): Item[] => {
  const { p1 = 0, p2 = 0, p3 = 0, p4 = 0, opacity = 1 } = opts;
  if (opacity <= 0.01) return [];
  const items: Item[] = [];

  // Plaza base
  items.push({
    kind: "poly",
    ground: true,
    flat: true,
    pts: [
      [-86, -86, 0],
      [86, -86, 0],
      [86, 86, 0],
      [-86, 86, 0],
    ],
    fill: C.site,
    stroke: C.inkSoft,
    sw: 1.2,
    opacity,
  });

  // Solid Architect Core (re-solidified from the thin wireframe slice!)
  items.push(
    ...archBlock(-12, -24, 0, 24, 48, 92, {
      fill: C.massTop,
      stroke: C.ink,
      opacity,
      floors: 6,
      bias: 12,
    }),
  );

  // Pillar 1: OUTCOMES (snaps in from -X)
  if (p1 > 0.01) {
    const off = (1 - p1) * 62;
    items.push(
      ...archBlock(-44 - off, -24, 0, 31, 48, 72, {
        fill: C.stone,
        stroke: C.ink,
        opacity: opacity * Math.min(1, p1 * 2),
        floors: 5,
        bias: 8,
      }),
    );
    // Vermilion structural joint
    items.push({
      kind: "line",
      pts: [
        [-13 - off * 0.5, 24, 0],
        [-13 - off * 0.5, 24, 72],
      ],
      stroke: C.accent,
      sw: 2.6,
      opacity: opacity * p1,
      bias: 22,
    });
  }

  // Pillar 2: BUSINESS OF BUILDING (snaps in from +Y)
  if (p2 > 0.01) {
    const off = (1 - p2) * 58;
    items.push(
      ...archBlock(-36, 25 + off, 0, 72, 26, 48, {
        fill: C.wood,
        stroke: C.ink,
        opacity: opacity * Math.min(1, p2 * 2),
        floors: 3,
        bias: 26,
      }),
    );
    items.push(
      ...archBlock(-28, 29 + off, 48, 56, 18, 8, {
        fill: C.woodTop,
        stroke: C.ink,
        opacity: opacity * Math.min(1, p2 * 2),
        bias: 28,
      }),
    );
  }

  // Pillar 3: AI ORCHESTRATION (snaps in from +X)
  if (p3 > 0.01) {
    const off = (1 - p3) * 62;
    items.push(
      ...archBlock(13 + off, -24, 0, 31, 48, 80, {
        fill: C.mass,
        stroke: C.ink,
        opacity: opacity * Math.min(1, p3 * 2),
        floors: 6,
        bias: 10,
      }),
    );
    // Vermilion wireframe crown on the tech wing
    items.push(
      ...archBlock(16 + off, -18, 80, 24, 36, 14, {
        fill: C.massTop,
        ghost: 0.7,
        opacity: opacity * Math.min(1, p3 * 2),
        bias: 18,
      }),
    );
  }

  // Pillar 4: DIVERSIFICATION (crowning pavilion + rear annex descending from +Z)
  if (p4 > 0.01) {
    const drop = (1 - p4) * 55;
    // Rear studio wing (-Y)
    items.push(
      ...archBlock(-34, -50 - drop * 0.5, 0, 68, 25, 58, {
        fill: C.bowl,
        stroke: C.ink,
        opacity: opacity * Math.min(1, p4 * 2),
        floors: 4,
        bias: 2,
      }),
    );
    // Unifying Master Builder 2.0 sky-bridge crown
    items.push(
      ...archBlock(-32, -16, 92 + drop, 64, 32, 16, {
        fill: C.massTop,
        stroke: C.ink,
        opacity: opacity * Math.min(1, p4 * 2),
        bias: 35,
      }),
    );
    // Vermilion beacon roof trim
    items.push({
      kind: "line",
      pts: close([
        [-32, -16, 108 + drop],
        [32, -16, 108 + drop],
        [32, 16, 108 + drop],
        [-32, 16, 108 + drop],
      ]),
      stroke: C.accent,
      sw: 2.6,
      opacity: opacity * p4,
      bias: 40,
    });
  }

  return items;
};

/** Orbiting MCP / BIM nodes directed by the central human architect beacon (Act 4, Move 3). */
export const aiNodeRing = (t: number, opacity = 1): Item[] => {
  if (opacity <= 0.01) return [];
  const items: Item[] = [];
  const center: V3 = [0, 0, 102];

  // Orbit ring
  items.push({
    kind: "line",
    pts: close(ellipse(64, 64, 96, 36, 0, 0)),
    stroke: C.accent,
    sw: 1.4,
    dash: "6 6",
    opacity: opacity * 0.65,
    bias: 50,
  });

  // 4 orbiting AI/BIM nodes
  for (let i = 0; i < 4; i++) {
    const a = t * 0.7 + (i * Math.PI) / 2;
    const nx = Math.cos(a) * 64;
    const ny = Math.sin(a) * 64;
    const nz = 96 + Math.sin(t * 1.4 + i) * 5;
    items.push({
      kind: "line",
      pts: [center, [nx, ny, nz]],
      stroke: C.accent,
      sw: 1.4,
      dash: "4 4",
      opacity: opacity * 0.85,
      bias: 52,
    });
    items.push({
      kind: "dot",
      p: [nx, ny, nz],
      r: 4.5,
      fill: C.accent,
      stroke: C.paper,
      sw: 1.5,
      opacity,
      bias: 55,
    });
  }

  // Central human director beacon
  items.push({
    kind: "dot",
    p: center,
    r: 6.5,
    fill: C.ink,
    stroke: C.accent,
    sw: 2.2,
    opacity,
    bias: 58,
  });

  return items;
};
