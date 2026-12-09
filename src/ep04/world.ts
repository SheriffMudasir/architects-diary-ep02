// Storyboard for Episode 04 — "What Really Happened to NEOM?"
// All animation is driven by beatClock(tl, t) so it stays locked to narration timing.
import { ease, easeOut, Item, lerp } from "../iso/engine";
import { beatClock, makeCamAt, Shot } from "../shared/camera";
import { Timeline } from "../shared/timeline";
import { Tag, World } from "../shared/types";
import { desertPlate, neomRegionMap, theLineModel } from "./models";

const SHOTS: Record<string, Shot> = {
  hook: { yaw: 0.38, scale: 2.35, target: [0, 0, 38], drift: 0.04, zoom: 0.012 },
  region: { yaw: 0.48, scale: 2.05, target: [-15, 6, 12], drift: 0.03 },
  specs: { yaw: 0.34, scale: 2.55, target: [-24, 18, 46], drift: -0.025 },
  promise: { yaw: 0.52, scale: 2.65, target: [-10, 0, 42], drift: 0.03 },
  cut: { yaw: 0.72, scale: 2.05, target: [12, 0, 32], drift: 0.02 },
  audit: { yaw: 0.68, scale: 2.1, target: [6, 0, 34], drift: -0.02 },
  pause: { yaw: 0.42, scale: 2.45, target: [-28, 0, 26], drift: 0.025 },
  dominoes: { yaw: 0.32, scale: 2.45, target: [-20, 0, 50], drift: -0.025 },
  pif: { yaw: 0.55, scale: 2.0, target: [-10, 4, 18], drift: 0.02 },
  survived: { yaw: 0.42, scale: 2.25, target: [-68, 52, 12], drift: 0.03 },
  lesson: { yaw: 0.36, scale: 2.35, target: [-22, 0, 34], drift: 0.035 },
  outro: { yaw: 0.44, scale: 2.1, target: [0, 0, 36], drift: 0.03, zoom: -0.008 },
};

export const camAt = makeCamAt(SHOTS);

export const worldAt = (tl: Timeline, t: number): World => {
  const { fr, since } = beatClock(tl, t);
  const items: Item[] = [];
  const tags: Tag[] = [];

  // =========================================================================
  // BEATS 2 (region), 9 (pif), 10 (survived) — NEOM 26,500 km² Regional Map
  // =========================================================================
  if ((since("region") && !since("specs")) || (since("pif") && !since("lesson"))) {
    const isReg = !since("specs");
    const isSurv = since("survived");
    const p = isReg ? easeOut(fr("region", 0.08, 0.72)) : 1;
    items.push(...neomRegionMap({ progress: p, opacity: 1 }));

    if (isReg) {
      tags.push(
        {
          key: "reg-line",
          text: "THE LINE · 170 KM",
          at: [18, -18, 16],
          opacity: fr("region", 0.16, 0.34) * (1 - fr("region", 0.42, 0.48)),
          tone: "accent",
        },
        {
          key: "reg-size",
          text: "26,500 KM² · TABUK",
          at: [-60, 74, 24],
          opacity: fr("region", 0.1, 0.26) * (1 - fr("region", 0.42, 0.48)),
          tone: "paper",
        },
      );
    } else if (!isSurv) {
      tags.push({
        key: "pif-tag",
        text: "REPRIORITISED · POST-2030",
        at: [10, -18, 16],
        opacity: fr("pif", 0.65, 0.82),
        tone: "paper",
      });
    } else {
      tags.push(
        {
          key: "ox-tag",
          text: "PORT OF NEOM · ACTIVE",
          at: [-118, 86, 26],
          opacity: fr("survived", 0.08, 0.24) * (1 - fr("survived", 0.38, 0.44)),
          tone: "ink",
          align: "right",
        },
        {
          key: "h2-tag",
          text: "$8.4B GREEN HYDROGEN",
          at: [-52, 74, 28],
          opacity: fr("survived", 0.18, 0.32) * (1 - fr("survived", 0.38, 0.44)),
          tone: "accent",
          align: "left",
        },
        {
          key: "sin-tag",
          text: "SINDALAH · DEBUTED",
          at: [-162, 18, 16],
          opacity: fr("survived", 0.22, 0.36) * (1 - fr("survived", 0.38, 0.44)),
          tone: "paper",
        },
      );
    }
    return { items, tags };
  }

  // =========================================================================
  // ALL OTHER BEATS — THE LINE ISOMETRIC MODEL
  // =========================================================================
  let rise = 1;
  let solidLen = 240;
  let ghostFull = 0;
  let empireState = 0;
  let rail = 0;
  let trench = 0;
  let stadium = 0;

  if (!since("region")) {
    // Beat 1 (hook): Twin mirrored walls rise dramatically from empty desert
    rise = easeOut(fr("hook", 0.34, 0.85));
    solidLen = 230;
    tags.push({
      key: "hook-neom",
      text: "NEOM · THE LINE",
      at: [-10, 0, 108],
      opacity: fr("hook", 0.55, 0.72),
      tone: "paper",
    });
  } else if (!since("promise")) {
    // Beat 3 (specs): 500 m mirror slabs beside the Empire State Building (381 m / 443 m)
    rise = easeOut(fr("specs", 0.04, 0.45));
    solidLen = 210;
    empireState = easeOut(fr("specs", 0.12, 0.46));
    tags.push(
      {
        key: "h500",
        text: "THE LINE · 500 M TALL",
        at: [-20, 0, 108],
        opacity: fr("specs", 0.12, 0.26) * (1 - fr("specs", 0.48, 0.54)),
        tone: "accent",
      },
      {
        key: "emp",
        text: "EMPIRE STATE · 443 M",
        at: [-42, 68, 94],
        opacity: fr("specs", 0.22, 0.36) * (1 - fr("specs", 0.48, 0.54)),
        tone: "ink",
      },
    );
  } else if (!since("cut")) {
    // Beat 4 (promise): Zero-car vertical city with vermilion high-speed rail streaking beneath
    rise = 1;
    solidLen = 240;
    rail = easeOut(fr("promise", 0.08, 0.45));
    tags.push(
      {
        key: "rail-tag",
        text: "20-MIN HIGH-SPEED RAIL",
        at: [0, 0, -14],
        opacity: fr("promise", 0.15, 0.32) * (1 - fr("promise", 0.44, 0.5)),
        tone: "accent",
      },
      {
        key: "pop-tag",
        text: "9M RESIDENTS · 34 KM²",
        at: [-10, 0, 108],
        opacity: fr("promise", 0.1, 0.26) * (1 - fr("promise", 0.44, 0.5)),
        tone: "paper",
      },
    );
  } else if (!since("audit")) {
    // Beat 5 (cut): THE SCALE REVEAL — solid 170 km collapses into a tiny 2.4 km sliver inside the 170 km ghost!
    const shrink = ease(fr("cut", 0.18, 0.56));
    solidLen = lerp(260, 18, shrink);
    ghostFull = easeOut(fr("cut", 0.08, 0.42));
    rise = 1;
    tags.push(
      {
        key: "g170",
        text: "170 KM PLANNED",
        at: [80, 0, 102],
        opacity: fr("cut", 0.16, 0.3) * (1 - fr("cut", 0.5, 0.56)),
        tone: "accent",
      },
      {
        key: "b24",
        text: "2.4 KM TARGET (1.4%)",
        at: [-118, 0, 108],
        opacity: fr("cut", 0.36, 0.48) * (1 - fr("cut", 0.5, 0.56)),
        tone: "ink",
      },
    );
  } else if (!since("pause")) {
    // Beat 6 (audit): Tiny 2.4 km sliver dwarfed by the dashed 170 km ghost
    solidLen = 18;
    ghostFull = 1;
    rise = 1;
    tags.push({
      key: "aud-tag",
      text: "< 2% OF ORIGINAL LENGTH",
      at: [10, 0, 102],
      opacity: fr("audit", 0.08, 0.26) * (1 - fr("audit", 0.48, 0.54)),
      tone: "accent",
    });
  } else if (!since("dominoes")) {
    // Beat 7 (pause): Excavated desert trench + foundation piles + cranes beneath empty ghost!
    solidLen = 0;
    rise = 0;
    trench = easeOut(fr("pause", 0.05, 0.45));
    ghostFull = 0.85;
    tags.push({
      key: "tr-tag",
      text: "DESERT TRENCH · FOUNDATION PILES",
      at: [-34, 0, 12],
      opacity: fr("pause", 0.05, 0.16) * (1 - fr("pause", 0.08, 0.12)),
      tone: "ink",
    });
  } else if (!since("pif")) {
    // Beat 8 (dominoes): Suspended 350 m World Cup stadium ghost inside wireframe
    solidLen = 0;
    rise = 0;
    trench = 1;
    ghostFull = 0.85;
    stadium = easeOut(fr("dominoes", 0.1, 0.45));
    tags.push({
      key: "stad-tag",
      text: "NEOM STADIUM · 350 M HIGH (SHELVED)",
      at: [-20, 0, 86],
      opacity: fr("dominoes", 0.18, 0.36) * (1 - fr("dominoes", 0.5, 0.56)),
      tone: "accent",
    });
  } else if (!since("outro")) {
    // Beat 11 (lesson): Render vs Gravity — crisp ghost wireframe fading over raw desert trench
    solidLen = 0;
    rise = 0;
    trench = 1;
    ghostFull = lerp(1, 0.4, ease(fr("lesson", 0.25, 0.9)));
    tags.push(
      {
        key: "les-1",
        text: "THE RENDER · 170 KM",
        at: [20, 0, 98],
        opacity: fr("lesson", 0.12, 0.32),
        tone: "accent",
      },
      {
        key: "les-2",
        text: "THE GROUND · DESERT TRENCH",
        at: [-74, 46, 0],
        opacity: fr("lesson", 0.48, 0.7),
        tone: "ink",
      },
    );
  } else {
    // Beat 12 (outro): Iconic lingering ghost of The Line hovering above the excavated desert
    solidLen = 16;
    rise = 0.65;
    trench = 1;
    ghostFull = 1;
    tags.push({
      key: "out-tag",
      text: "NEOM · VISION VS. GRAVITY",
      at: [0, 0, 102],
      opacity: fr("outro", 0.1, 0.28) * (1 - fr("outro", 0.58, 0.64)),
      tone: "paper",
    });
  }

  items.push(...desertPlate({ opacity: 1, sea: true }));
  items.push(
    ...theLineModel({
      rise,
      solidLen,
      ghostFull,
      empireState,
      rail,
      trench,
      stadium,
      opacity: 1,
      time: t,
    }),
  );

  return { items, tags };
};
