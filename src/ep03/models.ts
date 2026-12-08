// Episode 03 custom isometric 3D architectural models for Palm Jumeirah:
// - oceanPlate(): architectural bathymetric sea plate + mainland Dubai edge
// - palmIsland(): full parameterized Palm Jumeirah (trunk, spine, 17 fronds,
//   crescent rock breakwater with animated 100 m tidal gaps, dredger rainbowing,
//   GPS satellite rays, stagnant lagoon + tidal flush currents, villas,
//   Atlantis arch, Palm Monorail, erosion waves, and Palm Jebel Ali ghost)
// - vibroCutaway(): schematic cross-section of a sand frond undergoing
//   12 m deep vibro-compaction with cranes & compaction grid (not to scale)
// - grainCompare(): schematic comparison of smooth desert sand vs angular marine sand
import { box, close, ellipse, Item, lerp, mix, Poly, V3 } from "../iso/engine";
import { crane } from "../iso/models";
import { C } from "../theme";

/** Centered box helper (engine.box uses corner x,y; cbox centers on cx,cy). */
const cbox = (
  cx: number,
  cy: number,
  z: number,
  w: number,
  d: number,
  h: number,
  style: Omit<Poly, "kind" | "pts">,
) => box(cx - w / 2, cy - d / 2, z, w, d, h, style);

// Local coastal palette tuned to ARCHITECT'S DIARY warm paper & ink aesthetic
const SEA_FILL = "#DCE6E8";
const SEA_DEEP = "#C8D8DC";
const SEA_STAGNANT = "#C8C6A2";
const SEA_FLOW = "#2D7FA3";
const SAND_TOP = "#EFE1C4";
const SAND_SIDE = "#C9B38A";
const ROCK_TOP = "#9E978C";
const ROCK_SIDE = "#746E65";
const ATLANTIS_FILL = "#E5B49C";

/** Helper: extruded 3D prism from a 2D closed polygon footprint [x, y][]. */
const prism = (
  pts2d: [number, number][],
  z0: number,
  h: number,
  topFill: string,
  sideFill: string,
  opts: { stroke?: string; sw?: number; opacity?: number; bias?: number; flatTop?: boolean } = {},
): Item[] => {
  const op = opts.opacity ?? 1;
  if (op <= 0.01 || h <= 0.05 || pts2d.length < 3) return [];
  const items: Item[] = [];
  const n = pts2d.length;
  const stroke = opts.stroke ?? C.ink;
  const sw = opts.sw ?? 1.1;
  const bias = opts.bias ?? 0;

  // Side walls
  for (let i = 0; i < n; i++) {
    const [x1, y1] = pts2d[i];
    const [x2, y2] = pts2d[(i + 1) % n];
    items.push({
      kind: "poly",
      pts: [
        [x1, y1, z0],
        [x2, y2, z0],
        [x2, y2, z0 + h],
        [x1, y1, z0 + h],
      ],
      fill: sideFill,
      stroke: mix(sideFill, C.ink, 0.35),
      sw: sw * 0.5,
      opacity: op,
      bias,
    });
  }

  // Top cap
  const topPts: V3[] = pts2d.map(([x, y]) => [x, y, z0 + h]);
  items.push({
    kind: "poly",
    flat: opts.flatTop ?? false,
    pts: topPts,
    fill: topFill,
    stroke,
    sw,
    opacity: op,
    bias: bias + 0.4,
  });

  return items;
};

/** Architectural sea plate with nautical grid & mainland Dubai shoreline strip. */
export const oceanPlate = (opts: { opacity?: number; mainland?: number; stagnant?: number } = {}): Item[] => {
  const op = opts.opacity ?? 1;
  if (op <= 0.01) return [];
  const items: Item[] = [];
  const R = 215;

  // Base sea square
  items.push({
    kind: "poly",
    ground: true,
    flat: true,
    pts: [
      [-R, -R, 0],
      [R, -R, 0],
      [R, R, 0],
      [-R, R, 0],
    ],
    fill: SEA_FILL,
    stroke: mix(C.inkSoft, SEA_FILL, 0.55),
    sw: 1.2,
    opacity: op,
  });

  // Subtle nautical coordinate grid
  for (let g = -160; g <= 160; g += 40) {
    items.push({
      kind: "line",
      ground: true,
      pts: [
        [-R + 12, g, 0.1],
        [R - 12, g, 0.1],
      ],
      stroke: SEA_DEEP,
      sw: 0.7,
      opacity: op * 0.65,
    });
    items.push({
      kind: "line",
      ground: true,
      pts: [
        [g, -R + 12, 0.1],
        [g, R - 12, 0.1],
      ],
      stroke: SEA_DEEP,
      sw: 0.7,
      opacity: op * 0.65,
    });
  }

  // Stagnant inner lagoon tint (inside the crescent radius)
  const stag = opts.stagnant ?? 0;
  if (stag > 0.01) {
    const ring = ellipse(114, 114, 0.25, 36, 0, -14);
    items.push({
      kind: "poly",
      ground: true,
      flat: true,
      pts: ring,
      fill: mix(SEA_FILL, SEA_STAGNANT, stag),
      opacity: op * stag * 0.9,
    });
    // Trapped stagnation eddy rings
    for (const [ex, ey, er] of [
      [-55, -24, 18],
      [56, -20, 17],
      [-34, -76, 15],
      [38, -72, 16],
    ] as [number, number, number][]) {
      items.push({
        kind: "line",
        ground: true,
        pts: close(ellipse(er, er * 0.7, 0.35, 18, ex, ey)),
        stroke: mix(C.inkSoft, "#8A7B40", 0.7),
        sw: 1.2,
        dash: "4 4",
        opacity: op * stag * 0.75,
      });
    }
  }

  // Mainland Dubai coastline along south edge (y = 148..215)
  const m = opts.mainland ?? 1;
  if (m > 0.01) {
    items.push(
      ...prism(
        [
          [-R, 148],
          [R, 148],
          [R, R],
          [-R, R],
        ],
        0,
        3.5,
        C.site,
        C.bowl,
        { stroke: C.inkSoft, sw: 1.0, opacity: op * m, flatTop: true },
      ),
    );
    // Low-poly Dubai Marina towers on mainland horizon
    const towers: [number, number, number, number, number][] = [
      [-132, 168, 16, 14, 42],
      [-108, 174, 18, 16, 56],
      [-82, 166, 15, 15, 34],
      [-58, 178, 16, 14, 48],
      [58, 174, 16, 14, 38],
      [86, 168, 18, 16, 52],
      [114, 176, 15, 14, 40],
      [138, 166, 16, 15, 30],
    ];
    for (const [tx, ty, tw, td, th] of towers) {
      items.push(
        ...cbox(tx, ty, 3.5, tw, td, th * m, {
          fill: C.city,
          stroke: C.inkSoft,
          sw: 0.9,
          opacity: op * m * 0.75,
        }),
      );
    }
  }

  return items;
};

/** Generate a single frond 2D polygon extending from the central spine. */
const frondPoly = (side: -1 | 1, idx: number, growth: number): [number, number][] => {
  // 8 paired fronds per side, spaced from y = 30 down to y = -68
  const baseY = 30 - idx * 13.5;
  // Palm crown profile: longest in the middle, shorter at top and bottom
  const profile = [0.68, 0.84, 0.96, 1.0, 0.96, 0.86, 0.72, 0.54][idx] ?? 0.7;
  const maxLen = 92 * profile * Math.max(0.05, growth);
  // Slight upward/outward fan curve like a real palm frond
  const curveAngle = (idx - 3.2) * 0.085;
  const halfW = 3.6;

  const segs = 5;
  const upper: [number, number][] = [];
  const lower: [number, number][] = [];
  for (let s = 0; s <= segs; s++) {
    const f = s / segs;
    const dist = 6 + f * maxLen;
    const bend = Math.sin(f * Math.PI * 0.65) * curveAngle * 42 + f * f * (idx < 3 ? 10 : -14);
    const x = side * dist;
    const y = baseY + bend;
    const w = halfW * (1 - f * 0.42);
    upper.push([x, y - w]);
    lower.push([x, y + w]);
  }
  return [...upper, ...lower.reverse()];
};

/** Generate an arc band polygon for a segment of the crescent breakwater. */
const arcPoly = (
  a0: number,
  a1: number,
  rIn: number,
  rOut: number,
  cx: number,
  cy: number,
  steps = 12,
): [number, number][] => {
  const outer: [number, number][] = [];
  const inner: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const a = lerp(a0, a1, i / steps);
    outer.push([cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut]);
    inner.push([cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn]);
  }
  return [...outer, ...inner.reverse()];
};

export type PalmOpts = {
  /** 0..1 growth of trunk + spine */
  trunk?: number;
  /** 0..1 growth of the 17 fronds */
  fronds?: number;
  /** 0..1 build progress of the outer crescent breakwater */
  breakwater?: number;
  /** 0..1 opens the two 100 m tidal gaps in the breakwater */
  gapCut?: number;
  /** 0..1 draws animated tidal flushing currents through the gaps */
  tidalFlow?: number;
  /** 0..1 draws the dredger ship & rainbowing sand spray arcs */
  dredging?: number;
  /** 0..1 draws overhead GPS satellite positioning beams */
  gps?: number;
  /** 0..1 rises villas, trunk towers & Atlantis resort */
  buildings?: number;
  /** 0..1 draws the Palm Monorail line & animated shuttle */
  monorail?: number;
  /** 0..1 draws the dashed ghost comparison circle (coastline geometry beat) */
  compareCircle?: number;
  /** 0..1 draws 2024 wave erosion + replenishment dredger */
  erosion?: number;
  /** 0..1 draws the giant dashed Palm Jebel Ali ghost beside it */
  jebelAli?: number;
  /** 0..1 overall opacity */
  opacity?: number;
  /** animation clock in seconds (for smooth waves/monorail/spray motion) */
  time?: number;
};

/** Parameterized isometric 3D Palm Jumeirah reconstruction. */
export const palmIsland = (opts: PalmOpts = {}): Item[] => {
  const op = opts.opacity ?? 1;
  if (op <= 0.01) return [];
  const items: Item[] = [];
  const cx = 0;
  const cy = -14;
  const t = opts.time ?? 0;

  const trunkP = opts.trunk ?? 1;
  const frondsP = opts.fronds ?? 1;
  const bwP = opts.breakwater ?? 1;
  const gapP = opts.gapCut ?? 0;
  const bldP = opts.buildings ?? 0;

  // -------------------------------------------------------------------------
  // 1. Optional ghost circle comparison ("A round island wastes shoreline")
  // -------------------------------------------------------------------------
  const circP = opts.compareCircle ?? 0;
  if (circP > 0.01) {
    const cRing = close(ellipse(78, 78, 5, 44, cx, cy));
    items.push({
      kind: "line",
      pts: cRing,
      stroke: C.accent,
      sw: 2.6,
      dash: "8 6",
      progress: circP,
      opacity: op * 0.9,
      bias: 12,
    });
    items.push({
      kind: "poly",
      flat: true,
      pts: ellipse(78, 78, 4.6, 44, cx, cy),
      fill: C.accent,
      fillOpacity: 0.07 * circP,
      opacity: op,
      bias: 2,
    });
  }

  // -------------------------------------------------------------------------
  // 2. Trunk + Central Spine (connecting mainland y=148 to crown tip y=-86)
  // -------------------------------------------------------------------------
  if (trunkP > 0.01) {
    // Gateway bridge from mainland (y=148 -> y=126)
    items.push(
      ...prism(
        [
          [-10, 148],
          [10, 148],
          [10, 126],
          [-10, 126],
        ],
        1.2,
        2.6,
        C.massTop,
        C.wall,
        { stroke: C.ink, sw: 1.0, opacity: op * Math.min(1, trunkP * 2), flatTop: true },
      ),
    );

    // Wide lower trunk (y=126 -> y=42)
    const trunkEnd = lerp(126, 42, Math.min(1, trunkP * 1.4));
    if (trunkEnd < 124) {
      items.push(
        ...prism(
          [
            [-16, 126],
            [16, 126],
            [14, trunkEnd],
            [-14, trunkEnd],
          ],
          0,
          4.2,
          SAND_TOP,
          SAND_SIDE,
          { stroke: C.ink, sw: 1.2, opacity: op, flatTop: true },
        ),
      );
    }

    // Narrower central spine (y=44 -> y=-82)
    const spineP = Math.max(0, (trunkP - 0.3) / 0.7);
    if (spineP > 0.01) {
      const spineEnd = lerp(44, -82, spineP);
      items.push(
        ...prism(
          [
            [-7.5, 44],
            [7.5, 44],
            [6.5, spineEnd],
            [-6.5, spineEnd],
          ],
          0,
          4.0,
          SAND_TOP,
          SAND_SIDE,
          { stroke: C.ink, sw: 1.1, opacity: op, flatTop: true },
        ),
      );
    }
  }

  // -------------------------------------------------------------------------
  // 3. The 17 Fronds (8 west + 8 east + 1 top crown tip)
  // -------------------------------------------------------------------------
  if (frondsP > 0.01) {
    for (let i = 0; i < 8; i++) {
      // Stagger frond growth outward from trunk toward crown
      const localG = Math.max(0, Math.min(1, (frondsP * 1.35) - i * 0.05));
      if (localG <= 0.02) continue;
      for (const side of [-1, 1] as (-1 | 1)[]) {
        const poly = frondPoly(side, i, localG);
        items.push(
          ...prism(poly, 0, 3.6, SAND_TOP, SAND_SIDE, {
            stroke: C.ink,
            sw: 1.0,
            opacity: op,
            flatTop: true,
          }),
        );
      }
    }

    // 17th frond: the top crown tip pointing straight toward Atlantis
    const tipG = Math.max(0, Math.min(1, (frondsP - 0.5) * 2));
    if (tipG > 0.02) {
      const tipY = lerp(-80, -110, tipG);
      items.push(
        ...prism(
          [
            [-5.5, -80],
            [5.5, -80],
            [3.2, tipY],
            [-3.2, tipY],
          ],
          0,
          3.6,
          SAND_TOP,
          SAND_SIDE,
          { stroke: C.ink, sw: 1.0, opacity: op, flatTop: true },
        ),
      );
    }
  }

  // -------------------------------------------------------------------------
  // 4. Outer Crescent Rock Breakwater (with two 100 m tidal gaps!)
  // -------------------------------------------------------------------------
  // Angles in radians around (cx, cy): -PI/2 is top apex (Atlantis),
  // +PI/2 is bottom (trunk side). The crescent wraps from -PI*1.28 to +PI*0.28.
  if (bwP > 0.01) {
    const startA = -Math.PI * 1.26;
    const endA = Math.PI * 0.26;
    const halfGap = gapP * 0.105; // opens crisp visible 100 m channel gaps!

    // Two gap centers on the east and west flanks of the crescent
    const gapWest = -Math.PI * 0.88;
    const gapEast = -Math.PI * 0.12;

    const segments: [number, number][] =
      halfGap > 0.008
        ? [
            [startA, gapWest - halfGap],
            [gapWest + halfGap, gapEast - halfGap],
            [gapEast + halfGap, endA],
          ]
        : [[startA, endA]];

    const totalSpan = endA - startA;
    const maxA = startA + totalSpan * bwP;

    for (const [s0, s1] of segments) {
      if (s0 >= maxA) continue;
      const clampedEnd = Math.min(s1, maxA);
      if (clampedEnd - s0 < 0.03) continue;
      const steps = Math.max(4, Math.round(((clampedEnd - s0) / totalSpan) * 32));
      const poly = arcPoly(s0, clampedEnd, 118, 134, cx, cy, steps);
      items.push(
        ...prism(poly, 0, 5.2, ROCK_TOP, ROCK_SIDE, {
          stroke: C.ink,
          sw: 1.2,
          opacity: op,
          flatTop: true,
        }),
      );
    }

    // Highlight vermilion cut-marks while the gaps are actively opening
    if (gapP > 0.05 && gapP < 0.98) {
      for (const ga of [gapWest, gapEast]) {
        const p1: V3 = [cx + Math.cos(ga) * 114, cy + Math.sin(ga) * 114, 7];
        const p2: V3 = [cx + Math.cos(ga) * 138, cy + Math.sin(ga) * 138, 7];
        items.push({
          kind: "line",
          pts: [p1, p2],
          stroke: C.accent,
          sw: 3.0,
          dash: "5 4",
          opacity: op,
          bias: 15,
        });
      }
    }
  }

  // -------------------------------------------------------------------------
  // 5. Animated Tidal Flow Arrows through the two 100 m Breakwater Gaps
  // -------------------------------------------------------------------------
  const flowP = opts.tidalFlow ?? 0;
  if (flowP > 0.01) {
    const streams: V3[][] = [
      // West gap inflow curving around upper & middle fronds
      [
        [-152, -60, 2.5],
        [-126, -54, 2.5],
        [-98, -46, 2.5],
        [-64, -36, 2.5],
        [-32, -26, 2.5],
      ],
      [
        [-148, -46, 2.5],
        [-118, -36, 2.5],
        [-84, -14, 2.5],
        [-48, 8, 2.5],
      ],
      // East gap inflow curving around east fronds
      [
        [152, -60, 2.5],
        [126, -54, 2.5],
        [98, -46, 2.5],
        [64, -36, 2.5],
        [32, -26, 2.5],
      ],
      [
        [148, -46, 2.5],
        [118, -36, 2.5],
        [84, -14, 2.5],
        [48, 8, 2.5],
      ],
      // South outflow flanking the trunk
      [
        [-52, 48, 2.5],
        [-46, 86, 2.5],
        [-42, 122, 2.5],
      ],
      [
        [52, 48, 2.5],
        [46, 86, 2.5],
        [42, 122, 2.5],
      ],
    ];
    for (const pts of streams) {
      items.push({
        kind: "line",
        pts,
        stroke: SEA_FLOW,
        sw: 3.2,
        dash: "10 6",
        progress: flowP,
        opacity: op * 0.92,
        bias: 10,
      });
      // Arrowhead dot at leading tip
      const last = pts[pts.length - 1];
      if (flowP > 0.75) {
        items.push({
          kind: "dot",
          p: last,
          r: 2.6,
          fill: SEA_FLOW,
          opacity: op * ((flowP - 0.75) / 0.25),
          bias: 12,
        });
      }
    }
  }

  // -------------------------------------------------------------------------
  // 6. Trailing Suction Hopper Dredger + "Rainbowing" Sand Arcs
  // -------------------------------------------------------------------------
  const dredgeP = opts.dredging ?? 0;
  if (dredgeP > 0.01) {
    // Dredger hull floating offshore at west flank
    const shipX = -92;
    const shipY = 58;
    items.push(
      ...cbox(shipX, shipY, 0.5, 22, 8, 5, {
        fill: C.accent,
        stroke: C.ink,
        sw: 1.2,
        opacity: op * dredgeP,
      }),
      ...cbox(shipX - 6, shipY, 5.5, 6, 6, 5, {
        fill: C.massTop,
        stroke: C.ink,
        sw: 1.0,
        opacity: op * dredgeP,
      }),
    );
    // 3 parabolic rainbowing spray arcs from bow onto the fronds
    const targets: [number, number][] = [
      [-46, 20],
      [-58, 6],
      [-36, 32],
    ];
    targets.forEach(([tx, ty], i) => {
      const arc: V3[] = [];
      const steps = 12;
      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        const x = lerp(shipX + 10, tx, u);
        const y = lerp(shipY - 2, ty, u);
        const z = 4 + Math.sin(u * Math.PI) * (24 + i * 5);
        arc.push([x, y, z]);
      }
      items.push({
        kind: "line",
        pts: arc,
        stroke: i === 0 ? C.accent : C.woodTop,
        sw: i === 0 ? 2.8 : 2.0,
        dash: "6 5",
        progress: Math.min(1, dredgeP * 1.2),
        opacity: op * dredgeP,
        bias: 14,
      });
    });
  }

  // -------------------------------------------------------------------------
  // 7. GPS Satellite + Precision Positioning Rays Overhead
  // -------------------------------------------------------------------------
  const gpsP = opts.gps ?? 0;
  if (gpsP > 0.01) {
    const sat: V3 = [38, -28, 128];
    // Satellite body + solar wings
    items.push(
      ...cbox(sat[0], sat[1], sat[2], 7, 7, 6, {
        fill: C.ink,
        stroke: C.massTop,
        sw: 0.8,
        opacity: op * gpsP,
      }),
      ...cbox(sat[0] - 12, sat[1], sat[2] + 1, 12, 5, 1.2, {
        fill: SEA_FLOW,
        stroke: C.ink,
        sw: 0.8,
        opacity: op * gpsP,
      }),
      ...cbox(sat[0] + 12, sat[1], sat[2] + 1, 12, 5, 1.2, {
        fill: SEA_FLOW,
        stroke: C.ink,
        sw: 0.8,
        opacity: op * gpsP,
      }),
    );
    // Dashed GPS laser triangulation rays down onto frond tips
    const pins: V3[] = [
      [-62, -10, 4],
      [62, -24, 4],
      [0, -96, 4],
      [-48, 22, 4],
    ];
    for (const pin of pins) {
      items.push({
        kind: "line",
        pts: [sat, pin],
        stroke: C.accent,
        sw: 1.3,
        dash: "4 6",
        progress: gpsP,
        opacity: op * gpsP * 0.78,
        bias: 16,
      });
      items.push({
        kind: "dot",
        p: pin,
        r: 2.4,
        fill: C.accent,
        opacity: op * gpsP,
        bias: 17,
      });
    }
  }

  // -------------------------------------------------------------------------
  // 8. Villas, Trunk Towers & Atlantis The Palm Resort
  // -------------------------------------------------------------------------
  if (bldP > 0.01) {
    // Beachfront villas dotting both edges of the fronds
    for (let i = 0; i < 8; i++) {
      const baseY = 30 - i * 13.5;
      const profile = [0.68, 0.84, 0.96, 1.0, 0.96, 0.86, 0.72, 0.54][i] ?? 0.7;
      const maxLen = 92 * profile;
      const curveAngle = (i - 3.2) * 0.085;
      const count = Math.max(3, Math.round(profile * 6));
      for (const side of [-1, 1] as (-1 | 1)[]) {
        for (let k = 1; k <= count; k++) {
          const f = k / (count + 0.8);
          const dist = 10 + f * maxLen;
          const bend = Math.sin(f * Math.PI * 0.65) * curveAngle * 42 + f * f * (i < 3 ? 10 : -14);
          const vx = side * dist;
          const vy = baseY + bend;
          const vh = 3.2 * bldP;
          items.push(
            ...cbox(vx, vy, 3.6, 4.2, 3.8, vh, {
              fill: C.massTop,
              stroke: C.inkSoft,
              sw: 0.6,
              opacity: op * bldP,
            }),
          );
        }
      }
    }

    // Trunk mid-rise apartment blocks & Palm Tower landmark
    const trunkTowers: [number, number, number, number, number][] = [
      [-9, 108, 7, 10, 14],
      [9, 108, 7, 10, 14],
      [-9, 86, 7, 10, 16],
      [9, 86, 7, 10, 16],
      [-8, 64, 7, 9, 12],
      [8, 64, 7, 9, 12],
      [0, 52, 9, 9, 28], // The Palm Tower centerpiece
    ];
    for (const [tx, ty, tw, td, th] of trunkTowers) {
      items.push(
        ...cbox(tx, ty, 4.2, tw, td, th * bldP, {
          fill: th > 20 ? C.massTop : C.mass,
          stroke: C.ink,
          sw: 0.9,
          opacity: op * bldP,
        }),
      );
    }

    // Iconic Atlantis The Palm at the apex of the crescent (cx, cy - 126)
    const ax = 0;
    const ay = cy - 126;
    const ah = 24 * bldP;
    items.push(
      // Left & right stepped towers
      ...cbox(ax - 14, ay, 5.2, 12, 10, ah, {
        fill: ATLANTIS_FILL,
        stroke: C.ink,
        sw: 1.1,
        opacity: op * bldP,
      }),
      ...cbox(ax + 14, ay, 5.2, 12, 10, ah, {
        fill: ATLANTIS_FILL,
        stroke: C.ink,
        sw: 1.1,
        opacity: op * bldP,
      }),
      // Signature central Royal Bridge Suite spanning the arch
      ...cbox(ax, ay, 5.2 + ah * 0.62, 18, 9, ah * 0.38, {
        fill: ATLANTIS_FILL,
        stroke: C.ink,
        sw: 1.1,
        opacity: op * bldP,
      }),
      // Low wings flanking Atlantis
      ...cbox(ax - 28, ay + 2, 5.2, 12, 8, ah * 0.45, {
        fill: C.mass,
        stroke: C.ink,
        sw: 0.9,
        opacity: op * bldP,
      }),
      ...cbox(ax + 28, ay + 2, 5.2, 12, 8, ah * 0.45, {
        fill: C.mass,
        stroke: C.ink,
        sw: 0.9,
        opacity: op * bldP,
      }),
    );
  }

  // -------------------------------------------------------------------------
  // 9. Palm Monorail (elevated line from mainland down spine to Atlantis)
  // -------------------------------------------------------------------------
  const monoP = opts.monorail ?? 0;
  if (monoP > 0.01) {
    const railPts: V3[] = [
      [0, 152, 8.5],
      [0, 44, 8.5],
      [0, -110, 8.5],
      [0, cy - 118, 8.5],
    ];
    items.push({
      kind: "line",
      pts: railPts,
      stroke: C.accent,
      sw: 2.8,
      progress: monoP,
      opacity: op,
      bias: 12,
    });
    // Animated monorail shuttle gliding along the spine
    const shuttleY = lerp(142, cy - 114, (t * 0.22) % 1);
    if (monoP > 0.5) {
      items.push({
        kind: "dot",
        p: [0, shuttleY, 10],
        r: 3.4,
        fill: C.accent,
        stroke: C.massTop,
        sw: 1.2,
        opacity: op * Math.min(1, (monoP - 0.5) * 2),
        bias: 15,
      });
    }
  }

  // -------------------------------------------------------------------------
  // 10. 2024 Beach Nourishment & Natural Erosion Ripples
  // -------------------------------------------------------------------------
  const eroP = opts.erosion ?? 0;
  if (eroP > 0.01) {
    // Ocean wave rings pressing against the outer crescent
    for (let w = 0; w < 3; w++) {
      const rWave = 144 + w * 14 + ((t * 6) % 10);
      const pts: V3[] = [];
      for (let i = 0; i <= 20; i++) {
        const a = lerp(-Math.PI * 1.15, Math.PI * 0.15, i / 20);
        pts.push([cx + Math.cos(a) * rWave, cy + Math.sin(a) * rWave, 1.5]);
      }
      items.push({
        kind: "line",
        pts,
        stroke: SEA_FLOW,
        sw: 1.8,
        dash: "8 8",
        opacity: op * eroP * (0.75 - w * 0.2),
        bias: 6,
      });
    }
    // 2024 nourishment dredger replenishing east beach
    const dx = 112;
    const dy = 74;
    items.push(
      ...cbox(dx, dy, 0.8, 18, 7, 4.5, {
        fill: C.accent,
        stroke: C.ink,
        sw: 1.1,
        opacity: op * eroP,
      }),
      {
        kind: "line",
        pts: [
          [dx - 8, dy - 3, 4],
          [76, 46, 18],
          [54, 24, 4],
        ],
        stroke: C.accent,
        sw: 2.6,
        dash: "5 4",
        progress: eroP,
        opacity: op * eroP,
        bias: 14,
      },
    );
  }

  // -------------------------------------------------------------------------
  // 11. Palm Jebel Ali Dashed Ghost (2× larger sibling in the outro)
  // -------------------------------------------------------------------------
  const jaP = opts.jebelAli ?? 0;
  if (jaP > 0.01) {
    const jx = -275;
    const jy = -14;
    const sc = 1.35; // visually twice the area (sqrt(2) ≈ 1.41 linear scale)
    // Ghost outer crescent
    const gCrescent: V3[] = [];
    for (let i = 0; i <= 26; i++) {
      const a = lerp(-Math.PI * 1.24, Math.PI * 0.24, i / 26);
      gCrescent.push([jx + Math.cos(a) * 124 * sc, jy + Math.sin(a) * 124 * sc, 5]);
    }
    items.push({
      kind: "line",
      pts: gCrescent,
      stroke: C.accent,
      sw: 2.6,
      dash: "9 7",
      progress: jaP,
      opacity: op * 0.9,
      bias: 12,
    });
    // Ghost spine + fronds
    items.push({
      kind: "line",
      pts: [
        [jx, jy + 132 * sc, 5],
        [jx, jy - 95 * sc, 5],
      ],
      stroke: C.accent,
      sw: 2.4,
      dash: "7 6",
      progress: jaP,
      opacity: op * 0.85,
      bias: 12,
    });
    for (let i = 0; i < 6; i++) {
      const fy = jy + (35 - i * 20) * sc;
      const fl = [0.7, 0.9, 1.0, 0.95, 0.8, 0.6][i] * 86 * sc;
      for (const side of [-1, 1]) {
        items.push({
          kind: "line",
          pts: [
            [jx, fy, 5],
            [jx + side * fl, fy - 12 * sc, 5],
          ],
          stroke: C.accent,
          sw: 2.0,
          dash: "6 6",
          progress: jaP,
          opacity: op * 0.8,
          bias: 12,
        });
      }
    }
  }

  return items;
};

/**
 * Schematic cutaway of a sand frond undergoing 12 m deep vibro-compaction
 * (200,000 holes, 15 cranes). Labelled schematic / not to scale in tags.
 */
export const vibroCutaway = (opts: { progress?: number; opacity?: number; time?: number } = {}): Item[] => {
  const op = opts.opacity ?? 1;
  if (op <= 0.01) return [];
  const p = opts.progress ?? 1;
  const t = opts.time ?? 0;
  const items: Item[] = [];

  // Sea floor slab underneath
  items.push(
    ...cbox(0, 0, -34, 156, 118, 12, {
      fill: ROCK_SIDE,
      stroke: C.ink,
      sw: 1.3,
      opacity: op,
    }),
  );

  // Reclaimed marine sand stratum (settles down slightly as compaction finishes!)
  const settle = lerp(0, 4.5, p);
  const sandH = 26 - settle;
  const topZ = -22 + sandH;
  items.push(
    ...cbox(0, 0, -22, 136, 94, sandH, {
      fill: SAND_TOP,
      stroke: C.ink,
      sw: 1.4,
      opacity: op,
    }),
  );

  // Water level translucent lines flanking the sandbank
  for (const sy of [-54, 54]) {
    items.push({
      kind: "line",
      pts: [
        [-78, sy, -2],
        [78, sy, -2],
      ],
      stroke: SEA_FLOW,
      sw: 2.2,
      dash: "8 6",
      opacity: op * 0.85,
      bias: 8,
    });
  }

  // Visible cutaway boreholes along the front (y=+47.5) & right (x=+68.5) faces
  // so viewers see the 12 m probes plunging straight down through the sand layer!
  const frontCols = [-52, -32, -12, 8, 28, 48];
  frontCols.forEach((gx, i) => {
    const holeP = Math.max(0, Math.min(1, p * 1.3 - i * 0.08));
    if (holeP <= 0.02) return;
    const botZ = lerp(topZ, -20, holeP);
    items.push(
      {
        kind: "line",
        pts: [
          [gx, 47.6, topZ + 12],
          [gx, 47.6, botZ],
        ],
        stroke: C.accent,
        sw: 3.2,
        opacity: op * 0.95,
        bias: 18,
      },
      {
        kind: "dot",
        p: [gx, 47.6, botZ],
        r: 2.6,
        fill: C.accent,
        opacity: op,
        bias: 19,
      },
    );
  });

  // Top-surface grid of compaction collars
  const cols = [-48, -24, 0, 24, 48];
  const rows = [-28, 0, 28];
  let idx = 0;
  const total = cols.length * rows.length;
  for (const gx of cols) {
    for (const gy of rows) {
      idx++;
      const threshold = (idx - 1) / total;
      const holeP = Math.max(0, Math.min(1, p * 1.2 - threshold));
      if (holeP <= 0.02) continue;
      items.push({
        kind: "dot",
        p: [gx, gy, topZ + 0.8],
        r: 2.8,
        fill: C.accent,
        stroke: C.ink,
        sw: 0.8,
        opacity: op,
        bias: 16,
      });
    }
  }

  // Vibration ripples radiating from active probes
  const pulse = (t * 2.5) % 1;
  const activeR = 10 + pulse * 18;
  items.push({
    kind: "line",
    pts: close(ellipse(activeR, activeR, topZ + 1.2, 20, 0, 0)),
    stroke: C.accent,
    sw: 2.0,
    opacity: op * (1 - pulse) * 0.9,
    bias: 18,
  });

  // 3 cranes working on top of the compacted sandbank
  items.push(
    ...crane(-42, -16, { h: 48, jib: 26, angle: 0.4, opacity: op }),
    ...crane(8, 12, { h: 54, jib: 28, angle: -0.8, opacity: op }),
    ...crane(46, -12, { h: 44, jib: 24, angle: 2.2, opacity: op }),
  );

  return items;
};

/**
 * Schematic grain-shape diagram (Beat 3):
 * Left = wind-smoothed desert sand (round marbles rolling apart)
 * Right = angular marine seabed sand (interlocking jagged blocks)
 */
export const grainCompare = (opts: { progress?: number; opacity?: number; time?: number } = {}): Item[] => {
  const op = opts.opacity ?? 1;
  if (op <= 0.01) return [];
  const p = opts.progress ?? 1;
  const t = opts.time ?? 0;
  const items: Item[] = [];

  // Two specimen plinths side by side
  items.push(
    ...cbox(-58, 0, 0, 74, 74, 6, { fill: C.mass, stroke: C.ink, sw: 1.3, opacity: op }),
    ...cbox(58, 0, 0, 74, 74, 6, { fill: C.mass, stroke: C.ink, sw: 1.3, opacity: op }),
  );

  // LEFT: Smooth round desert sand grains sliding/rolling apart under load
  const slide = Math.sin(t * 2.2) * 3.5 + p * 8;
  const desertCoords: [number, number, number][] = [
    [-76 - slide * 0.7, -10, 12],
    [-58, -14, 12],
    [-40 + slide * 0.7, -10, 12],
    [-68 - slide * 0.5, 10, 12],
    [-48 + slide * 0.5, 10, 12],
    [-58, 0, 24 - p * 4],
  ];
  for (const [gx, gy, gz] of desertCoords) {
    items.push({
      kind: "dot",
      p: [gx, gy, gz],
      r: 7.5,
      fill: SAND_TOP,
      stroke: C.inkSoft,
      sw: 1.4,
      opacity: op,
      bias: 8,
    });
  }
  // Red X slash over desert plinth
  if (p > 0.35) {
    const xp = Math.min(1, (p - 0.35) * 2.5);
    items.push(
      {
        kind: "line",
        pts: [
          [-82, -24, 32],
          [-34, 24, 32],
        ],
        stroke: C.accent,
        sw: 3.4,
        progress: xp,
        opacity: op,
        bias: 16,
      },
      {
        kind: "line",
        pts: [
          [-34, -24, 32],
          [-82, 24, 32],
        ],
        stroke: C.accent,
        sw: 3.4,
        progress: xp,
        opacity: op,
        bias: 16,
      },
    );
  }

  // RIGHT: Angular interlocking marine seabed grains locking tightly into a solid mass
  const lock = lerp(8, 0, Math.min(1, p * 1.3));
  const marineBlocks: [number, number, number, number, number, number][] = [
    [44 - lock, -12 - lock * 0.5, 6, 15, 15, 13],
    [60, -14 - lock * 0.5, 6, 16, 14, 14],
    [74 + lock, -10 - lock * 0.5, 6, 13, 16, 12],
    [46 - lock, 6 + lock * 0.5, 6, 16, 15, 13],
    [62, 6 + lock * 0.5, 6, 15, 16, 15],
    [74 + lock, 8 + lock * 0.5, 6, 13, 14, 12],
    [54, -4, 19 + lock * 0.6, 16, 15, 13],
    [68, -2, 19 + lock * 0.6, 14, 15, 13],
  ];
  for (const [bx, by, bz, bw, bd, bh] of marineBlocks) {
    items.push(
      ...cbox(bx, by, bz, bw, bd, bh, {
        fill: C.stone,
        stroke: C.ink,
        sw: 1.2,
        opacity: op,
      }),
    );
  }

  return items;
};
