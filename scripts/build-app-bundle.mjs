// SPDX-License-Identifier: LicenseRef-KRB-Source-Available
// Copyright (c) 2026 Khemraj Bhattarai
// Assemble the self-contained app bundle used by GitHub Pages, the desktop (Electron)
// and mobile (Capacitor) apps: index.html -> web/, plus the shared JSON data.
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const out = resolve(process.argv[2] ?? join(root, "_site"));
rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "data"), { recursive: true });
cpSync(join(root, "index.html"), join(out, "index.html"));
cpSync(join(root, "web"), join(out, "web"), { recursive: true });
for (const name of readdirSync(join(root, "data")).filter((file) => file.endsWith(".json"))) {
  cpSync(join(root, "data", name), join(out, "data", name));
}
writeFileSync(join(out, ".nojekyll"), "");
console.log("App bundle written to " + out);
