import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { identityScene } from './identity-scene';
import { chapterMotion, entryMask } from './chapter-motion';
import { clamp } from './progress';

export function startJourney() {
  const main = document.querySelector<HTMLElement>('main')!;
  const hero = identityScene();
  const panels = [...main.querySelectorAll<HTMLElement>(':scope > section')];
  const motion = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 540px) and (min-width: 300px)');
  const pointer = matchMedia('(pointer: fine)');
  const renderers = panels.map(el => el.hasAttribute('data-chapter') ? chapterMotion(el) : null);
  let lenis: Lenis | undefined;
  let frame = 0;
  let dirty = false;
  let active = false;
  let lastY = window.scrollY;
  // Time of the last user scroll input. Scroll offsets the browser applies while relayouting
  // (resize, rotation, toolbar) are not user intent and must not replace the saved anchor.
  let lastInput = 0;
  let dirtyAt = 0;
  const SAVE_KEY = 'dg:position:' + location.pathname;

  function measure() {
    return panels.map(el => {
      const start = el.offsetTop;
      const pin = el.querySelector<HTMLElement>('.chapter__pin, .scene__pin');
      const height = pin?.offsetHeight || innerHeight;
      return { start, height, length: el.offsetHeight, distance: Math.max(1, el.offsetHeight - height) };
    });
  }
  let boxes = measure();
  // A reading block and the exit edge of a pin each have their own coordinate.
  function position(y: number) {
    const i = boxes.findLastIndex(box => y >= box.start - 1);
    const box = boxes[Math.max(0, i)];
    const local = y - box.start;
    const exit = active && !!panels[i]?.querySelector('[data-pin],.chapter__pin') && local > box.distance;
    return { i: Math.max(0, i), exit, fraction: exit ? (local - box.distance) / box.height : local / (active && panels[i]?.querySelector('[data-pin],.chapter__pin') ? box.distance : box.length) };
  }
  function restore(pos: ReturnType<typeof position>) {
    const box = boxes[pos.i];
    if (!box) return;
    const pinned = active && panels[pos.i].querySelector('[data-pin],.chapter__pin');
    const local = pos.exit && pinned ? box.distance + pos.fraction * box.height : clamp(pos.fraction) * (pinned ? box.distance : box.length);
    const top = box.start + local;
    window.scrollTo({ top, behavior: 'instant' });
    lenis?.scrollTo(top, { immediate: true, force: true });
  }
  // Offscreen chapters are parked at the nearest endpoint, including after a jump.
  const painted: number[] = [];
  function paint() {
    lastY = scrollY;
    if (!active) return;
    boxes.forEach(({ start, distance, height }, i) => {
      if (i && !renderers[i]) return;
      const y = Math.max(start - height, Math.min(lastY, start + distance + height));
      if (painted[i] === y) return;
      painted[i] = y;
      if (i === 0) { hero.render(y); return; }
      const p = panels[i].id === 'perfil' ? (y - start + height) / (distance + height) : (y - start) / distance;
      renderers[i]?.render(clamp(p));
      entryMask(panels[i], start, start + distance, height, y);
    });
  }
  function schedule() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (dirty) {
        const pos = position(lastY);
        const old = boxes[pos.i];
        boxes = measure();
        const now = boxes[pos.i];
        hero.measure();
        lenis?.resize();
        // A scroll that arrived after the resize takes precedence over the old anchor.
        const userScrolled = lastInput > dirtyAt;
        if (active && !userScrolled && (Math.abs(scrollY - lastY) >= 2 || old.start !== now.start || old.distance !== now.distance)) restore(pos);
        dirty = false;
        painted.length = 0;
      }
      paint();
    });
  }
  function layout() { if (!dirty) dirtyAt = performance.now(); dirty = true; schedule(); }
  function configure(first = false) {
    // lastY is the last position painted with the current boxes; scrollY may already be shifted by the browser.
    const pos = position(first ? scrollY : lastY);
    const old = active;
    active = motion.matches;
    hero.enable(active);
    main.classList.toggle('journey-ready', active);
    lenis?.destroy();
    lenis = active && pointer.matches ? new Lenis({ autoRaf: true, lerp: .085, smoothWheel: true, syncTouch: false, allowNestedScroll: true }) : undefined;
    boxes = measure();
    hero.measure();
    painted.length = 0;
    if (!active) renderers.forEach(renderer => renderer?.reset());
    if (!first && old !== active) restore(pos);
    paint();
  }
  function alignFragment() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    target.scrollIntoView({ behavior: 'instant' });
    lenis?.scrollTo(scrollY, { immediate: true, force: true });
    paint();
  }
  history.scrollRestoration = 'manual';
  configure(true);
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  let saved = history.state?.dgPosition;
  // A reload can drop the pagehide replaceState and leave history.state at the last idle
  // position, so the copy in sessionStorage wins. Back/forward keeps the per-entry state.
  if (navigation?.type === 'reload') {
    try { saved = JSON.parse(sessionStorage.getItem(SAVE_KEY) || 'null') ?? saved; } catch { /* keep history.state */ }
  }
  if (saved && (navigation?.type === 'back_forward' || navigation?.type === 'reload')) restore(saved);
  else alignFragment();
  window.addEventListener('hashchange', alignFragment);
  paint();
  let saveTimer = 0;
  function save() {
    const pos = position(scrollY);
    history.replaceState({ ...history.state, dgPosition: pos }, '');
    try { sessionStorage.setItem(SAVE_KEY, JSON.stringify(pos)); } catch { /* storage may be unavailable */ }
  }
  window.addEventListener('pagehide', save);
  window.addEventListener('scroll', () => {
    schedule();
    clearTimeout(saveTimer);
    saveTimer = window.setTimeout(save, 200);
  }, { passive: true });
  const markInput = () => { lastInput = performance.now(); };
  for (const type of ['wheel', 'touchmove', 'keydown', 'pointerdown'] as const) window.addEventListener(type, markInput, { passive: true, capture: true });
  window.addEventListener('resize', layout);
  window.addEventListener('pageshow', event => {
    if ((event.persisted || navigation?.type === 'back_forward' || navigation?.type === 'reload') && saved) {
      restore(event.persisted && history.state?.dgPosition ? history.state.dgPosition : saved);
      paint();
    }
    layout();
  });
  const observer = new ResizeObserver(layout);
  panels.forEach(panel => observer.observe(panel));
  observer.observe(main.querySelector('[data-intro]')!);
  document.fonts.ready.then(layout);
  motion.addEventListener('change', () => configure());
  pointer.addEventListener('change', () => configure());

  const archive = document.querySelector<HTMLElement>('#archivo')!;
  archive.addEventListener('pointermove', e => {
    if (!active || !pointer.matches) return;
    archive.style.setProperty('--tilt', String((e.clientX / innerWidth - .5) * 5));
  }, { passive: true });
  archive.addEventListener('pointerleave', () => archive.style.removeProperty('--tilt'));
  // Keyboard entry into a sticky panel must expose its controls before focus lands.
  main.addEventListener('focusin', e => {
    if (!active || !(e.target instanceof Element) || !e.target.matches(':focus-visible')) return;
    const target = e.target.closest<HTMLElement>('.record, .profile-copy');
    if (!target) return;
    const i = panels.indexOf(target.closest('.chapter')!);
    const box = boxes[i];
    const min = box.start + box.distance * (target.matches('.record') ? .49 : .8);
    if (scrollY < min) { window.scrollTo(0, min); lenis?.scrollTo(min, { immediate: true }); paint(); }
  });
}
