// DealHound hand-in: copies app/ and screenshots/ into the output
// directory and writes the dossier buildDossier builds from them.
// Run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The grader mounts /output itself; this program never deletes it —
// it only clears the two subdirectories it owns inside it, so a second
// run writes exactly the same bytes as the first.

import { access, cp, mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  app_max_files: 993,
  app_max_bytes: 16 * 1024 * 1024,
  app_path_max_bytes: 1000,
};

// Fail loudly before copying anything when a required input is missing:
// the site's entry page, or 3 to 4 screenshots.
await access(path.join(repoRoot, "app", "index.html"));
const shots = (await readdir(path.join(repoRoot, "screenshots"))).filter(
  (name) => !name.startsWith("."),
);
if (shots.length < 3 || shots.length > 4) {
  throw new Error(`screenshots/ must hold 3 or 4 images, found ${shots.length}.`);
}

await mkdir(outDir, { recursive: true });

for (const sub of ["app", "screenshots"]) {
  await rm(path.join(outDir, sub), { recursive: true, force: true });
  await cp(path.join(repoRoot, sub), path.join(outDir, sub), {
    recursive: true,
  });
}

const dossier = buildDossier(outDir, caps);
await writeFile(path.join(outDir, "dossier.json"), dossier);

console.log(`DealHound hand-in written to ${outDir} (${dossier.length} byte dossier).`);
