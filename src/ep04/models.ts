// Episode 04 custom isometric 3D models for NEOM & The Line:
// - desertPlate(): Tabuk desert topography + Red Sea coast strip
// - linearComparison(): 2D sprawling city grid collapsing into The Line's 34 km² footprint
// - theLineModel(): parameterized twin 500 m mirrored walls with Empire State Building
//   height comparison, 170 km dashed ghost vs 2.4 km (1.4%) built sliver, excavated
//   desert trench + foundation piles + cranes, and suspended 350 m stadium ghost
// - neomRegionMap(): 26,500 km² NEOM zones (Oxagon port, Green Hydrogen, Sindalah, Trojena, The Line)
import { box, close, ellipse, Item, lerp, mix, Poly, V3 } from "../iso/engine";
import { crane } from "../iso/models";
import { C } from "../theme";

const cbox = (
  cx: number,
  cy: number,
  z: number,
  w: number,
  d: number,
  h: number,
  style: Omit<Poly, "kind" | "pts">,
) => box(cx - w / 2, cy - d / 2, z, w, d, h, style);

const DESERT_FILL = "#EDE4D4";
const DESERT_LINE = "#D5C8B2";
const SEA_FILL = "#D6E4E7";
const MIRROR_FACE = "#E4ECEE";
const MIRROR_TOP = "#F8FAF9";
const TRENCH_DARK = "#B9AA92";

/** Tabuk desert ground plate with Red Sea western shoreline and topographic contours. */
export const desertPlate = (opts: { opacity?: number; sea?: boolean } = {}): Item[] => {
  const op = opts.opacity ?? 1;
  if (op <= 0.01) return [];
  const items: Item[] = [];
  const R = 210;

  // Base desert plane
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
    fill: DESERT_FILL,
    stroke: mix(C.inkSoft, DESERT_FILL, 0.5),
    sw: 1.1,
    opacity: op,
  });

  // Subtle architectural survey grid
  for (let g = -160; g <= 160; g += 40) {
    items.push(
      {
        kind: "line",
        ground: true,
        pts: [
          [-R + 10, g, 0.1],
          [R - 10, g, 0.1],
        ],
        stroke: DESERT_LINE,
        sw: 0.7,
        opacity: op * 0.65,
      },
      {
        kind: "line",
        ground: true,
        pts: [
          [g, -R + 10, 0.1],
          [g, R - 10, 0.1],
        ],
        stroke: DESERT_LINE,
        sw: 0.7,
        opacity: op * 0.65,
      },
    );
  }

  // Optional Red Sea coast strip along the left/west edge (x = -R..-135)
  if (opts.sea !== false) {
    items.push({
      kind: "poly",
      ground: true,
      flat: true,
      pts: [
        [-R, -R, 0.2],
        [-138, -R, 0.2],
        [-126, -40, 0.2],
        [-142, 60, 0.2],
        [-130, R, 0.2],
        [-R, R, 0.2],
      ],
      fill: SEA_FILL,
      stroke: mix(C.inkSoft, SEA_FILL, 0.4),
      sw: 1.2,
      opacity: op,
    });
  }

  return items;
};

/**
 * Low-poly Empire State Building reference silhouette (roof 381 m, spire 443 m ->
 * scaled to match The Line's 500 m wall height at 1 unit = 5 m, i.e. 500 m = 100 units).
 */
const empireStateRef = (x: number, y: number, rise: number, opacity: number): Item[] => {
  if (rise <= 0.01 || opacity <= 0.01) return [];
  const s = rise;
  const items: Item[] = [];
  // Stepped art-deco tiers (roof at 76 units = 381 m; spire tip at 89 units = 443 m)
  items.push(
    ...cbox(x, y, 0, 26, 20, 12 * s, { fill: C.city, stroke: C.inkSoft, sw: 0.9, opacity }),
    ...cbox(x, y, 12 * s, 18, 14, 42 * s, { fill: C.city, stroke: C.inkSoft, sw: 0.9, opacity }),
    ...cbox(x, y, 54 * s, 12, 10, 16 * s, { fill: C.mass, stroke: C.inkSoft, sw: 0.9, opacity }),
    ...cbox(x, y, 70 * s, 7, 7, 6.2 * s, { fill: C.massTop, stroke: C.inkSoft, sw: 0.9, opacity }),
    {
      kind: "line",
      pts: [
        [x, y, 76.2 * s],
        [x, y, 88.6 * s],
      ],
      stroke: C.ink,
      sw: 1.6,
      opacity,
      bias: 12,
    },
  );
  return items;
};

export type LineOpts = {
  /** 0..1 vertical rise of the twin 500 m mirrored walls (100 units = 500 m) */
  rise?: number;
  /** Solid built length along X (metres in model space, max 280) */
  solidLen?: number;
  /** 0..1 dashed vermilion ghost extending across full 170 km model corridor */
  ghostFull?: number;
  /** 0..1 shows Empire State Building scale comparison beside The Line */
  empireState?: number;
  /** 0..1 shows high-speed underground rail line streaking beneath */
  rail?: number;
  /** 0..1 shows excavated desert trench + foundation piles + cranes */
  trench?: number;
  /** 0..1 shows the suspended 350 m World Cup stadium ghost inside The Line */
  stadium?: number;
  /** 0..1 overall opacity */
  opacity?: number;
  /** animation clock in seconds */
  time?: number;
};

/** Parameterized isometric model of The Line (twin 500 m mirror slabs, trench, ghost, stadium). */
export const theLineModel = (opts: LineOpts = {}): Item[] => {
  const op = opts.opacity ?? 1;
  if (op <= 0.01) return [];
  const items: Item[] = [];
  const t = opts.time ?? 0;

  const rise = opts.rise ?? 1;
  const solidLen = opts.solidLen ?? 240;
  const ghostFull = opts.ghostFull ?? 0;
  const wallH = 100 * rise; // 100 model units = 500 metres tall
  const gapY = 20; // center-to-center spacing of the two parallel walls (200 m scaled)
  const thick = 5.5;
  const startX = -128; // starts right at the Red Sea coast edge

  // -------------------------------------------------------------------------
  // 1. Excavated desert trench + foundation piles + tower cranes
  // -------------------------------------------------------------------------
  const tr = opts.trench ?? 0;
  if (tr > 0.01) {
    const tLen = 190 * tr;
    // Recessed dark earth cut
    items.push({
      kind: "poly",
      ground: true,
      flat: true,
      pts: [
        [startX, -20, 0.3],
        [startX + tLen, -20, 0.3],
        [startX + tLen, 20, 0.3],
        [startX, 20, 0.3],
      ],
      fill: TRENCH_DARK,
      stroke: C.ink,
      sw: 1.4,
      opacity: op * tr,
    });
    // Stepped earthwork lip lines
    for (const ey of [-26, 26]) {
      items.push({
        kind: "line",
        ground: true,
        pts: [
          [startX, ey, 0.35],
          [startX + tLen, ey, 0.35],
        ],
        stroke: C.inkSoft,
        sw: 1.0,
        dash: "6 5",
        opacity: op * tr * 0.85,
      });
    }
    // Concrete foundation pile stubs dotting the trench floor
    for (let px = startX + 12; px < startX + tLen - 8; px += 14) {
      for (const py of [-10, 0, 10]) {
        items.push({
          kind: "dot",
          p: [px, py, 1.2],
          r: 1.8,
          fill: C.ink,
          opacity: op * tr * 0.85,
          bias: 4,
        });
      }
    }
    // Tower cranes standing along the trench rim
    items.push(
      ...crane(startX + 34, -32, { h: 52, jib: 26, angle: 0.6, opacity: op * tr }),
      ...crane(startX + 104, 34, { h: 48, jib: 24, angle: -2.2, opacity: op * tr }),
      ...crane(startX + 162, -30, { h: 44, jib: 22, angle: 1.4, opacity: op * tr }),
    );
  }

  // -------------------------------------------------------------------------
  // 2. Solid Twin Mirrored Walls (each wallH tall, solidLen long)
  // -------------------------------------------------------------------------
  if (solidLen > 1 && wallH > 0.5) {
    const cx = startX + solidLen / 2;
    for (const wy of [-gapY / 2, gapY / 2]) {
      items.push(
        ...cbox(cx, wy, 0, solidLen, thick, wallH, {
          fill: MIRROR_FACE,
          stroke: C.ink,
          sw: 1.3,
          opacity: op,
        }),
      );
      // Crisp vertical mirrored facade module ribs
      const step = Math.max(12, Math.min(24, solidLen / 6));
      for (let rx = startX + step; rx < startX + solidLen - 2; rx += step) {
        items.push({
          kind: "line",
          pts: [
            [rx, wy + thick / 2 + 0.2, 0],
            [rx, wy + thick / 2 + 0.2, wallH],
          ],
          stroke: mix(C.ink, MIRROR_TOP, 0.55),
          sw: 0.75,
          opacity: op * 0.8,
          bias: 6,
        });
      }
    }

    // Lush green interior canopy strip + skybridges between the twin walls
    if (rise > 0.35) {
      const innerOp = op * Math.min(1, (rise - 0.35) / 0.4);
      items.push(
        ...cbox(cx, 0, 1, Math.max(2, solidLen - 2), gapY - thick - 1, 5, {
          fill: C.tree,
          stroke: C.treeDark,
          sw: 0.8,
          opacity: innerOp,
        }),
      );
      // Connecting elevated skybridges inside the canyon
      const bridges = Math.max(1, Math.floor(solidLen / 38));
      for (let b = 0; b < bridges; b++) {
        const bx = startX + ((b + 0.5) / bridges) * solidLen;
        items.push(
          ...cbox(bx, 0, wallH * 0.55, 6, gapY - thick, 3.5, {
            fill: C.massTop,
            stroke: C.ink,
            sw: 0.8,
            opacity: innerOp,
          }),
        );
      }
    }
  }

  // -------------------------------------------------------------------------
  // 3. Dashed Vermilion 170 km Unbuilt Ghost Corridor
  // -------------------------------------------------------------------------
  if (ghostFull > 0.01) {
    const fullLen = 285;
    const gx0 = startX;
    const gx1 = startX + fullLen;
    const gh = 92; // towering ghost elevation
    for (const wy of [-gapY / 2, gapY / 2]) {
      // Bottom & top dashed outline rails
      items.push(
        {
          kind: "line",
          pts: [
            [gx0, wy, 1],
            [gx1, wy, 1],
          ],
          stroke: C.accent,
          sw: 2.0,
          dash: "8 6",
          progress: ghostFull,
          opacity: op * 0.9,
          bias: 12,
        },
        {
          kind: "line",
          pts: [
            [gx0, wy, gh],
            [gx1, wy, gh],
          ],
          stroke: C.accent,
          sw: 2.4,
          dash: "9 6",
          progress: ghostFull,
          opacity: op * 0.95,
          bias: 14,
        },
      );
      // Translucent ghost facade wash
      items.push({
        kind: "poly",
        flat: true,
        pts: [
          [gx0, wy, 1],
          [lerp(gx0, gx1, ghostFull), wy, 1],
          [lerp(gx0, gx1, ghostFull), wy, gh],
          [gx0, wy, gh],
        ],
        fill: C.accent,
        fillOpacity: 0.07,
        opacity: op,
        bias: 8,
      });
    }
    // Vertical dashed module ribs along the ghost corridor
    for (let i = 0; i <= 10; i++) {
      const f = i / 10;
      if (f > ghostFull) break;
      const rx = lerp(gx0, gx1, f);
      items.push({
        kind: "line",
        pts: [
          [rx, gapY / 2, 1],
          [rx, gapY / 2, gh],
        ],
        stroke: C.accent,
        sw: 1.2,
        dash: "5 5",
        opacity: op * 0.65,
        bias: 13,
      });
    }
  }

  // -------------------------------------------------------------------------
  // 4. High-Speed Underground Rail Line (vermilion transit spine + train dot)
  // -------------------------------------------------------------------------
  const railP = opts.rail ?? 0;
  if (railP > 0.01) {
    items.push({
      kind: "line",
      pts: [
        [startX - 4, 0, -4],
        [startX + solidLen + 4, 0, -4],
      ],
      stroke: C.accent,
      sw: 3.2,
      progress: railP,
      opacity: op,
      bias: 16,
    });
    const trainX = lerp(startX + 4, startX + solidLen - 4, (t * 0.45) % 1);
    items.push({
      kind: "dot",
      p: [trainX, 0, -4],
      r: 3.8,
      fill: C.accent,
      stroke: C.massTop,
      sw: 1.2,
      opacity: op * railP,
      bias: 18,
    });
  }

  // -------------------------------------------------------------------------
  // 5. Empire State Building Reference (381 m roof / 443 m spire vs 500 m wall)
  // -------------------------------------------------------------------------
  const emp = opts.empireState ?? 0;
  if (emp > 0.01) {
    items.push(...empireStateRef(-42, 68, emp, op));
    // Dashed 500 m datum comparison line across top
    items.push({
      kind: "line",
      pts: [
        [-42, 12, 100],
        [-42, 68, 100],
      ],
      stroke: C.accent,
      sw: 1.8,
      dash: "5 5",
      progress: emp,
      opacity: op * 0.9,
      bias: 15,
    });
  }

  // -------------------------------------------------------------------------
  // 6. Suspended 350 m NEOM World Cup Stadium Ghost (elevated bowl at z = 70)
  // -------------------------------------------------------------------------
  const stad = opts.stadium ?? 0;
  if (stad > 0.01) {
    const sx = -20;
    const sy = 0;
    const sz = 70; // 350 m above ground
    items.push(
      {
        kind: "poly",
        flat: true,
        pts: ellipse(26, 14, sz, 24, sx, sy),
        fill: C.accent,
        fillOpacity: 0.16 * stad,
        stroke: C.accent,
        sw: 2.4,
        dash: "6 5",
        opacity: op * stad,
        bias: 20,
      },
      {
        kind: "line",
        pts: close(ellipse(18, 9, sz + 2, 20, sx, sy)),
        stroke: C.ink,
        sw: 1.5,
        dash: "4 4",
        opacity: op * stad * 0.85,
        bias: 21,
      },
    );
  }

  return items;
};

/**
 * Schematic isometric map of the 26,500 km² NEOM region showing what survived:
 * - Oxagon (octagonal industrial port — operational, solid!)
 * - Green Hydrogen complex (tanks + turbines — ~90% built, solid!)
 * - Sindalah (Red Sea luxury island — debuted 2024, solid!)
 * - The Line (dashed ghost corridor — paused!)
 * - Trojena (mountain ski peak — dimmed, Winter Games moved!)
 */
export const neomRegionMap = (opts: { progress?: number; opacity?: number } = {}): Item[] => {
  const op = opts.opacity ?? 1;
  if (op <= 0.01) return [];
  const p = opts.progress ?? 1;
  const items: Item[] = [];

  // Base terrain + sea
  items.push(...desertPlate({ opacity: op, sea: true }));

  // 1. SINDALAH — Red Sea island offshore (-162, 18)
  items.push(
    ...cbox(-162, 18, 0.5, 22, 14, 3.5 * p, {
      fill: C.stone,
      stroke: C.ink,
      sw: 1.2,
      opacity: op,
    }),
    ...cbox(-162, 18, 4 * p, 8, 6, 6 * p, {
      fill: C.massTop,
      stroke: C.ink,
      sw: 0.9,
      opacity: op,
    }),
  );

  // 2. OXAGON & PORT OF NEOM — coastal octagonal hub (-118, 86)
  const ox = -118;
  const oy = 86;
  const oct = ellipse(32, 32, 4 * p, 8, ox, oy);
  items.push({
    kind: "poly",
    flat: true,
    pts: oct,
    fill: C.massTop,
    stroke: C.ink,
    sw: 1.8,
    opacity: op,
    bias: 8,
  });
  items.push(
    ...cbox(ox - 10, oy - 6, 4 * p, 14, 10, 12 * p, { fill: C.city, stroke: C.ink, sw: 1.0, opacity: op }),
    ...cbox(ox + 10, oy + 6, 4 * p, 12, 12, 16 * p, { fill: C.accent, stroke: C.ink, sw: 1.0, opacity: op }),
  );

  // 3. GREEN HYDROGEN COMPLEX — inland next to Oxagon (-52, 74)
  const hx = -52;
  const hy = 74;
  items.push(
    ...cbox(hx, hy, 0.5, 42, 32, 4 * p, { fill: C.site, stroke: C.ink, sw: 1.2, opacity: op }),
    ...cbox(hx - 10, hy - 4, 4.5 * p, 12, 12, 18 * p, { fill: C.massTop, stroke: C.ink, sw: 1.1, opacity: op }),
    ...cbox(hx + 10, hy - 4, 4.5 * p, 12, 12, 18 * p, { fill: C.massTop, stroke: C.ink, sw: 1.1, opacity: op }),
    {
      kind: "line",
      pts: [
        [ox + 26, oy - 6, 6],
        [hx - 18, hy, 6],
      ],
      stroke: C.accent,
      sw: 2.6,
      progress: p,
      opacity: op,
      bias: 12,
    },
  );

  // 4. THE LINE — dashed vermilion ghost cutting east across the desert (y = -18)
  items.push({
    kind: "line",
    pts: [
      [-126, -18, 4],
      [148, -18, 4],
    ],
    stroke: C.accent,
    sw: 3.0,
    dash: "9 7",
    progress: p,
    opacity: op * 0.72,
    bias: 12,
  });

  // 5. TROJENA — mountain peak to the northeast (96, -86), muted
  const tx = 96;
  const ty = -86;
  const peak: V3 = [tx, ty, 52 * p];
  const basePts: V3[] = [
    [tx - 38, ty - 28, 0.5],
    [tx + 38, ty - 28, 0.5],
    [tx + 38, ty + 28, 0.5],
    [tx - 38, ty + 28, 0.5],
  ];
  for (let i = 0; i < 4; i++) {
    items.push({
      kind: "poly",
      pts: [basePts[i], basePts[(i + 1) % 4], peak],
      fill: C.bowl,
      stroke: C.inkSoft,
      sw: 1.0,
      opacity: op * 0.7,
      bias: 6,
    });
  }

  return items;
};
