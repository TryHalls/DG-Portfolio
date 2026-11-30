import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const clamp = (value: number) => Math.max(0, Math.min(value, 1));
const ramp = (value: number, start: number, end: number) => clamp((value - start) / (end - start));
const mix = (a: number, b: number, amount: number) => a + (b - a) * amount;
const ease = (p: number) => p * p * (3 - 2 * p);

export function startIdentityScene() {
  const scene = document.querySelector<HTMLElement>('[data-scene]');
  const pin = scene?.querySelector<HTMLElement>('[data-pin]');
  const intro = scene?.querySelector<HTMLElement>('[data-intro]');
  const actions = intro?.querySelector<HTMLElement>('[data-intro-actions]');
  const front = scene?.querySelector<HTMLElement>('[data-front-plate]');
  const narrative = scene?.querySelector<HTMLElement>('.scene__narrative');
  const processAnchor = scene?.querySelector<HTMLElement>('[data-process-anchor]');
  const next = document.querySelector<HTMLElement>('[data-next-section]');
  if (!scene || !pin || !intro || !actions || !front || !next || !narrative || !processAnchor) return;

  const motion = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 540px) and (min-width: 300px)');
  const pointer = matchMedia('(pointer: fine)');
  let lenis: Lenis | undefined;
  let frame = 0;
  let resize = false;
  let geometry = measure();
  let lastY = window.scrollY;

  function measure() {
    const width = pin!.clientWidth;
    const height = pin!.clientHeight;
    const mobile = width < 1024;
    return {
      width, height,
      start: scene!.getBoundingClientRect().top + window.scrollY,
      distance: Math.max(1, scene!.offsetHeight - height),
      nextStart: next!.getBoundingClientRect().top + window.scrollY,
      introTop: Math.max(height * .575, intro!.offsetHeight + 26),
      mergedTop: height * (mobile ? .17 : .227),
      mergedScale: mobile ? Math.min(1.19, (height * .54) / front!.offsetHeight) : Math.min(1.06, (height * .60) / front!.offsetHeight),
      shift: width < 640 ? Math.min(117, width * .29) : Math.min(165, Math.max(125, width * .108)),
    };
  }

  function render(y: number) {
    const { start, distance, height, shift, introTop, mergedTop, mergedScale, nextStart } = geometry;
    const p = clamp((y - start) / distance);
    const merge = ease(ramp(p, 0, .29));
    const settle = ease(ramp(p, .29, .48));
    const x = shift * (1 - merge);
    const frontY = mix(introTop, mergedTop, merge);
    const scale = mix(1, mergedScale, merge);
    const introAlpha = 1 - ramp(p, .03, .14);
    const transition = ease(ramp(p, .62, .71));
    const retreat = ramp(y, start + distance, start + distance + height);
    const properties = {
      '--front-transform': `translate3d(calc(-50% - ${x}px), ${frontY}px, 0) rotateZ(${-8 * (1 - merge)}deg) rotateY(${16 * (1 - merge)}deg) scale(${scale})`,
      '--back-transform': `translate3d(calc(-50% + ${x + 7 * merge - 1 * settle}px), ${frontY + mix(height * .09, 3, merge)}px, ${mix(-35, -12, merge)}px) rotateZ(${8 * (1 - merge)}deg) rotateY(${-17 * (1 - merge)}deg) scale(${scale})`,
      '--intro-y': `${-120 * ramp(p, 0, .29)}px`,
      '--intro-alpha': introAlpha,
      '--spec-alpha': 1 - ramp(p, .065, .22),
      '--color-alpha': ease(ramp(p, .33, .43)) * (1 - ease(ramp(p, .69, .82))),
      '--phase-a': ease(ramp(p, .29, .37)) * (1 - transition),
      '--phase-b': transition,
      '--exit-clip': retreat ? `inset(${retreat * 7}% round ${retreat * 56}px)` : 'none',
      '--exit-alpha': 1 - retreat * .9,
    };
    for (const [name, value] of Object.entries(properties)) scene!.style.setProperty(name, String(value));
    const focusInIntro = actions!.contains(document.activeElement);
    if (focusInIntro && introAlpha <= .15 && document.activeElement instanceof HTMLElement) {
      document.querySelector<HTMLElement>('main')?.focus({ preventScroll: true });
    }
    const inactive = introAlpha <= .15;
    if (actions!.inert !== inactive) actions!.inert = inactive;
    const entering = ease(1 - clamp((nextStart - y) / height));
    next!.style.setProperty('--enter-y', `${(1 - entering) * 28}px`);
    next!.style.setProperty('--enter-alpha', String(.74 + entering * .26));
    lastY = y;
  }

  function update() {
    frame = 0;
    if (!scene!.classList.contains('scene--ready')) return;
    if (resize) {
      const previous = geometry;
      geometry = measure();
      resize = false;
      const wasPinned = lastY > previous.start && lastY < previous.start + previous.distance;
      if (wasPinned && previous.distance !== geometry.distance) {
        const progress = (lastY - previous.start) / previous.distance;
        const target = geometry.start + progress * geometry.distance;
        lenis?.resize();
        window.scrollTo({ top: target, behavior: 'instant' });
        lenis?.scrollTo(target, { immediate: true, force: true });
      }
    }
    render(window.scrollY);
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function scheduleLayout() {
    resize = true;
    schedule();
  }

  function configureMotion() {
    const wasReady = scene!.classList.contains('scene--ready');
    const offset = next!.getBoundingClientRect().top;
    const previousProgress = ramp(lastY, geometry.start, geometry.start + geometry.distance);
    lenis?.destroy();
    lenis = undefined;
    scene!.classList.toggle('scene--ready', motion.matches);
    next!.classList.toggle('case-lead--ready', motion.matches);
    processAnchor!.id = motion.matches ? 'proceso' : '';
    narrative!.id = motion.matches ? '' : 'proceso';
    if (!motion.matches) {
      actions!.inert = false;
      next!.style.removeProperty('--enter-y');
      next!.style.removeProperty('--enter-alpha');
      if (wasReady && offset <= geometry.height) {
        window.scrollTo({ top: window.scrollY + next!.getBoundingClientRect().top - offset, behavior: 'instant' });
      } else if (wasReady && previousProgress > .15) {
        narrative!.scrollIntoView();
      }
      return;
    }
    geometry = measure();
    if (pointer.matches) {
      lenis = new Lenis({ autoRaf: true, lerp: .085, smoothWheel: true, syncTouch: false, allowNestedScroll: true });
    }
    render(window.scrollY);
  }

  configureMotion();
  const observer = new ResizeObserver(scheduleLayout);
  observer.observe(pin);
  observer.observe(intro);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', scheduleLayout, { passive: true });
  window.addEventListener('pageshow', scheduleLayout);
  motion.addEventListener('change', configureMotion);
  pointer.addEventListener('change', configureMotion);
}
