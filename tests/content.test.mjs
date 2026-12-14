import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { publicContent, publish } from '../publicContent.ts';

const { portfolio, architectures } = publicContent;
const projects = portfolio.projects;
test('only approved projects and corresponding architecture data reach the UI', () => {
  assert.equal(projects.length, 4);
  assert.equal('phone' in portfolio.person, false);
  const hidden = { ...projects[0], id: 'hidden', showOnPortfolio: false };
  const result = publish({ ...portfolio, person: { ...portfolio.person, phone: "PRIVATE" }, projects: [...projects, hidden] }, { ...architectures, hidden: {} });
  assert.deepEqual(result, publicContent);
  assert.throws(() => publish({ ...portfolio, projects: [projects[0], projects[0]] }, architectures));
  for (const { id } of projects) {
    const diagram = architectures[id];
    for (const [from, to] of diagram.links) assert.ok(diagram.nodes[from] && diagram.nodes[to]);
  }
});

test('production files exclude private records and include a share card', () => {
  const deny = ['healthcare-management', 'customer-support-ai', 'hospitality-management',
    'ride-hailing', 'entrepreneurship-ecosystem', 'Professional Engineering Systems',
    'Healthcare Management Platform', 'Multi-Tenant Customer Support AI Platform',
    'Hospitality Management System', 'Ride-Hailing & Mobility Platform', 'Entrepreneurship Ecosystem Management System'];
  for (const file of readdirSync('dist', { recursive: true })) {
    if (!/\.(js|html|css|json|xml|txt|map)$/.test(file)) continue;
    const text = readFileSync('dist/' + file, 'utf8');
    for (const term of deny) assert.ok(!text.includes(term), 'Private project in ' + file);
    assert.ok(!/\bphone\s*["']?\s*:|["'](?:\+91)?[6-9]\d{9}["']/.test(text), 'Phone in ' + file);
  }
  assert.ok(existsSync('dist/social-preview.png'));
  const html = readFileSync('dist/index.html', 'utf8');
  assert.match(html, /application\/ld\+json/);
  if (process.env.SITE_URL) {
    const home = new URL(process.env.SITE_URL).href;
    assert.ok(html.includes('rel="canonical" href="' + home + '"'));
    assert.ok(html.includes(home + 'social-preview.png'));
    assert.ok(readFileSync('dist/sitemap.xml', 'utf8').includes('<loc>' + home + '</loc>'));
    assert.ok(readFileSync('dist/robots.txt', 'utf8').includes(home + 'sitemap.xml'));
  }
});
