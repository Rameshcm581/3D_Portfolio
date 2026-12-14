import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { preview } from 'vite';
import { publicContent } from '../publicContent.ts';

let server, browser;
const url = 'http://127.0.0.1:4178/';
before(async () => {
  server = await preview({ preview: { host: '127.0.0.1', port: 4178, strictPort: true } });
  browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--enable-unsafe-swiftshader'] });
});
after(async () => {
  await browser?.close();
  await server?.close();
});

for (const width of [1366, 820, 375]) {
  test('navigation, project dialogs and contact at ' + width + 'px', async t => {
    const page = await browser.newPage({ viewport: { width, height: 850 }, hasTouch: width < 1000, reducedMotion: 'reduce' });
    t.after(() => page.close());
    page.setDefaultTimeout(12000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    if (width === 820) await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; });
    await page.goto(url + '#projects');
    if (width < 1000) {
      assert.equal(await page.locator('canvas').count(), 0);
      await page.touchscreen.tap(8, 120);
    }
    await page.waitForSelector(width === 820 ? '[data-scene="fallback"]' : 'canvas');
    await page.waitForFunction(() => location.hash === '#projects' && document.querySelector('#projects').getBoundingClientRect().top < 100);
    const cards = page.locator('.project-dock-card');
    assert.equal(await cards.count(), 4);
    for (const [i, project] of publicContent.portfolio.projects.entries()) {
      if (i === 0) await cards.nth(i).press('Enter');
      else await cards.nth(i).click();
      assert.equal(await page.locator('dialog h2').innerText(), project.title);
      await page.locator('dialog .arch-svg').waitFor();
      await page.keyboard.press('Escape');
      await page.locator('dialog').waitFor({ state: 'detached' });
    }
    if (width < 1000) {
      await page.locator('.nav-mobile-toggle').click();
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('.nav-mobile-menu').count(), 0);
      await page.locator('.nav-mobile-toggle').click();
      await page.locator('.nav-mobile-item').last().click();
    } else {
      await page.locator('.nav-cta-btn').click();
    }
    await page.waitForURL(url + '#contact');
    const message = page.locator('#contact-message');
    await message.fill('   ');
    assert.equal(await message.evaluate(el => el.checkValidity()), false);
    await message.fill('Hello Ramesh');
    assert.equal(await message.evaluate(el => el.checkValidity()), true);
    const copy = page.getByTitle('Copy Email Address');
    await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {
      configurable: true, value: { writeText: async () => { throw Error('Denied'); } },
    }));
    await copy.click();
    await page.getByText(/Copy unavailable/).waitFor();
    await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async text => { window.copiedEmail = text; } },
    }));
    await copy.click();
    await page.getByText('Copied', { exact: true }).waitFor();
    assert.equal(await page.evaluate(() => window.copiedEmail), publicContent.portfolio.person.email);
    await page.keyboard.press('3');
    await page.waitForURL(url + '#skills');
    await page.getByRole('button', {name:'Databases', exact:true}).click();
    assert.equal(await page.locator('#skills-domain-title').innerText(), 'Databases');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    for (const [key, section] of [['2', 'about'], ['5', 'experience'], ['6', 'education'], ['1', 'core']]) {
      await page.keyboard.press(key);
      await page.waitForURL(url + '#' + section);
      await page.waitForFunction(id => document.getElementById(id).getBoundingClientRect().top < 100, section);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await page.getByRole('button', {name: 'Disable Reduced Motion'}).click();
    await page.getByRole('button', {name: 'Enable Reduced Motion'}).click();
    assert.deepEqual(errors, []);
  });
}

test('a failed lazy scene request leaves the portfolio usable', async t => {
  const page = await browser.newPage();
  t.after(() => page.close());
  await page.route('**/UniverseCanvas-*.js', r => r.abort());
  await page.goto(url);
  await page.waitForSelector('[data-scene="failed"] .webgl-fallback-ambient', {timeout:10000});
  await page.getByRole('button', {name:'View projects'}).first().click();
  await page.waitForURL(url + '#projects');
});
