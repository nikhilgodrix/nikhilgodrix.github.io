// After `vite build`: rename dist/app.html to index.html and copy the built site to the
// repo root, so GitHub Pages serves it whether it deploys from the branch or from Actions.
import { cpSync, existsSync, renameSync, rmSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
renameSync(resolve(dist, "app.html"), resolve(dist, "index.html"));
if (existsSync(resolve(root, "assets"))) rmSync(resolve(root, "assets"), { recursive: true });
cpSync(dist, root, { recursive: true });
console.log("Site copied to the repo root. Commit index.html, assets/ and the files from public/, then push.");
