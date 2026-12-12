// Run from the site root after `npm run build`. No HTTP server or packages required.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join, sep } from 'node:path'
import { gzipSync, inflateSync } from 'node:zlib'

const out = 'out'
const screens = JSON.parse(readFileSync('content/screens.json', 'utf8'))
const resumes = ['ai-engineer', 'full-stack-developer', 'software-engineer']
const problems = new Set()
const warnings = new Set()
const check = (ok, message) => { if (!ok) problems.add(message) }
const files = new Map()
const pages = new Map()
const origins = new Set(['https://example.invalid'])
const bytes = path => readFileSync(join(out, path))
const kib = n => (n / 1024).toFixed(1)
const clean = s => s.replaceAll('|', '\\|').replace(/[\r\n]+/g, ' ')

if (!existsSync(join(out, 'index.html'))) {
  throw new Error('Missing out/index.html. Run npm run build before npm test.')
}

for (const name of readdirSync(out, { recursive: true })) {
  const info = statSync(join(out, name))
  if (info.isFile()) files.set('/' + name.split(sep).join('/'), info.size)
}

// Only inspect real tags. App Router embeds a second, serialized copy of markup in scripts.
function decode(text) {
  return text.replace(/&(?:amp|quot|apos|lt|gt|#\d+|#x[\da-f]+);/gi, ref => {
    const entity = ref.slice(1, -1).toLowerCase()
    if (entity[0] !== '#') return { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>' }[entity]
    const n = entity[1] === 'x' ? parseInt(entity.slice(2), 16) : Number(entity.slice(1))
    return n <= 0x10ffff ? String.fromCodePoint(n) : ref
  })
}

function parsePage(path) {
  const data = bytes(path)
  const html = data.toString().replace(/<!--[\s\S]*?-->/g, '')
    .replace(/(<(script|style)\b[^>]*>)[\s\S]*?<\/\2>/gi, '$1')
  const route = path.replace(/index\.html$/, '')
  const ids = new Set(), refs = []
  let title = false, description = false, viewport = false, language = false, images = 0
  for (const [, node, raw] of html.matchAll(/<([a-z][\w:-]*)\b((?:[^>"']|"[^"]*"|'[^']*')*)>/gi)) {
    const tag = node.toLowerCase()
    const attrs = Object.create(null)
    for (const [, key, q, s, bare] of raw.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
      attrs[key.toLowerCase()] = decode(q ?? s ?? bare ?? '')
    }
    if (attrs.id) ids.add(attrs.id)
    if (tag === 'a' && attrs.name) ids.add(attrs.name)
    if (tag === 'title') title = /<title\b[^>]*>\s*[^<\s]/i.test(html)
    if (tag === 'meta' && attrs.name === 'description') description = !!attrs.content?.trim()
    if (tag === 'meta' && attrs.name === 'viewport') viewport = !!attrs.content?.includes('device-width')
    if (tag === 'html') language = !!attrs.lang?.trim()
    if (tag === 'link' && attrs.rel === 'canonical' && URL.canParse(attrs.href)) {
      origins.add(new URL(attrs.href).origin)
    }
    if (tag === 'img') {
      images++
      check('alt' in attrs, route + ' missing image alt attribute for ' + attrs.src)
      check(attrs.src || attrs.srcset, route + ' image has no source')
    }
    for (const key of ['href', 'src', 'poster']) {
      if (key in attrs) refs.push({ link: attrs[key], tag })
    }
  }
  for (const [label, ok] of Object.entries({ title, description, viewport, language })) {
    check(ok, route + ' missing ' + label)
  }
  pages.set(path, { route, ids, refs, images, raw: data.length, gzip: gzipSync(data).length })
}

for (const path of files.keys()) {
  if (path.endsWith('.html') && !/^\/(?:_next|_not-found|_global-error|404|500)(?:\/|\.html$)/.test(path)) parsePage(path)
}

// Resolve directory routes, root-relative links, in-page fragments and canonical URLs.
let local = 0, anchors = 0, external = 0
const downloads = new Set(), pending = new Set()
for (const [from, { route, refs }] of pages) {
  for (const { link, tag } of refs) {
    const base = 'https://example.invalid' + route
    if (!link.trim() || !URL.canParse(link, base) || /^javascript:/i.test(link.trim())) {
      problems.add(route + ' contains an empty or invalid ' + tag + ' destination')
      continue
    }
    const url = new URL(link, base)
    if (!origins.has(url.origin)) {
      if (tag === 'a' && /^https?:$/.test(url.protocol)) external++
      continue
    }
    let path, hash
    try {
      path = decodeURIComponent(url.pathname)
      hash = decodeURIComponent(url.hash.slice(1)).split(':~:text=')[0]
    } catch {
      problems.add(route + ' has invalid URL encoding')
      continue
    }
    local++
    const dest = [path, path.replace(/\/?$/, '/index.html'), path + '.html'].find(p => files.has(p))
    if (!dest || !files.get(dest)) {
      problems.add(route + ' missing target ' + path)
      continue
    }
    if (tag === 'a' && dest.endsWith('.pdf')) downloads.add(dest)
    if (!hash || !pages.has(dest) || hash.toLowerCase() === 'top') continue
    if (pages.get(dest).ids.has(hash)) anchors++
    else if (from === dest) problems.add(route + ' missing fragment #' + hash)
    else pending.add(pages.get(dest).route + '#' + hash)
  }
}

// Validate manifest coverage and file signatures independently of client-side galleries.
let screenshots = 0
const slugs = Object.keys(screens)
check(slugs.length, 'No projects listed in content/screens.json')
for (const slug of slugs) {
  const labels = screens[slug]
  check(pages.has('/projects/' + slug + '/index.html'), 'Missing case study for ' + slug)
  if (!Array.isArray(labels) || !labels.length) {
    problems.add('Empty or invalid screenshot list for ' + slug)
    continue
  }
  labels.forEach((label, i) => check(typeof label === 'string' && label.trim(), slug + ' missing screenshot label ' + (i + 1)))
  for (const name of ['cover', ...labels.map((_, i) => i + 1)]) {
    const path = '/images/' + slug + '/' + name + '.webp'
    const data = files.has(path) && bytes(path)
    const valid = data && data.length >= 20 && data.toString('ascii', 0, 4) === 'RIFF' &&
      data.toString('ascii', 8, 12) === 'WEBP' && data.readUInt32LE(4) + 8 <= data.length
    check(valid, 'Missing or malformed image ' + path)
    if (valid) screenshots++
  }
}

// Keep the private number out of source, test logs and reports. Scan exported text and PDF streams.
const phoneHash = 'c08d8f47f6d5c3662683dceca16942fe538f3d0675cd6cbf571c3cdf543baadc'
function checkPrivacy(path, text) {
  const normalized = text.replace(/%20|[\s().\u00a0-]+/g, '')
  for (const group of normalized.match(/\d{10,}/g) ?? []) {
    for (let i = 0; i <= group.length - 10; i++) {
      const digest = createHash('sha256').update(group.slice(i, i + 10)).digest('hex')
      if (digest === phoneHash) {
        problems.add('Private phone number found in ' + path)
        return
      }
    }
  }
}
for (const path of files.keys()) {
  if (/\.(html|js|txt|json|xml|svg|css|webmanifest)$/i.test(path)) checkPrivacy(path, bytes(path).toString())
}
for (const role of resumes) {
  const path = '/resumes/' + role + '.pdf'
  const pdf = files.has(path) ? bytes(path).toString('latin1') : ''
  check(pdf.startsWith('%PDF-') && pdf.trimEnd().endsWith('%%EOF'), 'Missing or invalid PDF ' + path)
  check(downloads.has(path), 'No exported download link for ' + path)
  checkPrivacy(path, pdf)
  for (const [, stream] of pdf.matchAll(/\bstream\r?\n([\s\S]*?)\r?\n?endstream/g)) {
    let unpacked
    try { unpacked = inflateSync(Buffer.from(stream, 'latin1')).toString('latin1') }
    catch { continue } // Uncompressed text was already checked above.
    checkPrivacy(path, unpacked)
    const hex = [...unpacked.matchAll(/<([a-f0-9]{2,})>/gi)].map(m => Buffer.from(m[1], 'hex').toString('latin1')).join('')
    checkPrivacy(path, hex.replaceAll('\x00', ''))
  }
}

if (pending.size) warnings.add('Confirm these cross-page targets after hydration: ' + [...pending].join(', '))
const total = regex => [...files].reduce((sum, [path, n]) => sum + (regex.test(path) ? n : 0), 0)
const pageStats = [...pages.values()].sort((a, b) => a.route.localeCompare(b.route))
const report = [
  '# Static export checks', '',
  problems.size ? '**Failed**' : '**Passed**',
  '',
  'Run `npm run build` followed by `npm test` to regenerate this report.',
  '',
  ...[...problems].map(s => '- Failed check — ' + clean(s)),
  ...[...warnings].map(s => '- Manual review — ' + clean(s)),
  '',
  '- Checked ' + pages.size + ' pages for titles, descriptions, viewport settings and page language.',
  '- Inspected ' + local + ' internal references and matched ' + anchors + ' fragment links to static IDs.',
  '- Checked alt attributes on ' + pageStats.reduce((n, p) => n + p.images, 0) + ' image elements. Decorative images may have empty alt text.',
  '- Checked ' + slugs.length + ' project routes, ' + screenshots + ' WebP files including covers, and ' + resumes.length + ' résumé PDFs with download links.',
  '- Scanned exported text and readable PDF streams for the private phone number. Image pixels and custom PDF glyph encodings need separate review.',
  '- External URLs (' + external + ' link occurrences) and browser interactions are outside this offline test.',
  '', '## Initial HTML sizes', '',
  'The gzip column estimates compression locally. Each row excludes scripts, styles, fonts, images and subsequent requests.',
  '', '| Route | HTML (KiB) | Gzip (KiB) |', '| --- | ---: | ---: |',
  ...pageStats.map(p => '| ' + clean(p.route) + ' | ' + kib(p.raw) + ' | ' + kib(p.gzip) + ' |'),
  '', '## Asset sizes across the full export', '',
  'These are file sizes before HTTP compression. Only a subset transfers on a given visit. This test measures neither browser timings nor Lighthouse scores.',
  '', '| Asset type | Size (KiB) |', '| --- | ---: |',
  ...Object.entries({
    JavaScript: /\.js$/, CSS: /\.css$/, Fonts: /\.(woff2?|ttf|otf)$/,
    Images: /\.(webp|jpe?g|avif|gif|png|svg|ico)$/i, PDFs: /\.pdf$/i,
  }).map(([type, pattern]) => '| ' + type + ' | ' + kib(total(pattern)) + ' |'),
  '',
].join('\n')
writeFileSync('QA.md', report)
console.log(report.split('## Initial HTML sizes')[0].trim())
if (problems.size) process.exitCode = 1
