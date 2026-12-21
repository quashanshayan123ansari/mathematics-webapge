// Shared page chrome: top bar, ambient background, command palette, footer, rich text with KaTeX, scroll reveal.
import katex from '../vendor/katex/katex.mjs';
import { BRANCHES, catById } from './branches.js';

export const LOGO = `<svg class="logo" viewBox="0 0 32 32" fill="none" aria-hidden="true">
  <defs><linearGradient id="lg" x1="0" y1="0" x2="32" y2="32"><stop stop-color="#5ed3a0"/><stop offset=".5" stop-color="#7aa2ff"/><stop offset="1" stop-color="#c792ff"/></linearGradient></defs>
  <rect x="1" y="1" width="30" height="30" rx="9" stroke="url(#lg)" stroke-width="1.5" fill="rgba(122,162,255,.08)"/>
  <path d="M9 11h9M9 11l5 5-5 5h9" stroke="url(#lg)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="19" y="13" width="6" height="6" rx="1" stroke="url(#lg)" stroke-width="1.5" transform="rotate(12 22 16)"/>
</svg>`;

const ICON_SEARCH = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';

export function chrome(root) {
  const amb = document.createElement('div');
  amb.className = 'ambient';
  amb.innerHTML = '<i></i><i></i><i></i>';
  document.body.prepend(amb);

  const bar = document.createElement('header');
  bar.className = 'topbar';
  bar.innerHTML = `<div class="wrap">
    <a class="brand" href="${root}">${LOGO}<span>Mathematics <span class="grad">in Every Dimension</span></span></a>
    <nav>
      <a class="hide-sm" href="${root}#branches">Branches</a>
      <a class="hide-sm" href="${root}#map">Map</a>
      <button class="search-btn" type="button">${ICON_SEARCH}<span>Search branches</span><span class="kbd">Ctrl K</span></button>
    </nav></div>`;
  document.body.prepend(bar);

  // command palette
  const pal = document.createElement('div');
  pal.className = 'palette';
  pal.innerHTML = '<div class="palette-box"><input placeholder="Jump to a branch…" aria-label="Search branches"><ul></ul></div>';
  document.body.appendChild(pal);
  const input = pal.querySelector('input'), list = pal.querySelector('ul');
  let sel = 0, items = [];
  const renderList = () => {
    const q = input.value.trim().toLowerCase();
    items = BRANCHES.filter(b => !q || (b.name + ' ' + b.tagline + ' ' + catById[b.category].name).toLowerCase().includes(q));
    sel = Math.min(sel, Math.max(0, items.length - 1));
    list.innerHTML = '';
    items.forEach((b, i) => {
      const li = document.createElement('li');
      if (i === sel) li.className = 'sel';
      const a = document.createElement('a');
      a.href = `${root}branches/${b.slug}/`;
      a.style.setProperty('--cat', catById[b.category].color);
      a.innerHTML = '<span class="dot"></span><span></span><small></small>';
      a.children[1].textContent = b.name;
      a.children[2].textContent = `${b.dim} · ${catById[b.category].name}`;
      li.appendChild(a);
      list.appendChild(li);
    });
    list.querySelector('.sel')?.scrollIntoView({ block: 'nearest' });
  };
  const open = () => { pal.classList.add('open'); input.value = ''; sel = 0; renderList(); input.focus(); };
  const close = () => pal.classList.remove('open');
  bar.querySelector('.search-btn').addEventListener('click', open);
  pal.addEventListener('click', e => { if (e.target === pal) close(); });
  input.addEventListener('input', () => { sel = 0; renderList(); });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.classList.contains('open') ? close() : open(); }
    else if (e.key === '/' && !pal.classList.contains('open') && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); open(); }
    if (!pal.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(items.length - 1, sel + 1); renderList(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); renderList(); }
    else if (e.key === 'Enter' && items[sel]) location.href = `${root}branches/${items[sel].slug}/`;
  });

  const foot = document.createElement('footer');
  foot.innerHTML = `<div class="wrap"><span>Mathematics in Every Dimension · ${BRANCHES.length} branches, each with a live visualization.</span>
    <span>Built with Canvas, Three.js and KaTeX · <a href="https://github.com/quashanshayan123ansari/mathematics-webapge">Source on GitHub</a></span></div>`;
  document.body.appendChild(foot);
}

/** Render text with inline $…$ and display $$…$$ math into an element. */
export function rich(el, text) {
  el.textContent = '';
  const parts = String(text).split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g);
  for (const part of parts) {
    if (!part) continue;
    if (part.startsWith('$$')) {
      const span = document.createElement('span');
      katex.render(part.slice(2, -2), span, { displayMode: true, throwOnError: false });
      el.appendChild(span);
    } else if (part.startsWith('$') && part.length > 2) {
      const span = document.createElement('span');
      katex.render(part.slice(1, -1), span, { throwOnError: false });
      el.appendChild(span);
    } else {
      // allow **bold**
      part.split(/(\*\*[^*]+\*\*)/g).forEach(t => {
        if (t.startsWith('**')) { const b = document.createElement('b'); b.textContent = t.slice(2, -2); el.appendChild(b); }
        else if (t) el.appendChild(document.createTextNode(t));
      });
    }
  }
  return el;
}

export function tex(el, src, display = true) {
  katex.render(src, el, { displayMode: display, throwOnError: false });
  return el;
}

export function reveal(root = document) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  root.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/** A branch preview card with thumbnail. */
export function card(r, root) {
  const c = catById[r.category];
  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const a = mk('a', 'card'); a.href = `${root}branches/${r.slug}/`; a.style.setProperty('--c', c.color);
  const th = mk('div', 'thumb'); const img = mk('img'); img.loading = 'lazy'; img.alt = ''; img.src = `${root}assets/thumbs/${r.slug}.jpg`; th.appendChild(img);
  a.append(th, mk('span', `badge d${r.dim[0]}`, r.dim));
  const body = mk('div', 'body'); body.append(mk('div', 'kicker', c.name), mk('h4', '', r.name), mk('p', '', r.tagline)); a.appendChild(body);
  return a;
}
