import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TARGET = "clamp(2.35rem, 4.9vw, 4.25rem)";

// [file, selector, old font-size value]
const replacements = [
  // Service pages (.srv-h1)
  ["src/pages/kitchen-remodeling.astro",   "clamp(2.5rem, 5vw, 4.75rem)"],
  ["src/pages/bathroom-remodeling.astro",  "clamp(2.5rem, 5vw, 4.75rem)"],
  ["src/pages/home-additions.astro",       "clamp(2.5rem, 5vw, 4.75rem)"],
  ["src/pages/cabinet-refacing.astro",     "clamp(2.5rem, 5vw, 4.75rem)"],
  ["src/pages/custom-cabinets.astro",      "clamp(2.25rem, 4.5vw, 4.25rem)"],
  ["src/pages/countertops.astro",          "clamp(2.5rem, 5vw, 4.5rem)"],
  // Other pages (each has a unique value)
  ["src/pages/service-areas.astro",        "clamp(2.6rem, 5.5vw, 5rem)"],
  ["src/pages/our-work.astro",             "clamp(2.4rem, 4.5vw, 4.75rem)"],
  ["src/pages/financing.astro",            "clamp(2.35rem, 4.5vw, 4.75rem)"],
  ["src/pages/about.astro",                "clamp(2.4rem, 4vw, 4.2rem)"],
  ["src/pages/blog.astro",                 "clamp(2.25rem, 5vw, 4.25rem)"],
  // BlogPost layout
  ["src/layouts/BlogPost.astro",           "clamp(2rem, 4.5vw, 3.75rem)"],
];

// Pages with desktop + mobile overrides that need special handling
const twoBreakpointPages = [
  {
    file: "src/pages/index.astro",
    desktop: "clamp(3rem, 4.9vw, 5.05rem)",
    mobile:  "clamp(2.35rem, 10.5vw, 2.85rem)",
  },
  {
    file: "src/pages/contact.astro",
    desktop: "clamp(3rem, 4.9vw, 5.05rem)",
    mobile:  "clamp(2.35rem, 10.5vw, 2.85rem)",
  },
];

let changed = 0;

for (const [rel, oldClamp] of replacements) {
  const file = path.join(root, rel);
  let content = fs.readFileSync(file, "utf8");
  if (content.includes(oldClamp)) {
    content = content.replace(oldClamp, TARGET);
    fs.writeFileSync(file, content);
    console.log(`  updated ${rel}`);
    changed++;
  } else {
    console.log(`  SKIPPED (not found): ${rel} — "${oldClamp}"`);
  }
}

for (const { file: rel, desktop, mobile } of twoBreakpointPages) {
  const file = path.join(root, rel);
  let content = fs.readFileSync(file, "utf8");
  // Replace desktop value
  content = content.replace(desktop, TARGET);
  // Remove the mobile media-query override — replace mobile value with TARGET too
  content = content.replace(mobile, TARGET);
  fs.writeFileSync(file, content);
  console.log(`  updated ${rel} (desktop + mobile)`);
  changed++;
}

console.log(`\nDone. ${changed} files updated with H1 font-size: ${TARGET}\n`);
