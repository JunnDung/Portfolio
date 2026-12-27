// Run against a local build (or pass an explicit BASE_URL). Requires Playwright Chromium.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');
const base = process.env.BASE_URL || 'http://127.0.0.1:4207';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const errors = [];
async function open(options) {
  const page = await browser.newPage(options);
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  const rail = page.locator('#projects article').first();
  await rail.waitFor();
  await rail.scrollIntoViewIfNeeded();
  return page;
}
function frames(page) {
  return page.locator('#projects article svg[role=img]').evaluateAll(nodes => nodes.map(svg => {
    let opacity = 1;
    for (let el = svg; el; el = el.parentElement) opacity *= Number(getComputedStyle(el).opacity);
    const r = svg.getBoundingClientRect();
    return { opacity, width: r.width, height: r.height, left: r.left, right: r.right };
  }).filter(r => r.left >= -1 && r.right <= innerWidth + 1));
}
async function visible(page, n) {
  await page.waitForTimeout(750);
  const rows = await frames(page);
  assert.equal(rows.length, n, 'number of fully framed previews');
  assert.ok(rows.every(r => r.opacity > 0.9 && r.width > 80 && r.height > 60),
    'every on-screen project needs visible demo artwork: ' + JSON.stringify(rows));
}
async function shows(page, name) {
  const card = page.locator('#projects article').filter({ has: page.getByRole('heading', {name, exact: true}) });
  await card.getByRole('button').first().click();
  const modal = page.getByRole('dialog');
  await modal.waitFor();
  assert.equal(await modal.getByRole('heading').first().textContent(), name);
  const preview = modal.locator('svg[role=img]');
  assert.ok(await preview.isVisible());
  const covered = await preview.evaluate(svg => {
    const r = svg.getBoundingClientRect();
    const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return !!top?.closest('[role=dialog]');
  });
  assert.ok(covered, 'full-size preview must not be clipped behind its section');
  await modal.getByRole('button', {name:'Pause animation'}).click();
  await modal.getByRole('button', {name:'Play animation', exact:true}).click();
  await modal.getByRole('button', {name:'Replay animation from start'}).click();
  await page.keyboard.press('Escape');
  await modal.waitFor({state:'detached'});
}
try {
  const desktop = await open({ viewport: {width:1366, height:768} });
  await visible(desktop, 3);
  const activeSvg = desktop.locator('.project-preview-frame[data-playing=true] svg[role=img]');
  const frame = () => activeSvg.evaluate(svg => svg.innerHTML);
  const firstFrame = await frame();
  await desktop.waitForTimeout(350);
  assert.notEqual(await frame(), firstFrame, 'selected visible demo animates');
  const next = desktop.getByRole('button', {name:'Next featured project'});
  await next.click();
  await visible(desktop, 3);
  await shows(desktop, await desktop.locator('#projects article h3').nth(3).textContent());
  await desktop.getByRole('tab').nth(2).click();
  await visible(desktop, 1);
  await desktop.getByRole('tab').first().click();
  await visible(desktop, 3);
  console.log('PASS desktop previews, next, full demo controls and filters');
  const phone = await open({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  await visible(phone,1);
  const svg = phone.locator('#projects article svg[role=img]').first();
  await svg.scrollIntoViewIfNeeded();
  const r = await svg.boundingBox();
  const y = Math.round(r.y+r.height/2);
  const touch = await phone.context().newCDPSession(phone);
  const swipe = async(type,x) => touch.send('Input.dispatchTouchEvent',{type,touchPoints:x==null?[]:[{x,y}]});
  await swipe('touchStart',290);
  for(const x of [255,219,180,144,105,70]) { await swipe('touchMove',x); await phone.waitForTimeout(24); }
  await swipe('touchEnd');
  await visible(phone,1);
  const second = phone.locator('#projects article').nth(1);
  assert.ok((await second.boundingBox()).x < 60, 'swipe reveals next project');
  await shows(phone,await second.locator('h3').textContent());
  console.log('PASS phone touch swipe, corresponding full demo, pause/play/replay/close');
  const reduced = await open({viewport:{width:768,height:900},reducedMotion:'reduce'});
  await visible(reduced,2);
  await reduced.getByRole('button',{name:'Next featured project'}).click();
  await visible(reduced,2);
  assert.equal(await reduced.locator('.project-preview-frame[data-playing=true]').count(), 0);
  const tall = await open({ viewport:{ width:1440, height:1000 } });
  await tall.locator('#projects').scrollIntoViewIfNeeded();
  // Start at the beginning of the sticky section, then use a physical wheel and keys.
  await tall.getByRole('button', {name:'View slide 1 of 4'}).click();
  await tall.waitForTimeout(1100);
  const initialY = await tall.evaluate(() => scrollY);
  await tall.mouse.move(850,650);
  await tall.mouse.wheel(0,480);
  await tall.waitForFunction(y => scrollY > y + 290, initialY);
  await tall.waitForFunction(() => document.querySelector('button[aria-current=step]')?.getAttribute('aria-label') !== 'View slide 1 of 4');
  await tall.keyboard.press('ArrowRight');
  await tall.waitForTimeout(1200);
  assert.ok((await frames(tall)).every(r => r.opacity > 0.9), 'sticky wheel and keyboard keep covers visible');
  console.log('PASS tall desktop vertical scroll and keyboard carousel');
  assert.deepEqual(errors, [], 'uncaught browser errors');
  console.log('PASS tablet with reduced motion and console error check');
} finally { await browser.close(); }
