import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const SITE = 'https://173682.xyz';

const STATIC_ROUTES: Array<{ path: string; changefreq: string; priority: string }> = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/faith/', changefreq: 'monthly', priority: '0.9' },
  { path: '/prayers/', changefreq: 'monthly', priority: '0.9' },
  { path: '/liturgy/', changefreq: 'weekly', priority: '0.9' },
  { path: '/articles/', changefreq: 'weekly', priority: '0.9' },
  { path: '/contact/', changefreq: 'monthly', priority: '0.7' },
];

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async () => {
  const articles = (await getCollection('articles')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const latestArticleDate = articles[0]?.data.pubDate.toISOString().slice(0, 10);

  const urls: string[] = [];

  for (const route of STATIC_ROUTES) {
    urls.push(
      [
        '  <url>',
        `    <loc>${escapeXml(`${SITE}${route.path}`)}</loc>`,
        latestArticleDate && (route.path === '/' || route.path === '/articles/')
          ? `    <lastmod>${latestArticleDate}</lastmod>`
          : null,
        `    <changefreq>${route.changefreq}</changefreq>`,
        `    <priority>${route.priority}</priority>`,
        '  </url>',
      ]
        .filter(Boolean)
        .join('\n')
    );
  }

  for (const article of articles) {
    const loc = `${SITE}/articles/${article.id}/`;
    const lastmod = article.data.pubDate.toISOString().slice(0, 10);
    urls.push(
      [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        '    <changefreq>monthly</changefreq>',
        '    <priority>0.8</priority>',
        '  </url>',
      ].join('\n')
    );
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
