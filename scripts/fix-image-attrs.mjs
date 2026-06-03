/**
 * Adds missing loading, decoding, width, height, and fetchpriority attributes
 * to <img> tags across all .astro source files.
 *
 * Rules:
 *  - Hero images (LCP candidates): fetchpriority="high" loading="eager" decoding="sync"
 *  - All other static images: loading="lazy" decoding="async"
 *  - Dimensions added where the src is a known static path
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// ── Known image dimensions ──────────────────────────────────────────────────
const DIMS = {
  "/images/cedarline-hero-kitchen.webp":            [1400, 933],
  "/images/transformation-bath-apex.webp":          [900,  600],
  "/images/transformation-addition-wake-forest.webp": [900, 600],
  "/images/transformation-cabinets-raleigh.webp":   [900,  600],
  "/images/transformation-kitchen-cary.webp":       [900,  588],
  "/images/cedarline-family-trust.webp":            [1122, 1402],
  "/images/cedarline-financing-couple-planning.webp": [1536, 1024],
  "/images/before-after/ba-kitchen-cary-after.webp":   [1448, 1086],
  "/images/before-after/ba-kitchen-cary-before.webp":  [1448, 1086],
  "/images/before-after/ba-kitchen-raleigh-after.webp":[1448, 1086],
  "/images/before-after/ba-kitchen-raleigh-before.webp":[1448,1086],
  "/images/before-after/ba-kitchen-wake-forest-after.webp":[1448,1086],
  "/images/before-after/ba-kitchen-wake-forest-before.webp":[1448,1086],
  "/images/before-after/ba-bathroom-apex-after.webp":  [1448, 1086],
  "/images/before-after/ba-bathroom-apex-before.webp": [1448, 1086],
  "/images/before-after/ba-bathroom-chapel-hill-after.webp": [1448,1086],
  "/images/before-after/ba-bathroom-chapel-hill-before.webp":[1448,1086],
  "/images/before-after/ba-bathroom-durham-after.webp":[1448, 1086],
  "/images/before-after/ba-bathroom-durham-before.webp":[1448,1086],
  "/images/before-after/ba-cabinets-garner-after.webp":[1448, 1086],
  "/images/before-after/ba-cabinets-garner-before.webp":[1448,1086],
  "/images/before-after/ba-cabinets-morrisville-after.webp":[1448,1086],
  "/images/before-after/ba-cabinets-morrisville-before.webp":[1448,1086],
  "/images/before-after/ba-cabinets-raleigh-after.webp":[1448, 1086],
  "/images/before-after/ba-cabinets-raleigh-before.webp":[1448,1086],
  "/images/before-after/ba-addition-wake-forest-after.webp":[1448,1086],
  "/images/before-after/ba-addition-wake-forest-before.webp":[1448,1086],
  "/images/before-after/ba-addition-holly-springs-after.webp":[1448,1086],
  "/images/before-after/ba-addition-holly-springs-before.webp":[1448,1086],
  "/images/before-after/ba-addition-fuquay-varina-after.webp":[1448,1086],
  "/images/before-after/ba-addition-fuquay-varina-before.webp":[1448,1086],
  "/images/ChatGPT Image Jun 2, 2026, 08_51_42 PM.webp": [1672, 941],
  "/images/ChatGPT Image Jun 2, 2026, 08_47_00 PM.webp": [1448, 1086],
  "/images/ChatGPT Image Jun 2, 2026, 08_37_40 PM.webp": [1536, 1024],
  "/images/ChatGPT Image Jun 2, 2026, 07_09_03 PM.webp": [1153, 1364],
  "/images/White logo.png":    [220, 66],
  "/images/colorful logo.png": [220, 66],
  "/images/favicon.png":       [64,  64],
};

// ── Hero image srcs (LCP, above-the-fold) ──────────────────────────────────
const HERO_SRCS = new Set([
  "/images/cedarline-hero-kitchen.webp",
  "/images/transformation-bath-apex.webp",
  "/images/transformation-addition-wake-forest.webp",
  "/images/transformation-cabinets-raleigh.webp",
  "/images/before-after/ba-kitchen-cary-after.webp",
  "/images/ChatGPT Image Jun 2, 2026, 08_51_42 PM.webp",
  "/images/ChatGPT Image Jun 2, 2026, 08_47_00 PM.webp",
]);

function extractAttr(tag, attr) {
  const m = tag.match(new RegExp(`\\b${attr}=["']([^"']*)["']`));
  return m ? m[1] : null;
}
function hasAttr(tag, attr) {
  return new RegExp(`\\b${attr}\\s*=`).test(tag);
}

function processImgTag(tag) {
  // Skip dynamically-built src (expressions like {s.img})
  const srcMatch = tag.match(/\bsrc=["']([^"']+)["']/);
  const isDynamic = !srcMatch;
  const src = srcMatch ? srcMatch[1] : null;
  const isHero = src && HERO_SRCS.has(src);

  let modified = tag;

  // loading
  if (!hasAttr(modified, "loading")) {
    const val = isHero ? "eager" : "lazy";
    modified = modified.replace(/(\s*\/?>)$/, ` loading="${val}"$1`);
  } else if (isHero) {
    modified = modified.replace(/\bloading=["'][^"']*["']/, `loading="eager"`);
  }

  // decoding
  if (!hasAttr(modified, "decoding")) {
    const val = isHero ? "sync" : "async";
    modified = modified.replace(/(\s*\/?>)$/, ` decoding="${val}"$1`);
  }

  // fetchpriority on hero
  if (isHero && !hasAttr(modified, "fetchpriority")) {
    modified = modified.replace(/(\s*\/?>)$/, ` fetchpriority="high"$1`);
  }

  // width + height for known static paths
  if (src && DIMS[src]) {
    const [w, h] = DIMS[src];
    if (!hasAttr(modified, "width")) {
      modified = modified.replace(/(\s*\/?>)$/, ` width="${w}"$1`);
    }
    if (!hasAttr(modified, "height")) {
      modified = modified.replace(/(\s*\/?>)$/, ` height="${h}"$1`);
    }
  }

  // For dynamic srcs (no static path), add loading/decoding only
  if (isDynamic) {
    if (!hasAttr(modified, "loading")) {
      modified = modified.replace(/(\s*\/?>)$/, ` loading="lazy"$1`);
    }
    if (!hasAttr(modified, "decoding")) {
      modified = modified.replace(/(\s*\/?>)$/, ` decoding="async"$1`);
    }
  }

  return modified;
}

function processFile(filePath) {
  let content = fs.readFileSync(filePath, "utf8");
  // Match self-closing and multi-line img tags
  const result = content.replace(/<img\b[^>]*\/?>/gs, (tag) => processImgTag(tag));
  if (result !== content) {
    fs.writeFileSync(filePath, result);
    return true;
  }
  return false;
}

function walk(dir) {
  const files = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...walk(full));
    else if (e.name.endsWith(".astro")) files.push(full);
  }
  return files;
}

const srcDir = path.join(root, "src");
const astroFiles = walk(srcDir);
let changed = 0;
for (const f of astroFiles) {
  if (processFile(f)) {
    console.log("  updated " + path.relative(root, f).replace(/\\/g, "/"));
    changed++;
  }
}
console.log(`\nDone. ${changed} file(s) updated.\n`);
