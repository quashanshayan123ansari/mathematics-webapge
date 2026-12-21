// Builds a branch page: sidebar, hero, live visualization, and long-form article.
import { BRANCHES, CATEGORIES, bySlug, catById } from './branches.js';
import { makeUI } from './lib.js';
import { chrome, rich, tex, reveal, card as makeCard } from './chrome.js';

const ROOT = '../../';
const slug = document.body.dataset.slug;
const b = bySlug[slug];
const cat = catById[b.category];
const i = BRANCHES.indexOf(b);
const prev = BRANCHES[(i - 1 + BRANCHES.length) % BRANCHES.length];
const next = BRANCHES[(i + 1) % BRANCHES.length];
document.documentElement.style.setProperty('--cat', cat.color);
document.title = `${b.name} · Mathematics in Every Dimension`;

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const DIM_TEXT = { '2D': '2D · Canvas', '3D': '3D · WebGL — drag to orbit, scroll to zoom', '4D': '4D → 3D projection · WebGL' };

const app = document.getElementById('app');
app.innerHTML = `
<div class="wrap layout">
  <aside class="sidebar" id="sidebar"></aside>
  <main>
    <header class="page-hero">
      <div class="crumbs"><a href="${ROOT}">Home</a><span>/</span><span class="dot"></span><a class="catlink" href="${ROOT}#cat-${cat.id}"></a></div>
      <h1><span class="cat-grad"></span></h1>
      <p class="tagline"></p>
      <div class="meta" id="meta"></div>
    </header>
    <div class="workspace">
      <div class="stage-wrap" id="stage-wrap">
        <div class="stage" id="stage"></div>
        <div class="toolbar">
          <button type="button" id="snap" title="Save image"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14"/></svg></button>
          <button type="button" id="fs" title="Fullscreen"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
        </div>
        <div class="dimtag"></div>
      </div>
      <aside class="panel" id="panel"><h4>Controls</h4><p class="how"></p></aside>
    </div>
    <nav class="tabs" id="tabs"></nav>
    <div class="article" id="article"></div>
    <div class="pager">
      <a class="prev" href="${ROOT}branches/${prev.slug}/"><small>← Previous</small></a>
      <a class="next" href="${ROOT}branches/${next.slug}/"><small>Next →</small></a>
    </div>
  </main>
</div>`;
chrome(ROOT);

app.querySelector('.catlink').textContent = cat.name;
app.querySelector('.cat-grad').textContent = b.name;
app.querySelector('.tagline').textContent = b.tagline;
app.querySelector('.how').textContent = b.howto;
app.querySelector('.dimtag').textContent = DIM_TEXT[b.dim];
app.querySelector('.prev').append(prev.name);
app.querySelector('.next').append(next.name);

// sidebar
const side = document.getElementById('sidebar');
for (const c of CATEGORIES) {
  const h = el('h5'); h.style.setProperty('--c', c.color); h.append(el('i'), c.name); side.appendChild(h);
  for (const x of BRANCHES.filter(x => x.category === c.id)) {
    const a = el('a'); a.href = `${ROOT}branches/${x.slug}/`; if (x === b) a.className = 'cur';
    a.append(el('span', '', x.name), el('small', '', x.dim)); side.appendChild(a);
  }
}
{ const cur = side.querySelector('.cur'); if (cur) side.scrollTop = cur.offsetTop - side.clientHeight / 2; }

// toolbar
const wrap = document.getElementById('stage-wrap');
document.getElementById('fs').addEventListener('click', () => document.fullscreenElement ? document.exitFullscreen() : wrap.requestFullscreen?.());
document.getElementById('snap').addEventListener('click', () => {
  const c = wrap.querySelector('canvas'); if (!c) return;
  const a = document.createElement('a'); a.download = `${slug}.png`; a.href = c.toDataURL('image/png'); a.click();
});

// visualization
const stage = document.getElementById('stage');
const panel = document.getElementById('panel');
import(`./viz/${slug}.js`)
  .then(m => m.default({ stage, panel, ui: makeUI(panel) }))
  .catch(err => { console.error(err); stage.innerHTML = ''; stage.appendChild(el('div', 'error', 'Could not load this visualization: ' + err.message)); });

// article
Promise.all([
  import(`./content/${b.category}.js`).then(m => m.default[slug] || {}),
  import(`./content/extra/${b.category}.js`).then(m => m.default[slug] || {}).catch(err => { console.error(err); return {}; }),
  import(`./content/apps/${b.category}.js`).then(m => m.default[slug] || {}).catch(err => { console.error(err); return {}; }),
]).then(([C, X, A]) => buildArticle(C, X, A)).catch(err => console.error(err));

const KINDS = [
  ['axioms', 'Axioms', 'Axiom', 'Statements accepted without proof as the starting point.'],
  ['postulates', 'Postulates', 'Postulate', 'Basic assumptions, principles and conjectures taken as given.'],
  ['definitions', 'Definitions', 'Definition', 'The precise meaning of the key terms.'],
  ['lemmas', 'Lemmas', 'Lemma', 'Helper results used to prove bigger theorems.'],
  ['propositions', 'Propositions', 'Proposition', 'Useful proven statements of moderate importance.'],
  ['theorems', 'Theorems', 'Theorem', 'The landmark proven results of the field.'],
];

function buildArticle(C, X = {}, A = {}) {
  const meta = document.getElementById('meta');
  const chip = (k, v) => { if (!v) return; const s = el('span'); s.append(el('b', '', k), v); meta.appendChild(s); };
  chip('Dimension', b.dim); chip('Era', C.era); chip('Key figures', C.figures);

  const art = document.getElementById('article'), tabs = document.getElementById('tabs');
  let n = 0;
  const section = (id, title) => {
    const s = el('section', 'reveal'); s.id = id;
    const h = el('h2'); h.append(el('span', 'num', String(++n).padStart(2, '0')), title); s.appendChild(h);
    art.appendChild(s);
    const a = el('a', '', title); a.href = '#' + id; tabs.appendChild(a);
    return s;
  };

  if (C.overview) {
    const s = section('overview', 'Overview');
    const prose = el('div', 'prose'); C.overview.forEach(p => prose.appendChild(rich(el('p'), p))); s.appendChild(prose);
    if (C.ideas) { const ul = el('ul', 'ideas'); C.ideas.forEach(t => ul.appendChild(rich(el('li'), t))); s.appendChild(ul); }
  }
  if (C.formulas) {
    const s = section('formulas', 'Key formulas');
    const g = el('div', 'formulas');
    C.formulas.forEach(([src, title, cap]) => {
      const f = el('div', 'formula'); f.appendChild(tex(el('div', 'tex'), src));
      const c = el('div', 'cap'); c.appendChild(el('b', '', title + '. ')); c.appendChild(rich(el('span'), cap)); f.appendChild(c);
      g.appendChild(f);
    });
    s.appendChild(g);
  }
  const kinds = KINDS.filter(([k]) => X[k]?.length);
  if (kinds.length) {
    const s = section('results', 'Theorems & results');
    const bar = el('div', 'subtabs');
    const all = el('button', 'on', 'All'); all.type = 'button'; bar.appendChild(all);
    s.appendChild(bar);
    const groups = [];
    for (const [k, title, single, blurb] of kinds) {
      const g = el('div', 'kind'); g.id = 'results-' + k; g.dataset.kind = k;
      const h = el('h3'); h.append(title, el('small', '', String(X[k].length))); g.appendChild(h);
      g.appendChild(el('p', 'kind-blurb', blurb));
      const list = el('div', 'stmts');
      X[k].forEach(([name, text]) => {
        const st = el('article', 'stmt ' + k);
        const head = el('header'); head.append(el('span', 'badge', single), rich(el('h4'), name)); st.appendChild(head);
        st.appendChild(rich(el('p'), text));
        list.appendChild(st);
      });
      g.appendChild(list); s.appendChild(g); groups.push(g);
      const btn = el('button', '', title); btn.type = 'button'; btn.dataset.kind = k; bar.appendChild(btn);
    }
    bar.addEventListener('click', e => {
      const btn = e.target.closest('button'); if (!btn) return;
      bar.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === btn));
      groups.forEach(g => { g.hidden = btn.dataset.kind ? g.dataset.kind !== btn.dataset.kind : false; });
    });
  }
  if (C.example) {
    const s = section('example', 'Worked example');
    const box = el('div', 'example');
    box.appendChild(el('h3', '', C.example.title));
    box.appendChild(rich(el('div', 'problem'), C.example.problem));
    const ol = el('ol'); C.example.steps.forEach(t => ol.appendChild(rich(el('li'), t))); box.appendChild(ol);
    if (C.example.answer) box.appendChild(rich(el('div', 'answer'), C.example.answer));
    s.appendChild(box);
  }
  if (C.history || C.timeline) {
    const s = section('history', 'History');
    if (C.history) s.appendChild(rich(el('p', 'history-text'), C.history));
    if (C.timeline) {
      const ul = el('ul', 'timeline');
      C.timeline.forEach(([yr, who, what]) => { const li = el('li'); li.appendChild(el('div', 'yr', yr)); const ev = el('div', 'ev'); ev.appendChild(el('b', '', who)); ev.appendChild(rich(el('span'), what)); li.appendChild(ev); ul.appendChild(li); });
      s.appendChild(ul);
    }
  }
  if (X.people?.length) {
    const s = section('people', 'Notable mathematicians');
    const g = el('div', 'people');
    X.people.forEach(([name, years, text]) => {
      const p = el('div', 'person');
      const initials = name.replace(/[^\p{L}\s-]/gu, '').split(/[\s-]+/).filter(w => /^\p{Lu}/u.test(w)).map(w => w[0]);
      const av = el('div', 'avatar', (initials.length > 1 ? initials[0] + initials[initials.length - 1] : (initials[0] || name[0])));
      const who = el('div', 'who'); who.append(el('h4', '', name), el('div', 'yrs', years));
      const top = el('div', 'top'); top.append(av, who); p.appendChild(top);
      p.appendChild(rich(el('p'), text));
      g.appendChild(p);
    });
    s.appendChild(g);
  }
  const apps = A.applications || C.applications;
  if (A.scope || apps) {
    const s = section('applications', 'Applications & scope');
    if (A.scope?.length) {
      const g = el('div', 'kind');
      g.append(el('h3', '', 'Scope of the field'), el('p', 'kind-blurb', 'The main areas and questions this branch covers.'));
      const list = el('div', 'scope');
      A.scope.forEach(([title, text], i) => {
        const it = el('div', 'scope-item');
        it.append(el('span', 'n', String(i + 1).padStart(2, '0')));
        const body = el('div'); body.append(el('h4', '', title), rich(el('p'), text)); it.appendChild(body);
        list.appendChild(it);
      });
      g.appendChild(list); s.appendChild(g);
    }
    if (apps?.length) {
      const g = el('div', 'kind');
      if (A.scope?.length) g.append(el('h3', '', 'Real-world applications'), el('p', 'kind-blurb', 'Where this mathematics is used today, with a concrete example of each.'));
      const grid = el('div', 'apps');
      apps.forEach(([icon, title, text, example]) => {
        const a = el('div', 'app'); a.append(el('div', 'ic', icon), el('h4', '', title)); a.appendChild(rich(el('p'), text));
        if (example) { const ex = el('p', 'ex'); ex.append(el('b', '', 'Example: ')); ex.appendChild(rich(el('span'), example)); a.appendChild(ex); }
        grid.appendChild(a);
      });
      g.appendChild(grid); s.appendChild(g);
    }
    if (A.careers?.length) {
      const g = el('div', 'kind');
      g.append(el('h3', '', 'Who uses it'), el('p', 'kind-blurb', 'Fields and careers where this branch is part of the daily toolkit.'));
      const ul = el('ul', 'ideas careers'); A.careers.forEach(t => ul.appendChild(el('li', '', t))); g.appendChild(ul);
      s.appendChild(g);
    }
  }
  const rel = (b.related || []).map(r => bySlug[r]).filter(Boolean);
  if (rel.length) {
    const s = section('related', 'Related branches');
    const g = el('div', 'grid');
    rel.forEach(r => g.appendChild(makeCard(r, ROOT)));
    s.appendChild(g);
  }
  // active tab tracking
  const links = [...tabs.querySelectorAll('a')];
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '-40% 0px -55% 0px' });
  art.querySelectorAll('section').forEach(s => io.observe(s));
  reveal(art);
}
