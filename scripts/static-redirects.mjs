// Runs after `next build` (static export to ./out).
//
// A static host cannot send HTTP redirects, so for every old URL in
// redirects.json this writes a tiny page that sends visitors and search
// engines to the new URL straight away (meta refresh at 0 seconds, which
// Google treats as a permanent redirect, plus a canonical link and a script
// fallback). Each page is written twice, as `/old.html` and `/old/index.html`,
// so the URL works with or without a trailing slash.
//
// It also gives every page on the site a `/feed` redirect back to itself,
// covering the RSS links the old WordPress site exposed on every post.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';

const ROOT = process.cwd();
const OUT = join(ROOT, 'out');
const SITE = 'https://waatechnologies.com';

if (!existsSync(OUT)) {
  console.error('static-redirects: ./out not found. Run next build with output: "export" first.');
  process.exit(1);
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function redirectPage(destination) {
  const url = esc(destination);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Moved</title>
<link rel="canonical" href="${esc(SITE + destination)}">
<meta http-equiv="refresh" content="0; url=${url}">
<script>location.replace(${JSON.stringify(destination)} + location.hash)</script>
</head>
<body><p>This page has moved to <a href="${url}">${url}</a>.</p></body>
</html>
`;
}

function write(path, html) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, html);
}

function writeRedirect(source, destination) {
  const clean = source.replace(/^\/+|\/+$/g, '');
  write(join(OUT, `${clean}.html`), redirectPage(destination));
  write(join(OUT, clean, 'index.html'), redirectPage(destination));
}

// 1. Explicit redirects.
const { redirects } = JSON.parse(readFileSync(join(ROOT, 'redirects.json'), 'utf8'));
for (const { source, destination } of redirects) writeRedirect(source, destination);

// 2. Thin tags (fewer than TAG_MIN_POSTS posts) have no listing page; send
// each to the newest article carrying it. Mirrors isTagPage/postsForTag in
// src/lib/posts.ts: posts are listed newest first and retired posts are skipped.
const postsSrc = readFileSync(join(ROOT, 'src/lib/posts.ts'), 'utf8');
const minPosts = Number((postsSrc.match(/TAG_MIN_POSTS = (\d+)/) || [])[1] || 4);
const retiredBlock = (postsSrc.match(/RETIRED_SLUGS = new Set<string>\(\[([\s\S]*?)\]\)/) || [])[1] || '';
const retired = new Set([...retiredBlock.matchAll(/'([^']+)'/g)].map((m) => m[1]));
const tagPosts = new Map();
for (const block of postsSrc.split(/\n  \{\r?\n/).slice(1)) {
  const slug = (block.match(/^\s+slug: '([^']+)'/m) || [])[1];
  const tags = (block.match(/^\s+tags: \[([^\]]*)\]/m) || [])[1];
  if (!slug || !tags || retired.has(slug)) continue;
  for (const [, tag] of tags.matchAll(/'([^']+)'/g)) {
    if (!tagPosts.has(tag)) tagPosts.set(tag, []);
    tagPosts.get(tag).push(slug);
  }
}
let thinTags = 0;
for (const [tag, slugs] of tagPosts) {
  if (slugs.length >= minPosts || existsSync(join(OUT, 'tag', `${tag}.html`))) continue;
  writeRedirect(`/tag/${tag}`, `/${slugs[0]}`);
  thinTags++;
}

// 3. Every real page: `/page/feed` -> `/page`.
function htmlPages(dir) {
  const pages = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name === '_next') continue;
      pages.push(...htmlPages(full));
    } else if (name.endsWith('.html') && name !== '404.html' && name !== 'index.html') {
      pages.push(full);
    }
  }
  return pages;
}
const explicit = new Set(redirects.map((r) => r.source.replace(/\/+$/, '')));
let feeds = 0;
for (const file of htmlPages(OUT)) {
  const route = '/' + relative(OUT, file).split(sep).join('/').replace(/\.html$/, '');
  if (explicit.has(route) || route.endsWith('/feed') || route.startsWith('/tag/') && !existsSync(join(OUT, 'tag', route.slice(5) + '.txt'))) continue;
  writeRedirect(`${route}/feed`, route);
  feeds++;
}

// 4. DigitalOcean's static hosting serves /page from page/index.html but not
// from page.html, so give every page a folder copy. /page is served without
// a redirect, so the URLs (and canonicals) stay exactly as they are.
let folders = 0;
for (const file of htmlPages(OUT)) {
  const target = join(file.replace(/\.html$/, ''), 'index.html');
  if (existsSync(target)) continue;
  write(target, readFileSync(file));
  folders++;
}

console.log(`static-redirects: ${redirects.length} redirects, ${thinTags} thin-tag redirects, ${feeds} feed redirects, ${folders} folder copies written to out/`);
