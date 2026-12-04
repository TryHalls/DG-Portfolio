import assert from 'node:assert/strict';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const base = process.env.DG_PREVIEW_URL ?? 'http://127.0.0.1:4322';
const output = new URL('../docs/verification/evidence/', import.meta.url).pathname;
const dist = new URL('../dist/', import.meta.url).pathname;
const viewports = [[1440, 900], [390, 844], [1920, 1080], [1280, 720], [768, 1024], [320, 720]];
const result = { checkedAt: new Date().toISOString(), base, viewports: [], checks: {} };

function snapshot() {
  const query = (selector) => document.querySelector(selector);
  const box = (selector) => {
    const element = query(selector);
    const { x, y, width, height } = element.getBoundingClientRect();
    return { x, y, width, height };
  };
  const opacity = (selector) => Number(getComputedStyle(query(selector)).opacity);
  const scene = query('.scene');
  const pin = query('.scene__pin');
  const distance = scene.offsetHeight - pin.offsetHeight;
  return {
    y: scrollY, viewport: [innerWidth, innerHeight], distance, sceneHeight: scene.offsetHeight,
    documentWidth: document.documentElement.scrollWidth,
    progress: Math.min(1, scrollY / Math.max(1, distance)),
    intro: opacity('.scene__intro'), phases: [opacity('[data-phase="0"]'), opacity('[data-phase="1"]')],
    pinOpacity: opacity('.scene__pin'), pinClip: getComputedStyle(pin).clipPath,
    front: box('[data-front-plate]'), back: box('[data-back-plate]'),
    heading: box('#hero-title'), headingSize: getComputedStyle(query('#hero-title')).fontSize,
    header: box('.masthead__bar'), narrative: box('.scene__narrative'),
    entry: box('.case-lead__inner'), entryOpacity: opacity('.case-lead__inner'),
    plateNodes: document.querySelectorAll('[data-plates] .plate').length,
    markNodes: document.querySelectorAll('[data-plates] img').length,
  };
}

async function ready(page, suffix = '/') {
  const response = await page.goto(base + suffix);
  assert.equal(response.status(), 200, suffix);
  await page.evaluate(() => document.fonts.ready);
}

async function scrollTo(page, progress, after = 0) {
  return page.evaluate(async ({ progress, after }) => {
    const pin = document.querySelector('[data-pin]');
    const distance = document.querySelector('[data-scene]').offsetHeight - pin.offsetHeight;
    scrollTo({ top: distance * progress + pin.offsetHeight * after, behavior: 'instant' });
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  }, { progress, after });
}

async function traceScroll(page, start, end, duration) {
  return page.evaluate(async ({ start, end, duration }) => {
    const distance = document.querySelector('[data-scene]').offsetHeight - document.querySelector('[data-pin]').offsetHeight;
    const object = document.querySelector('[data-front-plate]');
    const rear = document.querySelector('[data-back-plate]');
    const frames = [];
    await new Promise((resolve) => {
      let initial;
      function tick(time) {
        initial ??= time;
        const t = Math.min(1, (time - initial) / duration);
        const { x, y, width, height } = object.getBoundingClientRect();
        frames.push({ t, yScroll: scrollY, x, y, width, height, present: object.isConnected && rear.isConnected });
        scrollTo({ top: distance * (start + t * (end - start)), behavior: 'instant' });
        if (t < 1) requestAnimationFrame(tick);
        else requestAnimationFrame(resolve);
      }
      requestAnimationFrame(tick);
    });
    return frames;
  }, { start, end, duration });
}

async function videoCheck(browser, file) {
  const page = await browser.newPage();
  try {
    await page.goto(pathToFileURL(file).href);
    await page.waitForFunction(() => document.querySelector('video')?.readyState >= 2);
    return await page.locator('video').evaluate(async (video) => {
      video.muted = true;
      await video.play();
      await new Promise((resolve) => video.addEventListener('timeupdate', resolve, { once: true }));
      return { width: video.videoWidth, height: video.videoHeight, duration: video.duration, decoded: video.getVideoPlaybackQuality().totalVideoFrames };
    });
  } finally {
    await page.close();
  }
}

await mkdir(output, { recursive: true });
const browser = await chromium.launch();
try {
  result.browser = browser.version();
  for (const [width, height] of viewports) {
    const name = width + 'x' + height;
    const primary = width === 1440 || width === 390;
    const dir = path.join(output, name);
    await mkdir(dir, { recursive: true });
    const context = await browser.newContext({
      viewport: { width, height }, isMobile: width < 640, hasTouch: width < 640, deviceScaleFactor: 1,
      recordVideo: primary ? { dir, size: { width, height } } : undefined,
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
    page.on('requestfailed', (request) => { if (request.failure()?.errorText !== 'net::ERR_ABORTED') errors.push(request.url()); });
    page.on('response', (response) => { if (response.status() >= 400) errors.push(response.status() + ' ' + response.url()); });
    const shot = (label) => page.screenshot({ path: path.join(dir, label + '.jpg'), type: 'jpeg', quality: 90 });
    const video = page.video();
    await ready(page);
    await page.waitForSelector('.scene--ready');
    await page.waitForTimeout(420);
    assert.equal(await page.locator('h1').count(), 1);
    const layout = {};
    for (const progress of [0, .14, .29, .5, .66, 1]) {
      await scrollTo(page, progress);
      const state = await page.evaluate(snapshot);
      layout[progress] = state;
      assert.equal(state.documentWidth, width, name);
      assert.ok(Math.abs(state.progress - progress) < .003, 'posición ' + progress);
      assert.equal(state.plateNodes, 2);
      assert.equal(state.markNodes, 1);
      assert.ok(state.front.x + state.front.width > 0 && state.front.x < width && state.front.y + state.front.height > 0 && state.front.y < height);
      if (primary || [0, .5, 1].includes(progress)) await shot('hero-' + progress);
    }
    assert.equal(layout[0].intro, 1);
    assert.equal(layout[.5].intro, 0);
    assert.ok(layout[0].back.x - layout[0].front.x > 100);
    assert.ok(Math.abs(layout[.29].back.x - layout[.29].front.x) < 12);
    assert.ok(Math.abs(layout[.5].front.x + layout[.5].front.width / 2 - width / 2) < 1);
    assert.ok(layout[.5].front.y >= layout[.5].header.y + layout[.5].header.height - 2);
    assert.equal(layout[.5].phases[0], 1);
    assert.equal(layout[1].phases[1], 1);
    if (width < 1024) assert.ok(layout[.5].front.y + layout[.5].front.height < layout[.5].narrative.y);
    await scrollTo(page, 1, .55);
    layout.exit = await page.evaluate(snapshot);
    assert.ok(layout.exit.pinOpacity < 1 && layout.exit.pinOpacity > .1);
    assert.ok(layout.exit.entry.y < height && layout.exit.entryOpacity > .74);
    if (primary) await shot('transicion');
    await scrollTo(page, .5);
    const reverse = await page.evaluate(snapshot);
    for (const key of ['front', 'back', 'phases', 'pinClip']) assert.deepEqual(reverse[key], layout[.5][key], name + ' scroll inverso ' + key);
    const record = { name, layout, errors };
    result.viewports.push(record);

    if (primary) {
      await scrollTo(page, 0);
      record.slow = await traceScroll(page, 0, 1.24, 4400);
      record.fastReverse = await traceScroll(page, 1.24, 0, 350);
      console.log(name, 'muestras durante la grabación:', record.slow.length, record.fastReverse.length);
      assert.ok(record.slow.length >= 15 && record.fastReverse.length >= 2);
      for (const frame of [...record.slow, ...record.fastReverse]) assert.ok(frame.present && frame.width > 0 && frame.height > 0);
      await scrollTo(page, .5);
      await page.reload();
      await page.waitForFunction(() => document.querySelector('.scene--ready'));
      await page.waitForTimeout(400);
      record.afterReload = (await page.evaluate(snapshot)).progress;
      assert.ok(Math.abs(record.afterReload - .5) < .004, 'recarga a mitad');
      await page.setViewportSize(width === 1440 ? { width: 1280, height: 720 } : { width: 768, height: 1024 });
      await page.waitForTimeout(280);
      record.afterResize = (await page.evaluate(snapshot)).progress;
      assert.ok(Math.abs(record.afterResize - .5) < .004, 'resize preserva progreso');
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(300);
      await scrollTo(page, 0);
      if (width === 390) {
        const summary = page.getByText('Menú de navegación', { exact: true }).locator('..');
        await summary.tap();
        await page.locator('.masthead__mobile nav summary').tap();
        await shot('menu');
        await page.keyboard.press('Escape');
        await page.keyboard.press('Escape');
        assert.equal(await summary.evaluate((el) => el === document.activeElement), true);
        const cdp = await context.newCDPSession(page);
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 195, y: 707 }] });
        for (let i = 0; i < 9; i++) {
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 195, y: 674 - i * 44 }] });
          await page.waitForTimeout(30);
        }
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        await page.waitForTimeout(450);
        record.touchY = await page.evaluate(() => scrollY);
        assert.ok(record.touchY > 200);
      } else {
        const summary = page.locator('.work-menu summary');
        await summary.focus();
        await page.keyboard.press('Enter');
        await shot('menu');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Escape');
        assert.equal(await summary.evaluate((el) => el === document.activeElement), true);
        await page.mouse.move(width / 2, height / 2);
        await page.mouse.wheel(0, 420);
        await page.waitForTimeout(1100);
        record.wheelY = await page.evaluate(() => scrollY);
        assert.ok(Math.abs(record.wheelY - 420) < 3);
      }

      await scrollTo(page, 1, .9);
      await page.getByRole('link', { name: /Abrir ficha académica/ }).click();
      await page.waitForURL('**/trabajos/identidad-dg/');
      await shot('ficha');
      await page.goBack();
      await page.waitForURL(base + '/');
      await page.waitForTimeout(450);
      record.backY = await page.evaluate(() => scrollY);
      assert.ok(record.backY > layout[1].y - 4, 'restauración con Atrás');
      await ready(page, '/trabajos/identidad-dg/');
      await ready(page, '/#proceso');
      await page.waitForTimeout(350);
      record.processAnchor = (await page.evaluate(snapshot)).progress;
      assert.ok(record.processAnchor > .29 && record.processAnchor < .48, 'enlace directo al proceso');
      await ready(page, '/trabajos/identidad-dg/');
      await page.getByRole('link', { name: 'Volver al trabajo' }).first().click();
      await page.waitForURL('**/#trabajo');
      await page.waitForTimeout(400);
      record.caseAnchor = await page.locator('#trabajo').evaluate((el) => el.getBoundingClientRect().top);
      assert.ok(record.caseAnchor >= 70 && record.caseAnchor < 180, 'retorno: ' + record.caseAnchor);
    }
    assert.deepEqual(errors, [], name);
    await context.close();
    if (video) {
      const file = path.join(dir, 'recorrido.webm');
      await video.saveAs(file);
      const temp = await video.path();
      if (temp !== file) await rm(temp);
      record.video = await videoCheck(browser, file);
      assert.equal(record.video.width, width);
      assert.equal(record.video.height, height);
      assert.ok(record.video.decoded > 0);
    }
  }

  for (const [label, options] of [
    ['reducido', { reducedMotion: 'reduce', viewport: { width: 390, height: 844 } }],
    ['sin-js', { javaScriptEnabled: false, viewport: { width: 390, height: 844 } }],
    ['zoom-200-geometria', { viewport: { width: 195, height: 422 } }],
  ]) {
    const context = await browser.newContext(options);
    const page = await context.newPage();
    await ready(page);
    assert.equal(await page.locator('.scene--ready').count(), 0);
    assert.equal(await page.locator('#proceso h2').count(), 2);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth));
    await page.screenshot({ path: path.join(output, label + '.jpg'), type: 'jpeg', quality: 86 });
    await page.getByRole('link', { name: /Abrir ficha académica/ }).click();
    await page.waitForURL('**/trabajos/identidad-dg/');
    assert.equal(await page.locator('h1').innerText(), 'Identidad DG');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth));
    result.checks[label] = true;
    await context.close();
  }

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await ready(page);
  await page.waitForSelector('.scene--ready');
  await scrollTo(page, .5);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForFunction(() => !document.querySelector('.scene--ready'));
  assert.ok(await page.locator('#proceso').evaluate((el) => el.getBoundingClientRect().top < innerHeight));
  result.checks.dynamicReduce = true;
  await page.close();

  const files = (await readdir(dist, { recursive: true })).filter((file) => !file.endsWith('/'));
  assert.ok(!files.some((file) => /research|evidence|verification|specification|\.pdf|\.webm|\.zip/i.test(file)));
  for (const name of ['index.html', 'trabajos/identidad-dg/index.html']) {
    const html = await readFile(path.join(dist, name), 'utf8');
    assert.ok(!/drive\.google|canva\.com|symmetry\.club|nutritracks|cursosai|aprendo ia|umbral/i.test(html));
  }
  result.checks.privateFilesExcluded = true;
  await writeFile(path.join(output, 'resultados.json'), JSON.stringify(result, null, 2) + '\n');
  console.log('Verificados 6 viewports, 2 recorridos, continuidad, teclado, tacto, rutas y build.');
} finally {
  await browser.close();
}
