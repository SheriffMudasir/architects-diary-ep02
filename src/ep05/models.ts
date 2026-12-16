// Procedural isometric 3D models for Episode 05 — Zaha Hadid's Malevich's Tektonik.
// Always uses cbox (centered x/y) to keep geometric alignment crisp, and keeps
// polygon counts lean for smooth Remotion rendering on a ~3-minute timeline.
import { band, box, type Item, type Poly, type V3 } from "../iso/engine";

type Style = Omit<Poly, "kind" | "pts">;

// Architectural palette matching our warm-paper / charcoal-ink / vermilion aesthetic
export const S = {
  paper: { fill: "#F4F0E8", stroke: "#1C1B19", sw: 1.4 } as Style,
  plaster: { fill: "#EAE4D8", stroke: "#1C1B19", sw: 1.3 } as Style,
  stone: { fill: "#D4CEC2", stroke: "#1C1B19", sw: 1.3 } as Style,
  concrete: { fill: "#BDB8AE", stroke: "#1C1B19", sw: 1.4 } as Style,
  slate: { fill: "#5B6068", stroke: "#1C1B19", sw: 1.3 } as Style,
  ink: { fill: "#23211E", stroke: "#12110F", sw: 1.3 } as Style,
  accent: { fill: "#E2472B", stroke: "#1C1B19", sw: 1.4 } as Style,
  cobalt: { fill: "#1F4591", stroke: "#1C1B19", sw: 1.3 } as Style,
  ochre: { fill: "#D69E2E", stroke: "#1C1B19", sw: 1.2 } as Style,
  brick: { fill: "#A6523F", stroke: "#1C1B19", sw: 1.2 } as Style,
  thames: { fill: "#38618C", stroke: "#233F5E", sw: 1.1 } as Style,
  glass: { fill: "#B8D0DC", stroke: "#1C1B19", sw: 1.1 } as Style,
  ground: { fill: "#E5DFD3", stroke: "#C9C1B2", sw: 1.0, ground: true } as Style,
};

const cbox = (cx: number, cy: number, z: number, w: number, d: number, h: number, style: Style): Poly[] =>
  box(cx - w / 2, cy - d / 2, z, w, d, h, style);

/** Extrude a 2D polygon footprint vertically from z to z + h. */
const prism = (base: [number, number][], z: number, h: number, style: Style): Poly[] => {
  const bot: V3[] = base.map(([x, y]) => [x, y, z]);
  const top: V3[] = base.map(([x, y]) => [x, y, z + h]);
  return [...band(bot, top, style), { kind: "poly", pts: top, ...style }];
};

/** Rotate a 2D rectangle around (cx, cy) by `deg` degrees and extrude as a prism. */
const rbox = (cx: number, cy: number, z: number, w: number, d: number, h: number, deg: number, style: Style): Poly[] => {
  const rad = (deg * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const hw = w / 2;
  const hd = d / 2;
  const corners: [number, number][] = [
    [-hw, -hd],
    [hw, -hd],
    [hw, hd],
    [-hw, hd],
  ];
  const base: [number, number][] = corners.map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]);
  return prism(base, z, h, style);
};

/** 1. Georgian terrace of 36 Bedford Square (Home of the AA) */
export const bedfordSquare = (glow: number): Item[] => {
  const items: Item[] = [];
  items.push(...cbox(0, 0, -0.35, 11.5, 7.5, 0.35, S.ground));
  items.push(...cbox(0, 2.3, 0, 11.2, 2.0, 0.12, S.stone));

  const xs = [-3.2, 0, 3.2];
  for (let i = 0; i < xs.length; i++) {
    const x = xs[i];
    const isAA = i === 1;
    items.push(...cbox(x, -0.4, 0, 3.12, 3.4, 4.6, isAA ? S.brick : S.stone));
    items.push(...cbox(x, -0.4, 4.6, 3.2, 3.5, 0.22, S.paper));
    items.push(...cbox(x, -0.5, 4.82, 2.95, 2.8, 0.65, S.slate));
    items.push(...cbox(x - 1.1, -1.2, 5.45, 0.45, 0.45, 0.75, S.brick));
    items.push(...cbox(x - 0.75, 1.38, 0, 0.85, 0.35, 0.25, S.paper));
    items.push(...cbox(x - 0.75, 1.32, 0.25, 0.58, 0.14, 1.05, isAA ? S.accent : S.ink));
    for (let fl = 0; fl < 3; fl++) {
      const wz = 0.55 + fl * 1.28;
      const winStyle = isAA && fl === 2 && glow > 0.2 ? S.accent : S.glass;
      items.push(...cbox(x + 0.55, 1.32, wz, 0.55, 0.12, 0.82, winStyle));
      if (fl > 0) {
        items.push(...cbox(x - 0.75, 1.32, wz, 0.55, 0.12, 0.82, winStyle));
      }
    }
  }
  if (glow > 0.05) {
    items.push(...rbox(0, -0.2, 5.9 + Math.sin(glow * 4) * 0.15, 2.6, 0.55, 0.35, -14, S.accent));
    items.push(...rbox(0.4, 0.1, 6.35, 1.4, 0.4, 0.25, 24, S.ink));
  }
  return items;
};

/** 2. Malevich's Black Square (1915) & Suprematist Floating Cloud */
export const suprematistWorld = (t: number, mode: "square" | "cloud"): Item[] => {
  const items: Item[] = [];
  items.push(...cbox(0, 0, -0.3, 9.0, 9.0, 0.3, { ...S.paper, ground: true }));

  if (mode === "square") {
    const rise = Math.min(1, t * 1.4);
    items.push(...cbox(0, 0, 0, 4.4, 4.4, 0.22 + rise * 0.45, S.ink));
    items.push(...rbox(-2.9, -2.4, 1.4 + Math.sin(t * 2) * 0.18, 2.4, 0.38, 0.18, -28, S.accent));
    items.push(...rbox(2.7, 2.2, 2.1 + Math.cos(t * 2.2) * 0.18, 1.8, 0.55, 0.18, 32, S.cobalt));
    items.push(...rbox(2.4, -2.6, 2.8 + Math.sin(t * 1.8) * 0.16, 1.5, 0.28, 0.14, -42, S.ochre));
    return items;
  }

  const bars: [number, number, number, number, number, number, number, Style][] = [
    [0, 0, 2.2, 2.4, 2.4, 0.22, -26 + t * 8, S.cobalt],
    [-1.8, 1.4, 3.1, 3.8, 0.42, 0.2, 34, S.accent],
    [1.6, -1.5, 1.6, 4.2, 0.55, 0.24, -18, S.ink],
    [-2.4, -1.8, 2.6, 1.9, 0.36, 0.16, 52, S.ochre],
    [2.5, 1.9, 3.6, 2.6, 0.32, 0.18, -38, S.accent],
    [-0.5, -2.7, 3.9, 1.5, 0.65, 0.22, 16, S.stone],
    [0.8, 2.8, 1.2, 2.9, 0.28, 0.15, -12, S.ink],
    [-3.1, 0.2, 4.3, 1.4, 0.26, 0.16, 44, S.cobalt],
  ];
  for (let i = 0; i < bars.length; i++) {
    const [x, y, z, w, d, h, ang, st] = bars[i];
    const bob = Math.sin(t * 1.7 + i * 0.9) * 0.24;
    items.push(...rbox(x, y, z + bob, w, d, h, ang, st));
  }
  return items;
};

/** 3. Malevich's Architekton Alpha (1920) — Pure White Plaster Sculpture */
export const architektonAlpha = (t: number, hover: number): Item[] => {
  const items: Item[] = [];
  items.push(...cbox(0, 0, -0.35, 10.5, 6.2, 0.35, { ...S.stone, ground: true }));
  const dz = hover * (0.65 + Math.sin(t * 1.8) * 0.18);

  const blocks: [number, number, number, number, number, number][] = [
    [0.6, 0, 0.0, 8.2, 1.65, 0.95],
    [-1.4, 0.0, 0.95, 3.4, 1.95, 1.15],
    [-2.2, -0.2, 2.1, 2.4, 1.55, 1.05],
    [-2.5, 0.1, 3.15, 1.7, 1.2, 0.72],
    [-1.9, 0.85, 2.65, 2.8, 0.75, 0.24],
    [-2.8, -0.95, 2.9, 2.1, 0.82, 0.22],
    [-0.3, -0.75, 1.55, 2.2, 0.88, 0.65],
    [0.8, 0.7, 0.95, 2.1, 0.78, 0.45],
    [1.8, -1.05, 0.0, 1.6, 0.55, 0.52],
    [-0.8, 1.15, 0.0, 1.4, 0.55, 0.65],
    [3.8, 0.2, 0.95, 0.95, 0.95, 0.58],
    [4.1, -0.5, 0.95, 0.6, 0.45, 0.32],
  ];
  for (let i = 0; i < blocks.length; i++) {
    const [x, y, z, w, d, h] = blocks[i];
    const lift = dz * (1 + (i % 3) * 0.12);
    items.push(...cbox(x, y, z + lift, w, d, h, i === 0 || i === 1 ? S.paper : S.plaster));
  }
  return items;
};

/** 4. River Thames + Hungerford Bridge + Victorian North Bank + Brutalist South Bank */
export const thamesSite = (showBridge = true): Item[] => {
  const items: Item[] = [];
  items.push(...cbox(0, 0, -0.45, 13.5, 10.5, 0.35, { ...S.thames, ground: true }));

  // Victorian North Bank (left, x < -4.2)
  items.push(...cbox(-5.6, 0, -0.1, 3.0, 10.5, 0.55, S.stone));
  items.push(...cbox(-6.0, -2.8, 0.45, 2.0, 2.8, 1.9, S.brick));
  items.push(...cbox(-6.0, 2.9, 0.45, 2.0, 3.0, 1.65, S.brick));
  items.push(...cbox(-6.1, 0.0, 0.45, 2.1, 2.2, 1.35, S.slate));

  // Brutalist Post-War South Bank (right, x > +4.2)
  items.push(...cbox(5.6, 0, -0.1, 3.0, 10.5, 0.55, S.concrete));
  items.push(...cbox(5.9, -2.5, 0.45, 2.1, 2.6, 1.4, S.concrete));
  items.push(...cbox(6.2, -2.3, 1.85, 1.2, 1.5, 0.75, S.paper));
  items.push(...cbox(5.9, 2.7, 0.45, 2.0, 2.9, 1.15, S.concrete));
  items.push(...cbox(5.6, 2.9, 1.6, 1.3, 1.4, 0.65, S.stone));

  if (showBridge) {
    for (const px of [-2.8, 0, 2.8]) {
      items.push(...cbox(px, 0, -0.25, 0.55, 1.8, 0.95, S.brick));
    }
    items.push(...cbox(0, 0, 0.7, 9.6, 1.45, 0.22, S.slate));
    items.push(...cbox(0, -0.68, 0.92, 9.2, 0.12, 0.55, S.ink));
    items.push(...cbox(0, 0.68, 0.92, 9.2, 0.12, 0.55, S.ink));
  }
  return items;
};

/** 5. Zaha Hadid's Malevich's Tektonik — 14-Level Horizontal Skyscraper over Hungerford Bridge */
export const tektonikHotel = (t: number, drop: number, tictic: number, explode: number): Item[] => {
  const items: Item[] = [];
  const baseZ = 1.15 + (1 - drop) * 3.8;
  const snap = tictic > 0 ? Math.round(Math.sin(t * 3.2) * 2) * 0.28 * tictic : 0;
  const ex = explode * 1.6;

  // Vertical vermilion structural cores / elevator towers anchoring into the Thames piers
  items.push(...cbox(-2.8, 0.0, baseZ - 0.3, 0.72, 0.72, 4.4, S.accent));
  items.push(...cbox(2.6, 0.1, baseZ - 0.3, 0.72, 0.72, 4.1, S.accent));

  const levels: [number, number, number, number, number, number, number, Style][] = [
    [0.0, 0.0, 0.0, 8.8, 1.55, 0.38, 0.5, S.ink],
    [-0.4, 0.25, 0.42, 7.8, 1.85, 0.38, -1.0, S.paper],
    [0.3, -0.35, 0.84, 7.2, 1.45, 0.36, 1.0, S.concrete],
    [-0.8, 0.55, 1.24, 6.2, 1.65, 0.36, -1.2, S.paper],
    [0.6, -0.15, 1.64, 6.8, 1.35, 0.36, 0.8, S.slate],
    [-1.4, -0.55, 2.04, 4.8, 1.55, 0.36, -0.9, S.paper],
    [1.2, 0.65, 2.44, 4.5, 1.25, 0.34, 1.2, S.accent],
    [-0.6, 0.05, 2.82, 5.6, 1.15, 0.34, -0.6, S.paper],
    [0.2, -0.25, 3.2, 3.8, 0.95, 0.32, 0.9, S.ink],
  ];

  for (let i = 0; i < levels.length; i++) {
    const [cx, cy, dz, w, d, h, ticSign, st] = levels[i];
    const shiftX = snap * ticSign;
    const shiftY = ex * (i % 2 === 0 ? 1 : -1) * (0.45 + i * 0.08);
    const shiftZ = ex * i * 0.24;
    items.push(...cbox(cx + shiftX, cy + shiftY, baseZ + dz + shiftZ, w, d, h, st));
  }

  // Diagonal cantilevered Suprematist wings (89-degree slice)
  items.push(...rbox(0.5 + snap * 0.7, -1.2 - ex * 0.9, baseZ + 1.45 + ex * 0.8, 4.4, 0.65, 0.32, -16, S.accent));
  items.push(...rbox(-1.6 - snap * 0.5, 1.3 + ex * 0.8, baseZ + 2.3 + ex * 1.1, 3.6, 0.52, 0.28, 14, S.ink));

  return items;
};

/** 6. Planet in Her Own Orbit (Rem Koolhaas quote beat) */
export const planetOrbit = (t: number): Item[] => {
  const items: Item[] = [];
  items.push(...cbox(0, 0, -0.3, 9.5, 9.5, 0.25, S.ground));
  items.push(...rbox(0, 0, 1.4, 2.1, 2.1, 2.1, t * 14, S.accent));
  items.push(...rbox(0, 0, 2.45, 2.8, 0.45, 0.26, -t * 18 + 25, S.ink));

  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + t * 0.55;
    const r = 3.5 + (i % 2) * 0.7;
    const x = Math.cos(ang) * r;
    const y = Math.sin(ang) * r * 0.82;
    const z = 1.6 + Math.sin(ang * 2) * 0.7;
    const st = i % 3 === 0 ? S.ink : i % 3 === 1 ? S.paper : S.slate;
    items.push(...rbox(x, y, z, 1.25, 0.38, 0.26, (ang * 180) / Math.PI + 15, st));
  }
  return items;
};

/** 7. 90° Rigid Box vs 89° Exploding Suprematist Volume */
export const boxVs89 = (t: number, shatter: number): Item[] => {
  const items: Item[] = [];
  items.push(...cbox(0, 0, -0.3, 11.0, 7.2, 0.3, S.ground));

  // Left: rigid 90-degree modernist cube
  items.push(...cbox(-2.9, 0, 0, 2.8, 2.8, 3.2, S.concrete));
  for (let f = 0; f < 3; f++) {
    items.push(...cbox(-2.9, 1.42, 0.45 + f * 0.92, 2.3, 0.08, 0.48, S.glass));
  }

  // Right: Zaha's 89° exploding shards flying outward
  const k = shatter;
  const shards: [number, number, number, number, number, number, number, Style][] = [
    [2.1, 0.0, 0.1, 2.6, 1.2, 0.34, -14 * k, S.ink],
    [2.6 + k * 0.8, -0.6 - k * 0.5, 0.9 + k * 0.4, 2.9, 0.75, 0.32, 19 * k, S.accent],
    [1.8 - k * 0.3, 0.8 + k * 0.6, 1.7 + k * 0.7, 2.4, 0.95, 0.3, -24 * k, S.paper],
    [3.1 + k * 1.0, 0.5 + k * 0.4, 2.5 + k * 0.9, 3.2, 0.45, 0.26, 31 * k, S.ink],
    [2.2 + k * 0.5, -1.1 - k * 0.7, 3.2 + k * 1.1, 2.0, 0.62, 0.24, -11 * k, S.accent],
    [3.5 + k * 1.1, -0.2, 1.5 + k * 0.5, 0.48, 2.6, 0.28, 12 * k, S.slate],
  ];
  for (let i = 0; i < shards.length; i++) {
    const [x, y, z, w, d, h, deg, st] = shards[i];
    items.push(...rbox(x, y, z + Math.sin(t * 2 + i) * 0.08 * k, w, d, h, deg, st));
  }
  return items;
};

/** 8. Diagonal Staircase Climbing Into a Tilted Ceiling Slab (Zenghelis Story) */
export const diagonalStaircase = (t: number): Item[] => {
  const items: Item[] = [];
  items.push(...cbox(0, 0, -0.3, 9.5, 7.5, 0.3, S.ground));
  for (let i = 0; i < 11; i++) {
    const x = -2.8 + i * 0.52;
    const y = 1.6 - i * 0.28;
    const z = 0.2 + i * 0.34;
    items.push(...rbox(x, y, z, 0.68, 1.55, 0.16, -24, i % 3 === 0 ? S.accent : S.paper));
  }
  items.push(...rbox(1.5, -0.7, 4.15 + Math.sin(t * 2) * 0.08, 4.2, 2.8, 0.28, -24, S.ink));
  items.push(...rbox(-0.6, -1.6, 1.8, 0.35, 3.6, 2.8, -24, S.concrete));
  return items;
};

/** 9. Vitra Fire Station (1993) — Razor-Sharp Cantilevered Concrete Prow */
export const vitraFireStation = (t: number): Item[] => {
  const items: Item[] = [];
  items.push(...cbox(0, 0, -0.3, 12.0, 8.0, 0.3, S.ground));
  items.push(...rbox(-1.2, 0.4, 0, 6.2, 2.2, 2.1, -14, S.concrete));
  items.push(...rbox(1.1, -0.6, 0, 5.4, 0.45, 2.45, -22, S.paper));
  items.push(...rbox(-0.4, 1.5, 0, 4.8, 0.38, 1.9, -9, S.stone));
  const prowZ = 2.35 + Math.sin(t * 1.5) * 0.04;
  items.push(
    ...prism(
      [
        [-3.4, -0.9],
        [4.8, -1.6],
        [1.2, 1.9],
        [-2.8, 1.4],
      ],
      prowZ,
      0.24,
      S.concrete,
    ),
  );
  for (const [cx, cy] of [
    [1.4, -0.5],
    [1.7, -0.2],
    [1.2, 0.0],
  ] as [number, number][]) {
    items.push(...cbox(cx, cy, 0, 0.14, 0.14, prowZ, S.ink));
  }
  items.push(...rbox(-2.4, 1.48, 0, 1.6, 0.18, 1.45, -14, S.accent));
  return items;
};

/** 10. Antwerp Port House Echo — Hovering Crystalline Volume Above Historic Base */
export const portHouseEcho = (t: number): Item[] => {
  const items: Item[] = [];
  items.push(...cbox(0, 0, -0.3, 11.0, 8.0, 0.3, S.ground));
  items.push(...cbox(-0.4, 0, 0, 5.6, 4.0, 1.8, S.brick));
  items.push(...cbox(-0.4, 0, 0.1, 3.2, 1.8, 1.75, S.ground));
  items.push(...cbox(1.5, 0.6, 0, 0.75, 0.75, 2.75, S.concrete));
  items.push(...cbox(-1.6, -0.5, 1.8, 0.7, 0.7, 1.0, S.concrete));
  const bob = Math.sin(t * 1.6) * 0.06;
  items.push(
    ...prism(
      [
        [-3.6, -1.2],
        [4.6, -0.6],
        [2.8, 1.4],
        [-3.2, 1.3],
      ],
      2.75 + bob,
      1.65,
      S.glass,
    ),
  );
  items.push(...rbox(0.5, 0.1, 4.4 + bob, 6.4, 1.3, 0.22, -6, S.accent));
  return items;
};

export const tagPoint = (x: number, y: number, z: number): V3 => [x, y, z];
