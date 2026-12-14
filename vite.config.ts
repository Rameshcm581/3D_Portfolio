import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { publicContent } from './publicContent.ts';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ['SITE_URL', 'VERCEL_PROJECT_PRODUCTION_URL']);
  const { person, site } = publicContent.portfolio;
  const domain = env.VERCEL_PROJECT_PRODUCTION_URL;
  const raw = env.SITE_URL || site.canonicalUrl || (domain && 'https://' + domain);
  const url = raw ? new URL(raw) : null;
  if (url && (url.protocol !== 'https:' || url.href !== url.origin + '/')) {
    throw new Error('SITE_URL must be an HTTPS origin without a path');
  }
  const home = url?.href;
  const image = url ? new URL(site.socialPreviewImage, url).href : site.socialPreviewImage;
  const personSchema = {
    '@context': 'https://schema.org', '@type': 'Person',
    name: person.name, jobTitle: person.role, url: home,
    sameAs: person.socialLinks.map(link => link.url),
  };
  return {
    define: { __PUBLIC_CONTENT__: JSON.stringify(publicContent) },
    plugins: [react(), {
      name: 'portfolio-metadata',
      transformIndexHtml() {
        return [
          { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(personSchema).replaceAll('<', '\\u003c') },
          { tag: 'meta', attrs: { property: 'og:image', content: image } },
          { tag: 'meta', attrs: { name: 'twitter:image', content: image } },
          ...(home ? [
            { tag: 'link', attrs: { rel: 'canonical', href: home } },
            { tag: 'meta', attrs: { property: 'og:url', content: home } },
          ] : []),
        ];
      },
      generateBundle() {
        const sitemap = home ? 'Sitemap: ' + home + 'sitemap.xml\n' : '';
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: 'User-agent: *\nAllow: /\n' + sitemap });
        if (home) this.emitFile({
          type: 'asset', fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${home}</loc></url></urlset>`,
        });
      },
    }],
  };
});
