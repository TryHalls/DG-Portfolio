import { clamp, ease, mix, ramp } from './progress';

export function identityScene() {
  const scene = document.querySelector<HTMLElement>('[data-scene]');
  const pin = scene?.querySelector<HTMLElement>('[data-pin]');
  const intro = scene?.querySelector<HTMLElement>('[data-intro]');
  const actions = intro?.querySelector<HTMLElement>('[data-intro-actions]');
  const front = scene?.querySelector<HTMLElement>('[data-front-plate]');
  const narrative = scene?.querySelector<HTMLElement>('.scene__narrative');
  const processAnchor = scene?.querySelector<HTMLElement>('[data-process-anchor]');
  if (!scene || !pin || !intro || !actions || !front || !narrative || !processAnchor) throw new Error('Escena de identidad incompleta');
  let geometry = measure();
  function measure() {
    const width = pin!.clientWidth;
    const height = pin!.clientHeight;
    const mobile = width < 1024;
    return {
      width, height,
      start: scene!.getBoundingClientRect().top + window.scrollY,
      distance: Math.max(1, scene!.offsetHeight - height),
      introTop: Math.max(height * .575, intro!.offsetHeight + 26),
      mergedTop: height * (mobile ? .17 : .227),
      mergedScale: mobile ? Math.min(1.19, (height * .54) / front!.offsetHeight) : Math.min(1.06, (height * .60) / front!.offsetHeight),
      shift: width < 640 ? Math.min(117, width * .29) : Math.min(165, Math.max(125, width * .108)),
    };
  }

  function render(y: number) {
    const { start, distance, height, shift, introTop, mergedTop, mergedScale } = geometry;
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
  }

  return {
    measure() { geometry = measure(); },
    render,
    enable(active: boolean) {
      scene.classList.toggle('scene--ready', active);
      processAnchor.id = active ? 'proceso' : '';
      narrative.id = active ? '' : 'proceso';
      actions.inert = false;
    },
  };
}
