import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../data/site';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async ({ site: base }) => {
  const artikel = (await getCollection('blog')).sort(
    (a, b) => b.data.tanggal.valueOf() - a.data.tanggal.valueOf()
  );
  const items = artikel
    .map(
      (a) => `    <item>
      <title>${esc(a.data.judul)}</title>
      <link>${new URL(`blog/${a.id}/`, base).href}</link>
      <guid>${new URL(`blog/${a.id}/`, base).href}</guid>
      <description>${esc(a.data.ringkasan)}</description>
      <pubDate>${a.data.tanggal.toUTCString()}</pubDate>
    </item>`
    )
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Blog ${esc(site.nama)}</title>
    <link>${new URL('blog/', base).href}</link>
    <description>Panduan aqiqah untuk orang tua</description>
    <language>id-ID</language>
${items}
  </channel>
</rss>
`,
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } }
  );
};
