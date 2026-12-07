// Télécharge les photos de la campagne (générées par IA) dans public/images,
// puis les redimensionne et les convertit en JPEG pour le web.
// Lancé automatiquement après `npm install`, ou à la main avec `npm run images`.
// Une image déjà présente n'est pas retéléchargée. En cas d'erreur réseau,
// l'installation continue : il suffit de relancer `npm run images` plus tard.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(readFileSync(join(root, "src/data/images.json"), "utf8"));
const outDir = join(root, "public/images");
const MAX_SIZE = 2000;

let sharp = null;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.warn("images: sharp indisponible, les images seront gardées en taille d'origine.");
}

mkdirSync(outDir, { recursive: true });

const entries = Object.entries(manifest);
let downloaded = 0;
let failed = 0;

for (const [key, { file, remote }] of entries) {
  const target = join(outDir, file);
  if (existsSync(target)) continue;
  try {
    const response = await fetch(remote);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const input = Buffer.from(await response.arrayBuffer());
    const output = sharp
      ? await sharp(input).resize({ width: MAX_SIZE, height: MAX_SIZE, fit: "inside", withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toBuffer()
      : input;
    writeFileSync(target, output);
    downloaded++;
    console.log(`images: ${key} ✓`);
  } catch (error) {
    failed++;
    console.warn(`images: ${key} non téléchargée (${error.message})`);
  }
}

if (failed) {
  console.warn(`images: ${failed} image(s) manquante(s). Relance « npm run images » quand tu es connectée.`);
} else if (downloaded) {
  console.log(`images: ${downloaded} image(s) prête(s) dans public/images.`);
}
