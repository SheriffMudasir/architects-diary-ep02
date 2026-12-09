import type { EpisodeDef } from "../shared/types";
import { SCRIPT } from "./script";
import { camAt, worldAt } from "./world";

export const EP04: EpisodeDef = {
  ...SCRIPT,
  compositionId: "Ep04NeomTheLine",
  worldAt,
  camAt,
  thumbnail: {
    eyebrow: "SAUDI ARABIA · 2017 – 2026",
    titleLines: ["What Really", "Happened"],
    accentLine: "to NEOM?",
    footerLeft: "170 KM PLANNED",
    footerRight: "2.4 KM BUILT · PAUSED",
    heroImage: "ep04/media/neom-desert-trench.jpg",
  },
};
