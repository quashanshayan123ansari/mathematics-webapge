# Mathematics in Every Dimension

An interactive website with a page for each major branch of mathematics, each built around a live 2D, 3D or 4D visualization you can drag, zoom and tweak.

**Live site:** https://quashanshayan123ansari.github.io/mathematics-webapge/

## Branches (26)

| Area | Branches |
| --- | --- |
| Foundations | Set Theory & Logic (2D), Arithmetic (2D) |
| Algebra & Number Theory | Number Theory (2D), Algebra (2D), Linear Algebra (2D), Abstract Algebra / Groups (2D) |
| Geometry & Topology | Euclidean Geometry (3D), Trigonometry (2D), Non-Euclidean Geometry (2D), Topology (3D), Fractal Geometry (2D), Higher-Dimensional Geometry (4D), Differential Geometry (3D) |
| Analysis | Calculus (2D), Multivariable Calculus (3D), Vector Calculus (2D), Complex Analysis (2D), Differential Equations (3D), Fourier Analysis (2D) |
| Probability, Discrete & Applied | Probability (2D), Statistics (2D), Combinatorics (2D), Graph Theory (3D), Dynamical Systems & Chaos (2D), Numerical Analysis (2D), Optimization (3D) |

## How it is built

Plain HTML, CSS and JavaScript modules with no build step. 2D scenes use the Canvas API; 3D and 4D scenes use [Three.js](https://threejs.org/) (vendored in `vendor/`, MIT licence).

```
index.html                 home page with search and 2D/3D/4D filters
assets/branches.js         the list of branches and their text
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

1. Add an entry to `assets/branches.js`.
2. Create `assets/viz/<slug>.js` exporting `default function ({ stage, panel, ui })`.
3. Run `node tools/build-pages.mjs`.
