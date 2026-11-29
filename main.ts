// boost-x-daily-20261129-0000 — entry program.
//
// Copies POSTS.json from the repository root to the output directory.
// That is all it does: the house reads the posts themselves from X.
//
// Run:  MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Node 22, standard library only. No network, no child processes.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The house refuses a POSTS.json larger than 16 KiB.
const MAX_POSTS_BYTES = 16384;
const POSTS_URL =
  /^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:[^/]+\/status|i\/web\/status)\/[0-9]+\/?(?:[?#].*)?$/;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const botDir =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
if (!existsSync(source)) {
  fail(`POSTS.json not found at ${source}`);
}
if (statSync(source).size > MAX_POSTS_BYTES) {
  fail(`POSTS.json is larger than ${MAX_POSTS_BYTES} bytes`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(source, "utf8"));
} catch (error) {
  fail(`POSTS.json is not valid JSON: ${(error as Error).message}`);
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail('POSTS.json must be a JSON object of the form {"posts": [...]}');
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('POSTS.json must hold a "posts" array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`"posts" must list 1 to 4 posts, got ${posts.length}`);
}
for (const post of posts) {
  if (typeof post !== "string" || !POSTS_URL.test(post)) {
    fail(`not an X post address: ${JSON.stringify(post)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POSTS.json"));
console.log(
  `main.ts: copied POSTS.json (${posts.length} post(s)) to ${outputDir}`,
);
