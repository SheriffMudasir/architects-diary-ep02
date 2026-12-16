// Dynamic multi-cut 3D world & camera choreography for Episode 05.
// Cuts between fresh isometric angles and animated states every ~2.5–3 seconds
// so the background 3D stage is ALWAYS alive and shifting between media beats.
import { type Cam, clamp01, ease, easeOut } from "../iso/engine";
import type { Timeline } from "../shared/timeline";
import type { Tag, World } from "../shared/types";
import {
  architektonAlpha,
  bedfordSquare,
  boxVs89,
  diagonalStaircase,
  planetOrbit,
  portHouseEcho,
  suprematistWorld,
  tagPoint,
  tektonikHotel,
  thamesSite,
  vitraFireStation,
} from "./models";

const seg = (x: number, a: number, b: number) => clamp01((x - a) / Math.max(1e-6, b - a));
const smooth = (x: number, a: number, b: number) => ease(seg(x, a, b));
const deg = (d: number) => (d * Math.PI) / 180;

export const worldAt = (tl: Timeline, t: number): World => {
  const b = tl.beats.find((x) => t >= x.start && t < x.end) ?? tl.beats[tl.beats.length - 1];
  const local = clamp01((t - b.start) / Math.max(0.01, b.end - b.start));
  const tags: Tag[] = [];

  switch (b.id) {
    case "hook": {
      const explode = easeOut(seg(local, 0.05, 0.55)) * 0.5 + Math.sin(t * 2.2) * 0.08;
      const items = [...thamesSite(true), ...tektonikHotel(t, 1, 0.35, explode)];
      tags.push({
        key: "t1",
        text: "HUNGERFORD BRIDGE · 1976",
        at: tagPoint(-2.8, 0, 5.2),
        opacity: smooth(local, 0.04, 0.14) * (1 - smooth(local, 0.28, 0.36)),
        tone: "accent",
        dy: -16,
      });
      return { items, tags };
    }

    case "bedford": {
      const items = bedfordSquare(0.3 + easeOut(seg(local, 0.1, 0.8)) * 0.9);
      tags.push({ key: "aa", text: "36 BEDFORD SQUARE · AA", at: tagPoint(0, 0, 6.9), opacity: smooth(local, 0.05, 0.18) * (1 - smooth(local, 0.42, 0.5)), tone: "ink", dy: -18 });
      return { items, tags };
    }

    case "unit9": {
      const items = local < 0.55 ? bedfordSquare(1.2) : suprematistWorld(t, "cloud");
      tags.push({ key: "u9", text: "DIPLOMA UNIT 9 STUDIO", at: tagPoint(0, 0, 6.9), opacity: smooth(local, 0.06, 0.16) * (1 - smooth(local, 0.45, 0.53)), tone: "accent", dy: -18 });
      return { items, tags };
    }

    case "malevich": {
      const items = suprematistWorld(t * 0.8, local < 0.65 ? "square" : "cloud");
      tags.push({
        key: "bs",
        text: "BLACK SQUARE · 1915",
        at: tagPoint(0, 0, 1.4),
        opacity: smooth(local, 0.06, 0.18) * (1 - smooth(local, 0.32, 0.4)),
        tone: "ink",
        dy: -22,
      });
      return { items, tags };
    }

    case "suprematism": {
      const items = suprematistWorld(t * 1.4, "cloud");
      return { items, tags };
    }

    case "arkhitekton": {
      const hover = 0.25 + ease(seg(local, 0.05, 0.85)) * 0.85;
      const items = architektonAlpha(t * 1.3, hover);
      tags.push({
        key: "al",
        text: "NO SITE · NO SCALE · NO FUNCTION",
        at: tagPoint(-1.8, 0, 4.9),
        opacity: smooth(local, 0.04, 0.12) * (1 - smooth(local, 0.24, 0.32)),
        tone: "accent",
        dy: -16,
      });
      return { items, tags };
    }

    case "brief": {
      const drop = easeOut(seg(local, 0.35, 0.85));
      const items = [...thamesSite(true), ...(drop > 0.02 ? tektonikHotel(t, drop, 0.15, 0) : [])];
      tags.push({ key: "nb", text: "NORTH BANK", at: tagPoint(-5.8, -1.5, 2.9), opacity: smooth(local, 0.04, 0.14) * (1 - smooth(local, 0.3, 0.38)), tone: "ink", dy: -14 });
      tags.push({ key: "sb", text: "SOUTH BANK", at: tagPoint(5.8, 1.5, 2.5), opacity: smooth(local, 0.08, 0.18) * (1 - smooth(local, 0.3, 0.38)), tone: "ink", dy: -14 });
      return { items, tags };
    }

    case "hotel": {
      const items = [...thamesSite(true), ...tektonikHotel(t, 1, 0.45, 0.08)];
      return { items, tags };
    }

    case "tictic": {
      const tictic = 0.3 + easeOut(seg(local, 0.05, 0.25)) * 0.9;
      const items = [...thamesSite(true), ...tektonikHotel(t * 1.4, 1, tictic, 0.18 + Math.sin(t * 2.5) * 0.06)];
      const tagFade = smooth(local, 0.05, 0.14) * (1 - smooth(local, 0.32, 0.4));
      tags.push({ key: "h1", text: "14-LEVEL HOTEL SLABS", at: tagPoint(-2.8, 0, 5.5), opacity: tagFade, tone: "accent", dy: -18 });
      tags.push({ key: "h2", text: "RIVER CLUB & PROMENADE", at: tagPoint(2.6, 0.1, 5.1), opacity: tagFade, tone: "ink", dy: -18 });
      return { items, tags };
    }

    case "painting": {
      const explode = 0.2 + ease(seg(local, 0.1, 0.85)) * 0.95;
      const items = [...thamesSite(true), ...tektonikHotel(t, 1, 0.2, explode)];
      return { items, tags };
    }

    case "canvas": {
      const items = [...thamesSite(true), ...tektonikHotel(t * 1.2, 1, 0.3, 0.75 + Math.sin(t * 2) * 0.12)];
      return { items, tags };
    }

    case "orbit": {
      const items = planetOrbit(t * 1.5);
      return { items, tags };
    }

    case "deg89": {
      const shatter = 0.25 + easeOut(seg(local, 0.08, 0.7)) * 0.95;
      const items = boxVs89(t * 1.4, shatter);
      return { items, tags };
    }

    case "staircase": {
      const items = diagonalStaircase(t * 1.5);
      tags.push({
        key: "st",
        text: "REDUCING HEADROOM",
        at: tagPoint(1.5, -0.7, 4.8),
        opacity: smooth(local, 0.05, 0.15) * (1 - smooth(local, 0.3, 0.38)),
        tone: "accent",
        dy: -14,
      });
      return { items, tags };
    }

    case "paper": {
      const items = boxVs89(t * 1.3, 1.0);
      return { items, tags };
    }

    case "vitra": {
      const items = vitraFireStation(t * 1.4);
      tags.push({
        key: "vf",
        text: "VITRA FIRE STATION · 1993",
        at: tagPoint(1.4, -0.8, 3.2),
        opacity: smooth(local, 0.03, 0.12) * (1 - smooth(local, 0.24, 0.3)),
        tone: "accent",
        dy: -18,
      });
      return { items, tags };
    }

    case "pritzker": {
      const items = portHouseEcho(t * 1.3);
      return { items, tags };
    }

    case "coda":
    default: {
      const items = [...thamesSite(true), ...tektonikHotel(t * 1.2, 1, 0.35, 0.22)];
      return { items, tags };
    }
  }
};

// Multi-angle camera cuts every ~3 seconds so even 3D-only moments feel like dynamic cinema!
const SHOT_YAWS = [-26, 18, -42, 8, -16];
const SHOT_SCALES = [1.0, 1.18, 0.92, 1.12, 1.04];

export const camAt = (tl: Timeline, t: number, sx: number, sy: number): Cam => {
  const b = tl.beats.find((x) => t >= x.start && t < x.end) ?? tl.beats[tl.beats.length - 1];
  const elapsed = Math.max(0, t - b.start);
  const shotIdx = Math.floor(elapsed / 3.0) % SHOT_YAWS.length;
  const shotLocal = (elapsed % 3.0) / 3.0;

  let baseYaw = SHOT_YAWS[shotIdx];
  let baseScale = 64;
  let target: [number, number, number] = [0, 0, 1.8];

  switch (b.id) {
    case "hook":
    case "brief":
    case "hotel":
    case "tictic":
    case "painting":
    case "canvas":
    case "coda":
      baseScale = 58;
      target = [0, 0, 2.1];
      break;
    case "bedford":
    case "unit9":
      baseScale = 68;
      target = [0, 0, 2.4];
      break;
    case "malevich":
    case "suprematism":
    case "orbit":
      baseYaw = 28 + shotIdx * 34;
      baseScale = 72;
      target = [0, 0, 1.9];
      break;
    case "arkhitekton":
    case "staircase":
      baseScale = 74;
      target = [0, 0, 1.9];
      break;
    case "deg89":
    case "paper":
    case "vitra":
    case "pritzker":
      baseScale = 68;
      target = [0.2, 0, 1.8];
      break;
  }

  // Smooth continuous drift within each 3-second shot + sharp cut between shots
  const yawDeg = baseYaw + shotLocal * 12;
  const scale = baseScale * SHOT_SCALES[shotIdx] * (1 + shotLocal * 0.05);

  return { yaw: deg(yawDeg), scale, target, sx, sy };
};
