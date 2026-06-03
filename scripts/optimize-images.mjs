import sharp from "sharp";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const publicDir = path.join(root, "public");

// Photos to convert to WebP (not logos/favicon)
const LOGO_FILES = new Set([
  "White logo.png",
  "colorful logo.png",
  "favicon.png",
]);

async function findPngs(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...await findPngs(full));
    } else if (entry.name.toLowerCase().endsWith(".png") && !LOGO_FILES.has(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

async function convertToWebP(file) {
  const out = file.replace(/\.png$/i, ".webp");
  const before = fs.statSync(file).size;
  await sharp(file)
    .webp({ quality: 82, effort: 6 })
    .toFile(out);
  const after = fs.statSync(out).size;
  const saved = ((1 - after / before) * 100).toFixed(1);
  const rel = path.relative(publicDir, file).replace(/\\/g, "/");
  console.log(`  ${rel.padEnd(60)} ${(before/1024).toFixed(0).padStart(6)} KB → ${(after/1024).toFixed(0).padStart(5)} KB  (-${saved}%)`);
  return { file, out };
}

async function compressLogo(file) {
  const tmp = file + ".tmp.png";
  const before = fs.statSync(file).size;
  await sharp(file)
    .png({ compressionLevel: 9, palette: false })
    .toFile(tmp);
  const after = fs.statSync(tmp).size;
  // Only replace if actually smaller
  if (after < before) {
    fs.renameSync(tmp, file);
    const saved = ((1 - after / before) * 100).toFixed(1);
    console.log(`  ${path.basename(file).padEnd(60)} ${(before/1024).toFixed(0).padStart(6)} KB → ${(after/1024).toFixed(0).padStart(5)} KB  (-${saved}%)`);
  } else {
    fs.unlinkSync(tmp);
    console.log(`  ${path.basename(file).padEnd(60)} already optimal`);
  }
}

async function compressFavicon(file) {
  const tmp = file + ".tmp.png";
  const before = fs.statSync(file).size;
  // Resize favicon to 64x64 max and compress
  const meta = await sharp(file).metadata();
  const needsResize = (meta.width ?? 0) > 64 || (meta.height ?? 0) > 64;
  let pipe = sharp(file);
  if (needsResize) pipe = pipe.resize(64, 64, { fit: "contain", background: { r:0,g:0,b:0,alpha:0 } });
  await pipe.png({ compressionLevel: 9 }).toFile(tmp);
  const after = fs.statSync(tmp).size;
  fs.renameSync(tmp, file);
  const saved = ((1 - after / before) * 100).toFixed(1);
  console.log(`  favicon.png (${needsResize ? `resized to 64px, ` : ""}${(before/1024).toFixed(0)} KB → ${(after/1024).toFixed(0)} KB, -${saved}%)`);
}

async function updateSourceRefs(converted) {
  const srcDir = path.join(root, "src");
  const astroFiles = [];
  function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full);
      else if (e.name.endsWith(".astro") || e.name.endsWith(".ts") || e.name.endsWith(".tsx")) {
        astroFiles.push(full);
      }
    }
  }
  walk(srcDir);

  let totalReplacements = 0;
  for (const srcFile of astroFiles) {
    let content = fs.readFileSync(srcFile, "utf8");
    let changed = false;
    for (const { file } of converted) {
      const relPath = "/" + path.relative(publicDir, file).replace(/\\/g, "/");
      const newPath = relPath.replace(/\.png$/i, ".webp");
      if (content.includes(relPath)) {
        content = content.replaceAll(relPath, newPath);
        changed = true;
        totalReplacements++;
      }
    }
    if (changed) {
      fs.writeFileSync(srcFile, content);
      console.log(`  updated refs in ${path.relative(root, srcFile).replace(/\\/g, "/")}`);
    }
  }
  return totalReplacements;
}

async function deleteOriginalPngs(converted) {
  for (const { file } of converted) {
    fs.unlinkSync(file);
  }
}

// ── Main ──────────────────────────────────────────────────────────────────────
console.log("\n=== Converting photo PNGs → WebP ===");
const pngs = await findPngs(publicDir);
const converted = [];
for (const file of pngs) {
  converted.push(await convertToWebP(file));
}

console.log("\n=== Compressing logos (PNG, keep transparency) ===");
for (const name of ["White logo.png", "colorful logo.png"]) {
  const file = path.join(publicDir, "images", name);
  if (fs.existsSync(file)) await compressLogo(file);
}

console.log("\n=== Optimizing favicon ===");
const faviconFile = path.join(publicDir, "images", "favicon.png");
if (fs.existsSync(faviconFile)) await compressFavicon(faviconFile);

console.log("\n=== Updating source file references ===");
const reps = await updateSourceRefs(converted);
console.log(`  ${reps} reference(s) updated`);

console.log("\n=== Removing original PNGs ===");
await deleteOriginalPngs(converted);
console.log(`  ${converted.length} original PNG file(s) removed`);

const totalBefore = pngs.reduce((s, f) => s + fs.statSync(converted.find(c=>c.file===f)?.out ?? f).size + (fs.existsSync(converted.find(c=>c.file===f)?.file ?? "") ? 0 : 0), 0);
console.log("\nDone.\n");
