import { parseFeed } from './feed.js';

const RSS = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>GEOMAZONE</title>
<item><title>Ancienne</title><link>https://geomazone.com/a</link><description>Résumé &amp; détails</description><pubDate>Mon, 03 Apr 2023 05:00:00 GMT</pubDate></item>
<item><title>Récente</title><link>https://geomazone.com/b</link><description><![CDATA[<p>Avec <b>HTML</b></p>]]></description><pubDate>Mon, 30 Nov 2026 09:00:00 GMT</pubDate></item>
<item><title>Sans lien</title><description>ignorée</description></item>
</channel></rss>`;

describe('parseFeed', () => {
  it('trie par date décroissante, nettoie le HTML et ignore les éléments sans lien', () => {
    const items = parseFeed(RSS, 'GEOMAZONE');
    expect(items.map((i) => i.title)).toEqual(['Récente', 'Ancienne']);
    expect(items[0]).toMatchObject({ url: 'https://geomazone.com/b', summary: 'Avec HTML', source: 'GEOMAZONE' });
    expect(items[0].publishedAt).toBe('2026-11-30T09:00:00.000Z');
    expect(items[1].summary).toBe('Résumé & détails');
  });

  it('accepte un élément unique', () => {
    const one = RSS.replace(/<item><title>Ancienne[\s\S]*?<\/item>|<item><title>Sans lien[\s\S]*?<\/item>/g, '');
    expect(parseFeed(one, 'X')).toHaveLength(1);
  });
});
