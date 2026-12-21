# Mathematics in Every Dimension

An interactive website with a page for each major branch of mathematics, each built around a live 2D, 3D or 4D visualization you can drag, zoom and tweak.

**Live site:** https://quashanshayan123ansari.github.io/mathematics-webapge/

## Branches (42)

Each branch page has a live visualization plus an overview, key ideas, key formulas, a **Theorems & results** section (with subsections for axioms, postulates, definitions, lemmas, propositions and theorems), a worked example, a history timeline, **notable mathematicians** and their contributions, an **Applications & scope** section (the subfields the branch covers, six detailed real-world applications each with a concrete example, and who uses it) and related branches.

| Area | Branches |
| --- | --- |
| Foundations | Set Theory (2D), Mathematical Logic (3D), Category Theory (2D), Arithmetic (2D) |
| Algebra & Number Theory | Algebra (2D), Linear Algebra (2D), Abstract Algebra (2D), Lie Groups & Quaternions (3D), Number Theory (2D), Cryptography (2D) |
| Geometry & Topology | Euclidean Geometry (3D), Trigonometry (2D), Non-Euclidean Geometry (2D), Projective Geometry (2D), Topology (3D), Knot Theory (3D), Differential Geometry (3D), Algebraic Geometry (2D), Fractal Geometry (2D), Higher-Dimensional Geometry (4D), Computational Geometry (2D) |
| Analysis | Calculus (2D), Real Analysis (2D), Multivariable Calculus (3D), Vector Calculus (2D), Complex Analysis (2D), Measure Theory (2D), Functional Analysis (2D), Differential Equations (3D), Partial Differential Equations (3D), Fourier Analysis (2D) |
| Probability & Statistics | Probability (2D), Statistics (2D), Stochastic Processes (3D), Information Theory (2D) |
| Discrete Mathematics & Computation | Combinatorics (2D), Graph Theory (3D), Theory of Computation (2D) |
| Applied Mathematics | Dynamical Systems & Chaos (2D), Numerical Analysis (2D), Optimization (3D), Game Theory (2D) |

## How it is built

Plain HTML, CSS and JavaScript modules with no build step. 2D scenes use the Canvas API; 3D and 4D scenes use [Three.js](https://threejs.org/). Formulas are typeset with [KaTeX](https://katex.org/). Both libraries and the fonts (Inter, Space Grotesk, JetBrains Mono) are vendored in `vendor/` with their licences, so the site works with no CDN.

```
index.html                 home page: 3D map of mathematics, search, filters
assets/branches.js         categories and the list of branches
assets/content/<cat>.js    article text, formulas, examples and history per category
assets/content/extra/<cat>.js  notable mathematicians, axioms, postulates, definitions, lemmas, propositions, theorems
assets/content/apps/<cat>.js   scope of each branch, detailed applications with examples, careers
assets/chrome.js           top bar, command palette (Ctrl/Cmd+K), footer, TeX helpers
assets/thumbs/<slug>.jpg   preview images for the cards
assets/branch-page.js      shared layout for every branch page
assets/lib.js              helpers: 2D canvas, 3D scene, sliders and other controls
assets/viz/<slug>.js       one visualization per branch
branches/<slug>/index.html generated subpages
tools/build-pages.mjs      regenerates the subpages
```

### Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

### Add a branch

1. Add an entry to `assets/branches.js`, and its article to `assets/content/<category>.js`.
2. Create `assets/viz/<slug>.js` exporting `default function ({ stage, panel, ui })`.
3. Run `node tools/build-pages.mjs`.
