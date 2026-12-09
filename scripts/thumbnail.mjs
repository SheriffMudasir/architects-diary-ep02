// Render the 1080x1920 Instagram Reel cover thumbnail for an episode.
//   npm run thumbnail -- ep03              -> out/ep03-thumbnail.png
//   npm run thumbnail -- ep03 path/out.png -> custom output path
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";

const [ep, customOut] = process.argv.slice(2);
if (!ep || !/^ep\d+$/.test(ep)) throw new Error("usage: npm run thumbnail -- <ep> [out.png]");

const idxFile = `src/${ep}/index.ts`;
if (!fs.existsSync(idxFile)) throw new Error(`No episode at ${idxFile}`);
const src = fs.readFileSync(idxFile, "utf8");
const m = /compositionId:\s*"([^"]+)"/.exec(src);
if (!m) throw new Error(`No compositionId in ${idxFile}`);

const id = `${m[1]}Thumb`;
const out = customOut ?? `out/${ep}-thumbnail.png`;
fs.mkdirSync(path.dirname(out), { recursive: true });

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const browserExecutable = process.env.REMOTION_BROWSER ?? null;
const composition = await selectComposition({ serveUrl, id, browserExecutable, inputProps: { episodeId: ep } });
await renderStill({ serveUrl, composition, frame: 0, output: out, inputProps: composition.props, browserExecutable });
console.log(`saved ${out}`);
