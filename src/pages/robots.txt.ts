import { canonicalUrl } from '../site'

export function GET() {
  return new Response(`User-agent: *
Allow: /
Sitemap: ${canonicalUrl('/sitemap.xml')}
`)
}
