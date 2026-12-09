import type { EpisodeDef } from "../shared/types";
import { W } from "../theme";
import { oceanPlate, palmIsland } from "./models";
import { SCRIPT } from "./script";
import { camAt, worldAt } from "./world";

export const EP03: EpisodeDef = {
  ...SCRIPT,
  compositionId: "Ep03PalmJumeirah",
  worldAt,
  camAt,
  thumbnail: {
    eyebrow: "DUBAI · 2001 – 2026",
    titleLines: ["Palm Jumeirah:", "Built on sand."],
    accentLine: "Zero from the desert.",
    footerLeft: "ISOMETRIC EXPLAINER",
    footerRight: "17 FRONDS · ≈2× COASTLINE",
    cam: { yaw: 0.44, scale: 2.95, target: [0, -10, 8], sx: W / 2, sy: 1055 },
    items: [
      ...oceanPlate({ opacity: 1, mainland: 1, stagnant: 0 }),
      ...palmIsland({
        trunk: 1,
        fronds: 1,
        breakwater: 1,
        gapCut: 1,
        tidalFlow: 0.92,
        buildings: 1,
        monorail: 1,
        opacity: 1,
        time: 2.4,
      }),
    ],
    callouts: [
      { text: "94M m³ SEA SAND", at: [-102, 54, 18], tone: "accent" },
      { text: "100 M TIDAL GAPS", at: [122, -52, 18], tone: "ink" },
      { text: "NO CONCRETE BASE", at: [0, -138, 38], tone: "paper" },
    ],
  },
};
