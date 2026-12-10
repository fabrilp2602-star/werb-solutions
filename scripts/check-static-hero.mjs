import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const forbidden = /\b(?:animate-[\w-]+|transition-[\w-]+)\b|@keyframes|\banimation\s*:|\btransition\s*:|\b(?:setTimeout|setInterval|requestAnimationFrame|gsap|ScrollTrigger|whileHover|whileTap|whileInView)\b|\bmotion(?:\.[A-Z]\w*|\s*\()/;
const failures = [];

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name === "node_modules" || entry.name === ".next") continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(fullPath));
    else if (/\.(?:ts|tsx)$/.test(entry.name)) files.push(fullPath);
  }
  return files;
}

function scan(label, source) {
  const match = forbidden.exec(source);
  if (match) failures.push(`${label}: expresión prohibida "${match[0]}"`);
}

function staticHeroBlocks(source) {
  const openings = /<section\b[^>]*\bdata-static-hero\b[^>]*>/g;
  const blocks = [];
  for (const opening of source.matchAll(openings)) {
    const tagPattern = /<\/?section\b[^>]*>/g;
    tagPattern.lastIndex = opening.index;
    let depth = 0;
    let tag;
    while ((tag = tagPattern.exec(source))) {
      if (/^<\//.test(tag[0])) depth -= 1;
      else if (!/\/\s*>$/.test(tag[0])) depth += 1;
      if (depth === 0) {
        blocks.push(source.slice(opening.index, tagPattern.lastIndex));
        break;
      }
    }
  }
  return blocks;
}

const files = await walk(path.join(root, "components", "features", "hero"));
files.push(path.join(root, "components", "features", "HeroSlider.tsx"));
const heroSources = new Map();
for (const file of files) {
  const source = await readFile(file, "utf8");
  heroSources.set(file, source);
  scan(path.relative(root, file), source);
}

for (const directory of ["app", "components"]) {
  for (const file of await walk(path.join(root, directory))) {
    if (heroSources.has(file)) continue;
    const source = await readFile(file, "utf8");
    staticHeroBlocks(source).forEach((block, index) => {
      scan(`${path.relative(root, file)} [hero ${index + 1}]`, block);
    });
  }
}

if (failures.length) {
  console.error("Regla de hero estático incumplida:");
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exitCode = 1;
} else {
  console.log("Regla de hero estático verificada.");
}
