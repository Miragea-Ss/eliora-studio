import original from '../data/legacy-sitemap.xml?raw'
import { languages, paths, url } from '../data/studio'
export function GET({ site }: { site: URL }) {
  const links = languages.flatMap((l) => paths.map((p) => url(l, p))).filter((p) => p !== '/')
  links.push('/dream-portrait/')
  const extra = links.map((p) => '<url><loc>' + new URL(p, site).href + '</loc></url>').join('\n')
  return new Response(original.replace('</urlset>', extra + '\n</urlset>'), {
    headers: { 'Content-Type': 'application/xml' },
  })
}
