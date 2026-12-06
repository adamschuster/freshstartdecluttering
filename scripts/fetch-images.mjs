#!/usr/bin/env node
/**
 * Downloads the photos/logos listed in images.manifest.json into public/images/.
 *
 * - Files that already exist are skipped, so it is safe to run any time.
 * - Run it once (locally with `npm run fetch-images`, or with the
 *   "Import images from Webflow" GitHub Action) and commit public/images/
 *   so the site no longer depends on Webflow at all.
 *
 * Exits with code 0 even if some downloads fail, but prints a warning,
 * so a temporary network hiccup never blocks a deploy.
 */
import { readFile, mkdir, writeFile, access } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(await readFile(join(root, "scripts/images.manifest.json"), "utf8"));
const outDir = join(root, "public/images");

const exists = (p) => access(p).then(() => true, () => false);

let downloaded = 0;
let skipped = 0;
const failed = [];

for (const [localPath, remoteFile] of Object.entries(manifest.images)) {
  const dest = join(outDir, localPath);
  if (await exists(dest)) {
    skipped++;
    continue;
  }
  const url = manifest.baseUrl + remoteFile;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await mkdir(dirname(dest), { recursive: true });
    await writeFile(dest, Buffer.from(await res.arrayBuffer()));
    downloaded++;
    console.log(`  ✓ ${localPath}`);
  } catch (err) {
    failed.push(`${localPath} (${err.message})`);
  }
}

console.log(`\nImages: ${downloaded} downloaded, ${skipped} already present, ${failed.length} failed.`);
if (failed.length) {
  console.warn("⚠ Could not download:\n  - " + failed.join("\n  - "));
}
