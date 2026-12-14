import { chromium } from 'playwright';
import { preview } from 'vite';

const server = await preview({ preview: { host: '127.0.0.1', port: 4179, strictPort: true } });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ['--enable-unsafe-swiftshader'],
});
try {
  for (const width of [375, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 812 }, hasTouch: width === 375 });
    await page.addInitScript(() => {
      // Count WebGL frame clears, independent of the browser's display refresh rate.
      const proto = WebGL2RenderingContext.prototype;
      const clear = proto.clear;
      window.draws = 0;
      proto.clear = function (...args) {
        window.draws++;
        return clear.apply(this, args);
      };
    });
    await page.goto('http://127.0.0.1:4179/');
    if (width === 375) await page.touchscreen.tap(8, 120);
    await page.waitForFunction(() => window.draws > 0);
    await page.waitForTimeout(1500);
    if (process.env.PREVIEW_DIR) await page.screenshot({path: process.env.PREVIEW_DIR + '/hero-' + width + '.png'});
    const rate = scroll => page.evaluate(async moving => {
      const start = performance.now();
      const initial = window.draws;
      while (performance.now() - start < 3000) {
        if (moving) scrollTo(0, (performance.now() - start) * 1.2);
        await new Promise(resolve => requestAnimationFrame(resolve));
      }
      return Math.round((window.draws - initial) * 1000 / (performance.now() - start));
    }, scroll);
    const idle = await rate(false);
    const scrolling = await rate(true);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForTimeout(2000);
    const reducedIdle = await rate(false);
    console.log({ width, idle, scrolling, reducedIdle });
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}
