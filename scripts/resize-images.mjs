/**
 * Resizes images that are larger than their display size needs.
 * Logos → WebP at 2× display size (400px wide)
 * Before-after gallery → 900px wide (covers 2× of 662px display)
 * Transformation thumbnails → 800px wide (covers 2× of 614px display)
 * Hero kitchen → already fine at 1400px, just recompress
 */
import sharp from "sharp";
import fs from "fs";
import os from "os";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub  = path.join(root, "public");

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "cedar-resize-"));

async function resize(src, dest, opts, label) {
  const before = fs.statSync(src).size;
  // Read src into buffer so sharp releases the file handle immediately
  const buf = fs.readFileSync(src);
  const tmpOut = path.join(TMP, path.basename(dest));
  let pipe = sharp(buf);
  if (opts.width) pipe = pipe.resize(opts.width, null, { fit: "inside", withoutEnlargement: true });
  pipe = pipe.webp({ quality: opts.quality ?? 82, effort: 6 });
  await pipe.toFile(tmpOut);
  // Copy from temp to final destination (overwrites)
  const outBuf = fs.readFileSync(tmpOut);
  fs.writeFileSync(dest, outBuf);
  fs.unlinkSync(tmpOut);
  const after = fs.statSync(dest).size;
  const saved = ((1 - after / before) * 100).toFixed(1);
  console.log(`  ${label.padEnd(55)} ${(before/1024).toFixed(0).padStart(6)} KB → ${(after/1024).toFixed(0).padStart(4)} KB  (-${saved}%)`);
}

// ── 1. Logos: resize to 400px wide, convert to WebP ────────────────────────
console.log("\n=== Logos → WebP @ 400px ===");
await resize(
  path.join(pub, "images", "White logo.png"),
  path.join(pub, "images", "white-logo.webp"),
  { width: 400 },
  "White logo.png → white-logo.webp"
);
await resize(
  path.join(pub, "images", "colorful logo.png"),
  path.join(pub, "images", "colorful-logo.webp"),
  { width: 400 },
  "colorful logo.png → colorful-logo.webp"
);

// ── 2. Before-after images: resize to 900px wide ───────────────────────────
console.log("\n=== Before-after images → 900px wide ===");
const baDir = path.join(pub, "images", "before-after");
const baFiles = fs.readdirSync(baDir).filter(f => f.endsWith(".webp"));
for (const f of baFiles) {
  const src = path.join(baDir, f);
  const meta = await sharp(fs.readFileSync(src)).metadata();
  if ((meta.width ?? 0) > 900) {
    await resize(src, src, { width: 900 }, f);
  } else {
    console.log(`  ${f} already ≤900px — skipped`);
  }
}

// ── 3. Transformation thumbnails: resize to 800px wide ────────────────────
console.log("\n=== Transformation thumbnails → 800px wide ===");
const thumbs = [
  "transformation-bath-apex.webp",
  "transformation-cabinets-raleigh.webp",
  "transformation-addition-wake-forest.webp",
  "transformation-kitchen-cary.webp",
];
for (const f of thumbs) {
  const src = path.join(pub, "images", f);
  await resize(src, src, { width: 800 }, f);
}

console.log("\nDone.\n");
