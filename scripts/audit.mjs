import { chromium } from 'playwright';
import { preview } from 'vite';
import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';

const server = await preview({ preview: { host: '127.0.0.1', port: 4181, strictPort: true } });
const chrome = await launch({
  chromePath: process.env.CHROME_PATH || chromium.executablePath(),
  chromeFlags: ['--headless', '--disable-dev-shm-usage', '--enable-unsafe-swiftshader'],
});
try {
  const { lhr } = await lighthouse('http://127.0.0.1:4181', {
    port: chrome.port, onlyCategories: ['performance', 'accessibility', 'seo'],
  });
  for (const { title, score, auditRefs } of Object.values(lhr.categories)) {
    console.log(title, Math.round(score * 100));
    for (const { id, weight } of auditRefs) {
      const audit = lhr.audits[id];
      if (weight && audit.score !== null && audit.score < 1) console.log(id, audit.displayValue ?? audit.title);
    }
  }
  for (const task of (lhr.audits['long-tasks']?.details?.items ?? []).slice(0, 4)) {
    console.log('Long task', task.url, Math.round(task.duration), 'ms');
  }
  for (const id of ['largest-contentful-paint', 'cumulative-layout-shift']) console.log(id, lhr.audits[id].numericValue);
} finally {
  await chrome.kill();
  await server.close();
}
