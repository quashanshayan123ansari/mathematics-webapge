// Generates branches/<slug>/index.html for every entry in assets/branches.js.
// Run: node tools/build-pages.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { BRANCHES } from '../assets/branches.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
for (const b of BRANCHES) {
  const dir = new URL(`../branches/${b.slug}/`, import.meta.url);
  mkdirSync(dir, { recursive: true });
  writeFileSync(new URL('index.html', dir), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(b.name)} · Mathematics in Every Dimension</title>
  <meta name="description" content="${esc(b.tagline)} Interactive ${b.dim} visualization.">
  <link rel="icon" href="../../assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="../../vendor/katex/katex.min.css">
  <link rel="stylesheet" href="../../assets/style.css">
</head>
<body data-slug="${b.slug}">
  <div id="app"></div>
  <script type="module" src="../../assets/branch-page.js"></script>
</body>
</html>
`);
}
console.log(`Wrote ${BRANCHES.length} pages.`);
