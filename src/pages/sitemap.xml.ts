import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const SITE = 'https://173682.xyz';

const LANG_PREFIX: Record<'zh-cn' | 'zh-tw' | 'en', string> = {
  'zh-cn': '',
  'zh-tw': '/zh-tw',
  en: '/en',
};

const STATIC_PATHS: Array<{ suffix: string; changefreq: string; priority: string }> = [
  { suffix: '/', changefreq: 'weekly', priority: '1.0' },
  { suffix: '/faith/', changefreq: 'monthly', priority: '0.9' },
  { suffix: '/prayers/', changefreq: 'monthly', priority: '0.9' },
  { suffix: '/liturgy/', changefreq: 'weekly', priority: '0.9' },
  { suffix: '/articles/', changefreq: 'weekly', priority: '0.9' },
  { suffix: '/contact/', changefreq: 'monthly', priority: '0.7' },
  { suffix: '/privacy/', changefreq: 'monthly', priority: '0.6' },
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

  const latestByLang: Partial<Record<'zh-cn' | 'zh-tw' | 'en', string>> = {};
  for (const article of articles) {
    const lang = article.data.lang ?? 'zh-cn';
    if (!latestByLang[lang]) {
      latestByLang[lang] = article.data.pubDate.toISOString().slice(0, 10);
    }
  }

  const urls: string[] = [];

  for (const lang of ['zh-cn', 'zh-tw', 'en'] as const) {
    const prefix = LANG_PREFIX[lang];
    const latestDate = latestByLang[lang];
    for (const route of STATIC_PATHS) {
      const fullPath = `${prefix}${route.suffix}`;
      urls.push(
        [
          '  <url>',
          `    <loc>${escapeXml(`${SITE}${fullPath}`)}</loc>`,
          latestDate && (route.suffix === '/' || route.suffix === '/articles/')
            ? `    <lastmod>${latestDate}</lastmod>`
            : null,
          `    <changefreq>${route.changefreq}</changefreq>`,
          `    <priority>${route.priority}</priority>`,
          '  </url>',
        ]
          .filter(Boolean)
          .join('\n')
      );
    }
  }

  urls.push(
    [
      '  <url>',
      `    <loc>${escapeXml(`${SITE}/1/`)}</loc>`,
      '    <changefreq>monthly</changefreq>',
      '    <priority>0.6</priority>',
      '  </url>',
    ].join('\n')
  );

  for (const article of articles) {
    const lang = article.data.lang ?? 'zh-cn';
    const prefix = LANG_PREFIX[lang];
    const loc = `${SITE}${prefix}/articles/${article.id}/`;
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
