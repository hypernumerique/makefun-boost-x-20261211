// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty.
// The real entry is the list of X post addresses in POSTS.json; this program
// simply copies that file to the output directory the grader provides, so the
// house can read exactly the list this repository hands in. It uses only the
// Node standard library, touches no network, and writes identical bytes on
// every run.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourcePath = join(repoDir, 'POSTS.json');
const targetPath = join(outputDir, 'POSTS.json');

// Fail loudly if POSTS.json is not the expected shape: an object whose
// "posts" field is a list of one to four X post addresses.
const parsed: unknown = JSON.parse(readFileSync(sourcePath, 'utf8'));
if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  console.error('POSTS.json must be an object with a "posts" array');
  process.exit(1);
}

const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
  process.exit(1);
}

for (const post of posts) {
  if (typeof post !== 'string' || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    console.error(`Not an X post address: ${String(post)}`);
    process.exit(1);
  }
}

if (new Set(posts).size !== posts.length) {
  console.error('POSTS.json must not name the same post twice');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, targetPath);
