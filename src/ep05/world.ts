// World & camera choreography for Episode 05 — Zaha Hadid's Malevich's Tektonik.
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
      const items = [...thamesSite(true), ...tektonikHotel(t, 1, 0, easeOut(seg(local, 0.1, 0.7)) * 0.45)];
      tags.push({
        key: "t1",
        text: "HUNGERFORD BRIDGE · 1976",
        at: tagPoint(-2.8, 0, 5.2),
        opacity: smooth(local, 0.08, 0.25) * (1 - smooth(local, 0.44, 0.52)),
        tone: "accent",
        dy: -16,
      });
      return { items, tags };
    }

    case "bedford": {
      const items = bedfordSquare(easeOut(seg(local, 0.2, 0.8)));
      tags.push({ key: "aa", text: "36 BEDFORD SQUARE · AA", at: tagPoint(0, 0, 6.9), opacity: smooth(local, 0.1, 0.3), tone: "ink", dy: -18 });
      return { items, tags };
    }

    case "unit9": {
      const items = bedfordSquare(1.0);
      tags.push({ key: "u9", text: "DIPLOMA UNIT 9 STUDIO", at: tagPoint(0, 0, 6.9), opacity: smooth(local, 0.08, 0.28), tone: "accent", dy: -18 });
      return { items, tags };
    }

    case "malevich": {
      const items = suprematistWorld(local, "square");
      tags.push({
        key: "bs",
        text: "BLACK SQUARE · 1915",
        at: tagPoint(0, 0, 1.3),
        opacity: smooth(local, 0.1, 0.3) * (1 - smooth(local, 0.44, 0.54)),
        tone: "ink",
        dy: -22,
      });
      return { items, tags };
    }

    case "suprematism": {
      const items = suprematistWorld(t, "cloud");
      return { items, tags };
    }

    case "arkhitekton": {
      const hover = ease(seg(local, 0.1, 0.85));
      const items = architektonAlpha(t, hover);
      tags.push({
        key: "al",
        text: "NO SITE · NO SCALE · NO FUNCTION",
        at: tagPoint(-1.8, 0, 4.9),
        opacity: smooth(local, 0.04, 0.14) * (1 - smooth(local, 0.14, 0.22)),
        tone: "accent",
        dy: -16,
      });
      return { items, tags };
    }

    case "brief": {
      const drop = easeOut(seg(local, 0.55, 0.98));
      const items = [...thamesSite(true), ...(drop > 0.02 ? tektonikHotel(t, drop, 0, 0) : [])];
      tags.push({ key: "nb", text: "NORTH BANK", at: tagPoint(-5.8, -1.5, 2.9), opacity: smooth(local, 0.06, 0.2) * (1 - smooth(local, 0.18, 0.26)), tone: "ink", dy: -14 });
      tags.push({ key: "sb", text: "SOUTH BANK", at: tagPoint(5.8, 1.5, 2.5), opacity: smooth(local, 0.06, 0.2) * (1 - smooth(local, 0.18, 0.26)), tone: "ink", dy: -14 });
      return { items, tags };
    }

    case "hotel": {
      const items = [...thamesSite(true), ...tektonikHotel(t, 1, 0.2, 0)];
      return { items, tags };
    }

    case "tictic": {
      const tictic = easeOut(seg(local, 0.08, 0.35));
      const items = [...thamesSite(true), ...tektonikHotel(t, 1, tictic, 0.12)];
      const tagFade = smooth(local, 0.08, 0.22) * (1 - smooth(local, 0.5, 0.58));
      tags.push({ key: "h1", text: "14-LEVEL HOTEL SLABS", at: tagPoint(-2.8, 0, 5.5), opacity: tagFade, tone: "accent", dy: -18 });
      tags.push({ key: "h2", text: "RIVER CLUB & PROMENADE", at: tagPoint(2.6, 0.1, 5.1), opacity: tagFade, tone: "ink", dy: -18 });
      return { items, tags };
    }

    case "painting": {
      const explode = ease(seg(local, 0.15, 0.9));
      const items = [...thamesSite(true), ...tektonikHotel(t, 1, 0, explode)];
      return { items, tags };
    }

    case "canvas": {
      const items = [...thamesSite(true), ...tektonikHotel(t, 1, 0, 0.75)];
      return { items, tags };
    }

    case "orbit": {
      const items = planetOrbit(t);
      return { items, tags };
    }

    case "deg89": {
      const shatter = easeOut(seg(local, 0.12, 0.85));
      const items = boxVs89(t, shatter);
      return { items, tags };
    }

    case "staircase": {
      const items = diagonalStaircase(t);
      tags.push({
        key: "st",
        text: "REDUCING HEADROOM",
        at: tagPoint(1.5, -0.7, 4.8),
        opacity: smooth(local, 0.06, 0.2) * (1 - smooth(local, 0.4, 0.48)),
        tone: "accent",
        dy: -14,
      });
      return { items, tags };
    }

    case "paper": {
      const items = boxVs89(t, 1.0);
      return { items, tags };
    }

    case "vitra": {
      const items = vitraFireStation(t);
      tags.push({
        key: "vf",
        text: "VITRA FIRE STATION · 1993",
        at: tagPoint(1.4, -0.8, 3.2),
        opacity: smooth(local, 0.02, 0.1) * (1 - smooth(local, 0.14, 0.2)),
        tone: "accent",
        dy: -18,
      });
      return { items, tags };
    }

    case "pritzker": {
      const items = portHouseEcho(t);
      return { items, tags };
    }

    case "coda":
    default: {
      const items = [...thamesSite(true), ...tektonikHotel(t, 1, 0.15, 0.25)];
      return { items, tags };
    }
  }
};

export const camAt = (tl: Timeline, t: number, sx: number, sy: number): Cam => {
  const b = tl.beats.find((x) => t >= x.start && t < x.end) ?? tl.beats[tl.beats.length - 1];
  const local = clamp01((t - b.start) / Math.max(0.01, b.end - b.start));

  let yawDeg = 35;
  let scale = 64;
  let target: [number, number, number] = [0, 0, 1.6];

  switch (b.id) {
    case "hook":
      yawDeg = -28 + local * 14;
      scale = 58;
      target = [0, 0, 2.2];
      break;
    case "bedford":
    case "unit9":
      yawDeg = -18 + local * 10;
      scale = 68;
      target = [0, 0, 2.5];
      break;
    case "malevich":
    case "suprematism":
      yawDeg = 36 + local * 18;
      scale = 72;
      target = [0, 0, 1.8];
      break;
    case "arkhitekton":
      yawDeg = -24 + local * 16;
      scale = 74;
      target = [0, 0, 1.7];
      break;
    case "brief":
    case "hotel":
    case "tictic":
      yawDeg = -26 + local * 14;
      scale = 58 + local * 4;
      target = [0, 0, 2.0];
      break;
    case "painting":
    case "canvas":
      yawDeg = -20 + local * 14;
      scale = 54;
      target = [0, 0, 2.6];
      break;
    case "orbit":
      yawDeg = 30 + local * 20;
      scale = 68;
      target = [0, 0, 2.0];
      break;
    case "deg89":
    case "paper":
      yawDeg = -20 + local * 14;
      scale = 66;
      target = [0.2, 0, 1.8];
      break;
    case "staircase":
      yawDeg = 40 + local * 14;
      scale = 72;
      target = [0, 0, 2.0];
      break;
    case "vitra":
      yawDeg = -24 + local * 14;
      scale = 68;
      target = [0.3, 0, 1.4];
      break;
    case "pritzker":
      yawDeg = -22 + local * 16;
      scale = 68;
      target = [0, 0, 2.1];
      break;
    case "coda":
    default:
      yawDeg = -26 + local * 16;
      scale = 56 - local * 4;
      target = [0, 0, 2.1];
      break;
  }

  return { yaw: deg(yawDeg), scale, target, sx, sy };
};
