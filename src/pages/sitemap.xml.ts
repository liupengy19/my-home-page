import articles from '../data/articles.json'
import { canonicalUrl, escapeXml } from '../site'

export function GET() {
  const paths = ['/', '/contact', ...articles.map(({ slug }) => '/' + slug)]
  const urls = paths.map(path => `<url><loc>${escapeXml(canonicalUrl(path))}</loc></url>`)
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`)
}
