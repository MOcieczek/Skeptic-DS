import { readdir, mkdir, copyFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.join(root, "..", "src", "components");
const distDir = path.join(root, "..", "dist", "components");

async function copyModuleCss(dir, relDir = "") {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const relPath = path.join(relDir, entry.name);
    if (entry.isDirectory()) {
      await copyModuleCss(path.join(dir, entry.name), relPath);
    } else if (entry.name.endsWith(".module.css")) {
      const destDir = path.join(distDir, relDir);
      await mkdir(destDir, { recursive: true });
      await copyFile(path.join(dir, entry.name), path.join(destDir, entry.name));
    }
  }
}

await copyModuleCss(srcDir);
console.log("Copied CSS Modules into dist/components");
