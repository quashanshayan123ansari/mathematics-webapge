// Builds the layout for a single branch page and mounts its visualization.
import { BRANCHES, CATEGORIES, bySlug } from './branches.js';
import { makeUI } from './lib.js';

const slug = document.body.dataset.slug;
const b = bySlug[slug];
const i = BRANCHES.indexOf(b);
const prev = BRANCHES[(i - 1 + BRANCHES.length) % BRANCHES.length];
const next = BRANCHES[(i + 1) % BRANCHES.length];
const cat = CATEGORIES.find(c => c.id === b.category);
const dimClass = 'd' + b.dim[0];

const app = document.getElementById('app');
app.innerHTML = `
<header class="topbar"><div class="wrap">
  <a class="brand" href="../../"><span class="logo"></span>Mathematics in Every Dimension</a>
  <nav><a href="../../#all">All branches</a></nav>
</div></header>
<main class="wrap">
  <div class="crumbs"><a href="../../">Home</a> / ${cat.name}</div>
  <div class="page-head"><h1></h1><span class="badge ${dimClass}">${b.dim}</span></div>
  <p class="tagline"></p>
  <div class="workspace">
    <div class="stage" id="stage"></div>
    <aside class="panel" id="panel"><h4>Controls</h4><p class="how"></p></aside>
  </div>
  <div class="learn">
    <section><h2>What is it?</h2><p class="about"></p></section>
    <section><h2>Key ideas</h2><ul class="ideas"></ul></section>
  </div>
  <div class="pager">
    <a class="prev" href="../${prev.slug}/"><small>← Previous</small>${prev.name}</a>
    <a class="next" href="../${next.slug}/"><small>Next →</small>${next.name}</a>
  </div>
</main>
<footer><div class="wrap">Drag, scroll and use the controls to explore. Built with plain JavaScript, Canvas and Three.js.</div></footer>`;

document.title = `${b.name} · Mathematics in Every Dimension`;
app.querySelector('h1').textContent = b.name;
app.querySelector('.tagline').textContent = b.tagline;
app.querySelector('.how').textContent = b.howto;
app.querySelector('.about').textContent = b.about;
const ul = app.querySelector('.ideas');
b.ideas.forEach(t => { const li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });

const stage = document.getElementById('stage');
const panel = document.getElementById('panel');
import(`./viz/${slug}.js`)
  .then(m => m.default({ stage, panel, ui: makeUI(panel) }))
  .catch(err => {
    console.error(err);
    stage.innerHTML = '<div class="error"></div>';
    stage.firstChild.textContent = 'Could not load this visualization: ' + err.message;
  });
