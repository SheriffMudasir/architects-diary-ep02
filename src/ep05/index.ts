import type { EpisodeDef } from "../shared/types";
import { SCRIPT } from "./script";
import { camAt, worldAt } from "./world";

export const EP05: EpisodeDef = {
  ...SCRIPT,
  compositionId: "Ep05ZahaTektonik",
  worldAt,
  camAt,
  thumbnail: {
    eyebrow: "ARCHITECTURAL ASSOCIATION · 1976–77",
    titleLines: ["Zaha Hadid's", "Rebel Thesis:"],
    accentLine: "89 Degrees",
    footerLeft: "MALEVICH'S TEKTONIK",
    footerRight: "14 LEVELS · RIVER THAMES",
    heroImage: "ep05/media/ai-thames-tektonik.jpg",
  },
};
