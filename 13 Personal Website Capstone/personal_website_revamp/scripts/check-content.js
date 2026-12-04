import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { portfolioData } from "../src/data/portfolio-data.js";

const projectRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const html = await readFile(resolve(projectRoot, "index.html"), "utf8");
const errors = [];

for (const id of ["home", "about", "skills", "journey", "projects", "contact"]) {
  if (!html.includes(`id="${id}"`)) errors.push(`Missing section id: ${id}`);
}

const localAssets = ["photo.png", "college-2.jpeg", "shs.jpg", "jhs.jpeg", "program.png"];
for (const asset of localAssets) {
  try {
    await access(resolve(projectRoot, "public", "assets", asset));
  } catch {
    errors.push(`Missing asset: public/assets/${asset}`);
  }
}

for (const link of portfolioData.socialLinks) {
  if (!/^(https:\/\/|mailto:)/.test(link.url)) errors.push(`Invalid social URL for ${link.label}`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.warn("Content check passed: required sections, assets, and social URLs are present.");
}
