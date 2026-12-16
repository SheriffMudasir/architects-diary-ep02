// Generate 9:16 vertical editorial videos with Gemini Omni 1.2 Flash via Interactions API.
// Usage:
//   env -u GEMINI_API_KEY node --env-file-if-exists=.env scripts/omni-video.mjs <ep> <name> "<prompt>" [durationSec=8]
import fs from "node:fs";
import path from "node:path";
import { requireKey } from "./lib.mjs";

const [ep, name, prompt, durArg] = process.argv.slice(2);
if (!ep || !name || !prompt) {
  console.error('usage: node scripts/omni-video.mjs <ep> <name> "<prompt>" [durationSec=8]');
  process.exit(1);
}
const durationSec = Math.max(3, Math.min(15, Number(durArg ?? 8)));
const key = requireKey("gemini", "Gemini Omni 1.2 video");
const outDir = path.join("public", ep, "media");
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, `${name}.mp4`);

if (fs.existsSync(outFile) && fs.statSync(outFile).size > 50_000) {
  console.log(`cached ${outFile}`);
  process.exit(0);
}

console.log(`generating ${outFile} (${durationSec}s 9:16 720p via gemini-omni-1.2-flash)...`);
let lastErr = null;
for (let attempt = 1; attempt <= 3; attempt++) {
  try {
    const res = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        model: "gemini-omni-1.2-flash",
        input: prompt,
        response_modalities: ["video"],
        response_format: {
          type: "video",
          aspect_ratio: "9:16",
          resolution: "720p",
          duration: `${durationSec}s`,
        },
      }),
      signal: AbortSignal.timeout(240_000),
    });
    if (!res.ok) {
      const txt = await res.text();
      if (attempt < 3 && (res.status === 429 || res.status >= 500)) {
        console.warn(`  HTTP ${res.status}, retrying in ${attempt * 5}s...`);
        await new Promise((r) => setTimeout(r, attempt * 5000));
        continue;
      }
      throw new Error(`HTTP ${res.status}: ${txt.slice(0, 600)}`);
    }
    const j = await res.json();
    let vid = null;
    for (const step of j.steps ?? []) {
      if (step.data && /video/i.test(step.mime_type || step.type || "")) vid = step;
      for (const c of step.content ?? []) {
        if (c.data && /video/i.test(c.mime_type || c.type || "")) vid = c;
      }
    }
    for (const o of j.outputs ?? []) {
      if (o.data && /video/i.test(o.mime_type || o.type || "")) vid = o;
    }
    if (!vid?.data) {
      throw new Error("No video data found in response: " + JSON.stringify(j).slice(0, 500));
    }
    fs.writeFileSync(outFile, Buffer.from(vid.data, "base64"));
    console.log(`saved ${outFile} (${(fs.statSync(outFile).size / 1e6).toFixed(1)} MB)`);
    process.exit(0);
  } catch (err) {
    lastErr = err;
    if (attempt < 3) {
      console.warn(`  attempt ${attempt} failed (${err.message}), retrying...`);
      await new Promise((r) => setTimeout(r, attempt * 4000));
    }
  }
}
console.error("FAILED:", lastErr);
process.exit(1);
