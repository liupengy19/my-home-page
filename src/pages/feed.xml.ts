import articles from '../data/articles.json'
import { canonicalUrl, escapeXml } from '../site'

export function GET() {
  const items = articles.map(({ title, slug }) => {
    const url = escapeXml(canonicalUrl('/' + slug))
    return `<item><title>${escapeXml(title)}</title><link>${url}</link><guid>${url}</guid></item>`
  })
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Pengyu Liu · Research notes</title>
<link>${canonicalUrl('/')}</link>
<description>Pengyu Liu 的量子信息研究笔记</description>
<language>zh-CN</language>
<atom:link href="${canonicalUrl('/feed.xml')}" rel="self" type="application/rss+xml" />
${items.join('\n')}
</channel>
</rss>`)
}
