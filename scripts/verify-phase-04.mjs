// Phase 04: case pages, media behaviour, keyboard, touch, no-JS and public content.
// Needs the preview on 4322 (or DG_PREVIEW_URL). `--webkit` runs the same checks in WebKit.
import assert from 'node:assert/strict';
import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { chromium, webkit } from 'playwright-core';

const base = process.env.DG_PREVIEW_URL || 'http://127.0.0.1:4322';
const dir = new URL('../verification/evidence/phase-04/', import.meta.url);
await mkdir(dir, { recursive: true });
const wk = process.argv.includes('--webkit');
const browser = wk ? await webkit.launch({ executablePath: process.env.DG_WEBKIT_PATH }) : await chromium.launch();
const results = { at: new Date().toISOString(), engine: wk ? 'WebKit' : 'Chromium', version: browser.version(), views: [] };
const sizes = [[1440, 900], [390, 844], [1920, 1080], [1280, 720], [768, 1024], [320, 720]];
const cases = { 'identidad-dg': 0, 'pausa-cafe': 7, 'error-404': 3, 'calculated-motion': 1, 'anuncio-de-boligrafos': 4, estrategia: 0, videocurriculum: 2 };
const isMedia = url => /\.(mp3|mp4)(\?|$)/.test(url);
const state = page => page.locator('audio, video').evaluateAll(list => list.map(m => ({ paused: m.paused, autoplay: m.autoplay, preload: m.preload, controls: m.controls, time: m.currentTime })));
const frames = page => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
const playing = (page, selector) => page.waitForFunction(s => { const m = document.querySelector(s); return !m.paused && m.currentTime > 0.15; }, selector, { timeout: 15000 });

async function open(context, errors, path = '/') {
  const page = await context.newPage();
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()); });
  const response = await page.goto(base + path);
  assert.equal(response.status(), 200, path);
  await page.evaluate(() => document.fonts.ready);
  return page;
}
// Lazy images only load near the viewport.
async function loadImages(page) {
  for (const image of await page.locator('img').all()) {
    if (await image.isVisible()) await image.scrollIntoViewIfNeeded();
  }
  await page.waitForFunction(() => [...document.images].filter(i => i.offsetParent).every(i => i.complete && i.naturalWidth > 0), null, { timeout: 15000 });
}

try {
  for (const [width, height] of wk ? sizes.slice(0, 2) : sizes) {
    const mobile = width < 640;
    const context = await browser.newContext({ viewport: { width, height }, hasTouch: mobile, isMobile: mobile });
    const result = { width, height, errors: [], cases: {} };
    results.views.push(result);

    for (const [slug, expected] of Object.entries(cases)) {
      const requested = [];
      const listener = request => { if (isMedia(request.url())) requested.push(request.url()); };
      context.on('request', listener);
      const page = await open(context, result.errors, '/trabajos/' + slug + '/');
      await loadImages(page);
      assert.equal(await page.locator('.case-media__item').count(), expected, slug + ' piezas');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, slug + ' sin desbordamiento');
      for (const heading of ['Contexto', 'Mi contribución', 'Entregables', 'Créditos']) {
        assert.equal(await page.getByRole('heading', { name: heading, exact: true }).count(), 1, slug + ' ' + heading);
      }
      assert.ok(await page.locator('.case-media__item img').evaluateAll(list => list.every(i => i.alt.length > 10 && i.width > 0 && i.getAttribute('height'))), slug + ' alt');
      assert.ok((await state(page)).every(m => m.paused && !m.autoplay && m.preload === 'none' && m.controls), slug + ' sin autoplay');
      assert.deepEqual(requested, [], slug + ' no descarga medios antes de pulsar');
      result.cases[slug] = true;
      context.off('request', listener);
      await page.close();
    }

    // Home: the whole journey downloads no audio or video; the player starts only on demand.
    const requested = [];
    const listener = request => { if (isMedia(request.url())) requested.push(request.url()); };
    context.on('request', listener);
    const home = await open(context, result.errors);
    await home.waitForSelector('.journey-ready');
    for (const id of ['#pausa-cafe', '#error-404', '#metodo', '#archivo', '#perfil']) {
      await home.locator(id).evaluate(el => scrollTo(0, el.offsetTop + (el.offsetHeight - innerHeight) * .7));
      await frames(home);
    }
    await home.waitForTimeout(300);
    assert.equal(await home.locator('audio, video').count(), 1);
    assert.ok((await state(home)).every(m => m.paused && !m.autoplay));
    assert.deepEqual(requested, [], 'portada sin descarga de medios');
    context.off('request', listener);

    // Keyboard: tabbing into the pinned archive exposes the player before using it.
    await home.evaluate(() => scrollTo(0, document.querySelector('#metodo').offsetTop));
    await home.locator('.note-list li:last-child a').focus();
    let reached = false;
    for (let i = 0; i < 6 && !reached; i++) {
      await home.keyboard.press(wk ? 'Alt+Tab' : 'Tab');
      reached = await home.evaluate(() => document.activeElement?.tagName === 'AUDIO');
    }
    assert.ok(reached, 'el reproductor recibe el foco con teclado');
    await frames(home);
    await home.waitForTimeout(300);
    const box = await home.locator('.record audio').boundingBox();
    assert.ok(box.y >= 60 && box.y + box.height <= height && box.x >= 0 && box.x + box.width <= width, 'reproductor visible al enfocarlo ' + JSON.stringify(box));
    if (mobile && !wk) await home.touchscreen.tap(box.x + 24, box.y + box.height / 2);
    else if (!wk) await home.keyboard.press('Space');
    else await home.mouse.click(box.x + 24, box.y + box.height / 2);
    await playing(home, '.record audio');
    result.homeAudio = mobile ? 'tacto' : 'teclado';
    await home.locator('.record audio').evaluate(m => m.pause());

    // Contact and focus in the closing scene.
    await home.locator('.profile-contact a').first().focus();
    await frames(home);
    assert.deepEqual(await home.locator('.profile-contact a').evaluateAll(list => list.map(a => a.getAttribute('href'))),
      ['mailto:contacdylang@gmail.com', 'https://www.linkedin.com/in/dylan-gil-157029340']);
    // Menu order matches on desktop and mobile.
    const order = await home.locator(mobile ? '.masthead__mobile .menu-panel > :is(a, details > summary), .masthead__mobile .menu-panel > details' : '.masthead__desktop > *')
      .evaluateAll(list => list.map(e => (e.matches('details') ? e.querySelector('summary') : e).textContent.trim()).filter((t, i, all) => all.indexOf(t) === i));
    assert.deepEqual(order, ['Inicio', 'Trabajo', 'Método', 'Perfil']);
    const icon = await home.locator('link[rel="icon"]').getAttribute('href');
    assert.match(icon, /favicon-64.*\.png/);
    assert.equal((await context.request.get(base + icon)).status(), 200);
    await home.close();

    // One active player: starting a second one pauses the first.
    const campaign = await open(context, result.errors, '/trabajos/pausa-cafe/');
    await campaign.locator('video').nth(0).evaluate(m => { m.muted = true; return m.play(); });
    await playing(campaign, 'video');
    await campaign.locator('video').nth(3).evaluate(m => { m.muted = true; return m.play(); });
    await campaign.waitForFunction(() => { const v = document.querySelectorAll('video'); return v[0].paused && !v[3].paused && v[3].currentTime > 0.15; });
    const videos = await campaign.locator('video').evaluateAll(list => list.map(v => [v.getAttribute('width'), v.getAttribute('height')]));
    assert.ok(videos.every(([w, h]) => +w > 0 && +h > 0));
    result.singlePlayer = true;
    await campaign.close();

    const strategy = await open(context, result.errors, '/trabajos/estrategia/');
    const table = strategy.getByRole('table');
    assert.match(await table.locator('caption').textContent(), /Simulación académica/);
    assert.match(await table.textContent(), /977,50 €[\s\S]*3\.850,00 €[\s\S]*92,5 %[\s\S]*15,5 %/);
    await strategy.close();

    // Without JavaScript and with reduced motion the evidence stays available.
    for (const mode of ['html', 'reduce']) {
      const plain = await browser.newContext({ viewport: { width, height }, javaScriptEnabled: mode !== 'html', reducedMotion: mode === 'reduce' ? 'reduce' : 'no-preference' });
      for (const path of ['/', '/trabajos/pausa-cafe/', '/trabajos/calculated-motion/']) {
        const page = await open(plain, result.errors, path);
        await loadImages(page);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, mode + ' ' + path);
        assert.ok(await page.locator('audio, video').evaluateAll(list => list.length > 0 && list.every(m => m.controls && m.offsetHeight > 0)), mode + ' controles ' + path);
        await page.close();
      }
      await plain.close();
      result[mode] = true;
    }
    await context.close();
    assert.deepEqual(result.errors, []);
    console.log(width + 'x' + height + ' OK');
  }

  // Public output.
  const dist = new URL('../dist/', import.meta.url);
  const files = await readdir(dist, { recursive: true });
  let total = 0;
  const heavy = [];
  for (const file of files) {
    const info = await stat(new URL(file, dist));
    if (!info.isFile()) continue;
    total += info.size;
    const limit = /\.mp[34]$/.test(file) ? 6_000_000 : 2_000_000;
    if (info.size > limit) heavy.push(file);
    assert.ok(!/(\.pdf|\.docx|\.pptx|\.zip|\.webm|\.mov|_v2|research|verification|foto_personal|WhatsApp|VideoCV_|Anuncio(%20| )Boligrafo|Espresso_pouring)/i.test(file), 'archivo público no permitido: ' + file);
    // Metadata and markup of every public file, binary ones included.
    const bytes = (await readFile(new URL(file, dist))).toString('latin1');
    const forbidden = /drive\.google|canva\.com|suno\.com|nutritracks|cursosai|aprendo ia|umbral|mkopyebless|mkobless|dylangil1008|dylan\.dev2402|DG-Brand-Source|\/home\/dylandev/i;
    assert.ok(!forbidden.test(bytes), 'contenido no permitido en ' + file + ': ' + bytes.match(forbidden)?.[0]);
  }
  assert.deepEqual(heavy, [], 'límites de peso');
  results.dist = { files: files.length, bytes: total };
  console.log('dist', total, 'bytes');
  await writeFile(new URL((wk ? 'webkit' : 'chromium') + '.json', dir), JSON.stringify(results, null, 2));
} catch (error) {
  results.failure = String(error);
  await writeFile(new URL((wk ? 'webkit' : 'chromium') + '.json', dir), JSON.stringify(results, null, 2));
  throw error;
} finally {
  await browser.close();
}
