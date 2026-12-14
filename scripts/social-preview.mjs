import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { portfolio } from '../portfolio.ts';

const font = readFileSync('node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2').toString('base64');
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const points = [[904,305],[764,136],[866,72],[1050,155],[1156,260],[1096,422],[950,534],[770,458],[690,294],[1010,345]];
  const edges = [[0,1],[0,3],[0,7],[0,8],[0,9],[1,2],[1,8],[2,3],[3,4],[3,9],[4,5],[4,9],[5,6],[5,9],[6,7],[6,9],[7,8]];
  await page.setContent(`<style>
    @font-face{font-family:Jakarta;src:url(data:font/woff2;base64,${font});font-weight:200 800}
    body {background:radial-gradient(circle at 78% 48%,#122a3c,#090c12 44%);color:#fafafa;font:600 32px Jakarta;margin:0;padding:160px 80px}
    div {color:#dfc070;font:24px monospace;letter-spacing:4px}
    h1 {font-size:106px;letter-spacing:-5px;margin:26px 0}
    p {color:#7dd3fc;margin:0;font-size:29px}
    svg {position:absolute;inset:0}
  </style><div>${portfolio.person.role.toUpperCase()}</div><h1>${portfolio.person.name}</h1>
  <p>Backend · Automation · Applied AI</p>
  <svg width="1200" height="630">
    ${edges.map(([a,b])=>`<path d="M${points[a]} L${points[b]}" stroke="#45708c" stroke-width="2"/>`).join('')}
    ${points.map(([x,y],i)=>`<g transform="translate(${x} ${y})" fill="${i%2 ? '#62cdf8' : '#dfc070'}">
      <circle r="${i ? 28 : 64}" opacity=".1"/><circle r="${i ? 16 : 42}" fill="none" stroke="currentColor" opacity=".4"/><circle r="${i ? 8 : 23}"/></g>`).join('')}
  </svg>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: 'public/social-preview.png' });
} finally {
  await browser.close();
}
