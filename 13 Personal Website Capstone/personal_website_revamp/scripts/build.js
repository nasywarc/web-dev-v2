import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const outputDirectory = resolve(projectRoot, "dist");

// dist is generated output. Removing it here is safe and prevents stale files.
await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });
await cp(resolve(projectRoot, "public"), outputDirectory, { recursive: true });
await cp(resolve(projectRoot, "src"), resolve(outputDirectory, "src"), { recursive: true });

const html = await readFile(resolve(projectRoot, "index.html"), "utf8");
const productionHtml = html
  .replace('href="/favicon.svg"', 'href="./favicon.svg"')
  .replace('href="/src/styles/main.css"', 'href="./src/styles/main.css"')
  .replace('src="/src/main.js"', 'src="./src/main.js"');
await writeFile(resolve(outputDirectory, "index.html"), productionHtml);

console.warn("Build complete: static production files created in dist/.");
