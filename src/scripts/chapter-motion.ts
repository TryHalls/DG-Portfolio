import { clamp, ease, mix, ramp } from './progress';

export function chapterMotion(section: HTMLElement) {
  const ranks = [...section.querySelectorAll<HTMLElement>('[data-rank]')];
  const steps = [...section.querySelectorAll<HTMLElement>('[data-step]')];
  const badges = [...section.querySelectorAll<HTMLElement>('.campaign-phases span')];
  const notes = [...section.querySelectorAll<HTMLElement>('.film-notes span')];
  const satellites = [...section.querySelectorAll<HTMLElement>('.orbit-item')];
  const prompt = section.querySelector<HTMLElement>('.brief-prompt p');
  const review = section.querySelector<HTMLElement>('.brief-review p');
  const promptText = prompt?.textContent ?? '';
  const reviewText = review?.textContent ?? '';
  const set = (key: string, n: number) => section.style.setProperty('--' + key, n.toFixed(4));
  function write(element: HTMLElement | null, content: string, amount: number) {
    const text = content.substring(0, Math.round(content.length * amount));
    if (element && element.textContent !== text) element.textContent = text;
  }
  function narrate(p: number, second: number, third: number) {
    const into = ease(ramp(p, second - .022, second + .022));
    const out = ease(ramp(p, third - .022, third + .022));
    const weights = [1 - into, into - out, out];
    for (const [i, el] of steps.entries()) {
      el.style.setProperty('--weight', String(weights[i]));
      el.style.setProperty('--lift', String(i === 0 || (i === 1 && out > 0) ? -1 : 1));
      el.inert = weights[i] < .5;
      ranks[i]?.style.setProperty('--weight', String(weights[i]));
      badges[i]?.style.setProperty('--weight', String(weights[i]));
    }
  }
  function render(p: number) {
    switch (section.id) {
      case 'pausa-cafe':
        narrate(p, .24, .84);
        set('wash', ease(ramp(p, .03, .2)));
        set('build', ease(ramp(p, .24, .86)));
        break;
      case 'error-404': {
        narrate(p, .42, .68);
        const turn = ease(ramp(p, 0, .24));
        set('turn', mix(70, 0, turn) - 10 * ease(ramp(p, .24, .92)));
        set('land', turn);
        set('travel', ramp(p, .30, .92));
        notes.forEach((el, i) => {
          const t = ramp(p, .36 + i * .16, .41 + i * .16);
          el.style.setProperty('--show', String(ease(t) * (1 - ramp(p, .56 + i * .16, .63 + i * .16))));
        });
        break;
      }
      case 'metodo':
        set('dock', ease(ramp(p, 0, .18)));
        set('brief', ease(ramp(p, .18, .24)));
        write(prompt, promptText, ramp(p, .24, .36));
        set('sent', ease(ramp(p, .38, .44)));
        set('wait', ramp(p, .43, .45) * (1 - ramp(p, .49, .51)));
        set('review', ease(ramp(p, .50, .55)));
        write(review, reviewText, ramp(p, .50, .74));
        set('result', ease(ramp(p, .74, .80)));
        break;
      case 'archivo':
        set('open', ease(ramp(p, .28, .42)));
        set('detail', ease(ramp(p, .42, .48)));
        set('expand', ease(ramp(p, .66, .74)));
        break;
      case 'perfil': {
        const arrive = ease(ramp(p, .20, .75));
        set('arrive', arrive);
        set('call', ease(ramp(p, .55, .85)));
        satellites.forEach((item, i) => {
          const angle = i * 2 * Math.PI / satellites.length - 1.2 * (1 - arrive);
          const radius = mix(.25, 1, arrive);
          item.style.setProperty('--x', String(Math.cos(angle) * radius));
          item.style.setProperty('--y', String(Math.sin(angle) * radius * .55));
          item.style.zIndex = String(Math.round(5 + 4 * Math.sin(angle)));
        });
        break;
      }
    }
  }
  return {
    render,
    reset() {
      steps.forEach(el => { el.inert = false; });
      write(prompt, promptText, 1);
      write(review, reviewText, 1);
    },
  };
}

export function entryMask(section: HTMLElement, start: number, end: number, height: number, y: number) {
  const amount = clamp((start - y) / height) || clamp((y - end) / height);
  section.style.setProperty('--mask', amount.toFixed(4));
}
