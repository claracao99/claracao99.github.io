// The scroll bar: the browser's is hidden and this one drawn instead, in the
// site's ink, down the right edge. It follows whichever pane scrolls: the
// work (the page), a case or the About. Drag the segment, or press the line,
// to scroll. Mouse/trackpad only.

const root = document.documentElement;
const body = document.body;

const bar = document.createElement('div');
bar.className = 'sbar';
bar.setAttribute('aria-hidden', 'true');
bar.innerHTML = '<i class="sbar__track"><i class="sbar__thumb"></i></i>';
body.append(bar);
const track = bar.firstChild;
const thumb = track.firstChild;

const panes = { case: document.querySelector('.case'), about: document.querySelector('.about') };
const pane = () => panes[body.dataset.view] ?? document.scrollingElement;

let frame = 0;
let idle = 0;

function draw() {
  frame = 0;
  const el = pane();
  const view = el.clientHeight;
  const full = el.scrollHeight;
  const room = full - view;
  bar.classList.toggle('is-off', room < 2);
  if (room < 2) return;
  const size = track.clientHeight;
  const len = Math.max(24, Math.round((size * view) / full));
  const at = Math.min(Math.max(el.scrollTop / room, 0), 1) * (size - len);
  thumb.style.height = `${len}px`;
  thumb.style.transform = `translateY(${at}px)`;
}

function update(moving) {
  if (!frame) frame = requestAnimationFrame(draw);
  if (!moving) return;
  bar.classList.add('is-moving');
  clearTimeout(idle);
  idle = setTimeout(() => bar.classList.remove('is-moving'), 900);
}

addEventListener('scroll', () => update(true), { passive: true });
for (const p of Object.values(panes)) p?.addEventListener('scroll', () => update(true), { passive: true });
addEventListener('resize', () => update(false));
new MutationObserver(() => update(false)).observe(body, { attributes: true, attributeFilter: ['data-view'] });
const sizes = new ResizeObserver(() => update(false));
for (const p of Object.values(panes)) if (p) { sizes.observe(p); new MutationObserver(() => update(false)).observe(p, { childList: true, subtree: true }); }
sizes.observe(document.body);

// Dragging: the segment follows the pointer 1:1. Pressing the line off the
// segment centres the segment there first. Snap pauses while held, so the
// work settles on the nearest stop on release.
let grab = null;

bar.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  e.preventDefault();
  const el = pane();
  const r = track.getBoundingClientRect();
  const size = r.height;
  const len = thumb.offsetHeight;
  const offset = e.target === thumb ? e.clientY - thumb.getBoundingClientRect().top : len / 2;
  grab = { el, r, size, len, offset };
  bar.setPointerCapture(e.pointerId);
  bar.classList.add('is-held');
  root.classList.add('sbar-held');
  follow(e);
});

function follow(e) {
  if (!grab) return;
  const { el, r, size, len, offset } = grab;
  const pos = e.clientY - r.top - offset;
  const f = Math.min(Math.max(pos / (size - len), 0), 1);
  el.scrollTop = f * (el.scrollHeight - el.clientHeight);
}

bar.addEventListener('pointermove', follow);
const release = () => {
  if (!grab) return;
  grab = null;
  bar.classList.remove('is-held');
  root.classList.remove('sbar-held');
};
bar.addEventListener('pointerup', release);
bar.addEventListener('pointercancel', release);

update(false);
