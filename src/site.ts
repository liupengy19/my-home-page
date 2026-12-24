const origin = 'https://www.pengyuliu.me'

export function canonicalUrl(path: string) {
  const clean = path.replace(/\/+$/, '')
  return origin + (clean === '/pengyu-lius-homepage' ? '/' : clean || '/')
}

export function escapeXml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}
