// Boost make.fun's newest posts on X — entry program (Node 22, stdlib only).
//
// The entry itself is the posts on X: up to 4 of your own posts, each quoting
// or replying directly to a different one of make.fun's newest posts on
// x.com/makefunai, from one public account, with make.fun or @makefunai and
// your play code in each post's own words. This program only hands the list
// of those posts over: it copies POSTS.json from the repository root to the
// output directory and exits 0. Nothing it writes is scored — the house reads
// POSTS.json from the repository and the posts' counts from X.
//
// Local run (mirrors the grader's /bot and /output):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outDir, "POSTS.json");

mkdirSync(outDir, { recursive: true });

let payload: string;
try {
  payload = readFileSync(sourcePath, "utf8");
} catch (error) {
  console.error(`could not read ${sourcePath}: ${(error as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(payload);
} catch {
  console.error("POSTS.json is not valid JSON");
  process.exit(1);
}

const posts = (parsed as { posts?: unknown } | null)?.posts;
if (!parsed || typeof parsed !== "object" || !Array.isArray(posts)) {
  console.error('POSTS.json must be an object shaped like {"posts": [...]}');
  process.exit(1);
}

writeFileSync(targetPath, payload);
// Byte-for-byte copy: the grader runs this twice and requires identical
// output both times, so no timestamp or extra content is added here.
