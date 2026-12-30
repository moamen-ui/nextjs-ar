// node build.mjs [--strict]   → out/ (--strict: fail when a page is still in English)
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { evaluate } from '@mdx-js/mdx'
import { createElement as h } from 'react'
import * as runtime from 'react/jsx-runtime'
import { renderToStaticMarkup } from 'react-dom/server'
import GithubSlugger from 'github-slugger'
import * as pagefind from 'pagefind'
import { frontMatter, gfm, headings, toText, walk } from './mdx.mjs'
import { colourCss, remarkCode } from './code.mjs'
import { components } from './components.mjs'
import { BASE, SITE, badge, card, inline, isArabic, layout, notice } from './layout.mjs'
import { check } from './check.mjs'

const at = (p) => fileURLToPath(new URL(p, import.meta.url))
const upstream = JSON.parse(readFileSync(at('upstream.json'), 'utf8'))
const NEXT = 'https://nextjs.org'
const problems = []

// ---------- pages ----------
const urlOf = (key) => '/docs/' + key.split('/').map((s) => s.replace(/^\d+-/, '')).filter((s) => s !== 'index').map((s) => s + '/').join('')

/** Pages of this translation that nextjs.org does not have: they have no original to link to. */
const OWN = { '05-terms': { own: true, ids: ['nextjs-terms', 'general-terms', 'programming-words'] } }

const pages = new Map() // address → page
for (const [key, info] of Object.entries({ ...upstream.pages, ...OWN })) {
  const url = urlOf(key)
  if (pages.has(url)) problems.push(`two pages at ${url}`)
  pages.set(url, { key, url, href: BASE + url, ...info })
}
const find = (path) => pages.get(`/docs/${path}/`.replace(/\/+/g, '/'))

function read(page) {
  const file = [at(`../content/${page.key}.mdx`), at(`../upstream/docs/${page.key}.mdx`)].find(existsSync)
  if (!file) throw new Error(`${page.key}: no translation, and no ../upstream/docs for the English text`)
  page.english = file.includes('/upstream/docs/')
  try {
    const { data, body } = frontMatter(readFileSync(file, 'utf8'))
    Object.assign(page, data, { body })
  } catch (e) {
    problems.push(`${page.key}: front matter: ${e.message.split('\n')[0]} (a value with ": " needs quotes)`)
    Object.assign(page, { title: page.key, description: '', body: '' })
  }
}
const all = [...pages.values()]
all.filter((p) => !p.source).forEach(read)
for (const page of all.filter((p) => p.source)) {
  const from = find(page.source)
  const { title, nav_title, description, body, ids, english } = from
  Object.assign(page, { from, title, nav_title, description, body, ids, english })
  // `source` pages list their own links; the words above them come from the translated page.
  if (page.related) page.related = { links: page.related.links, title: from.related?.title, description: from.related?.description }
}
const label = (p) => p.nav_title ?? p.title

// ---------- MDX ----------
/** Heading ids from the English page, and only the parts meant for this router. */
function remarkPage(page) {
  const drop = page.key.startsWith('02-pages') ? 'AppOnly' : 'PagesOnly'
  return (tree) => {
    const all = headings(tree)
    if (page.body && all.length !== page.ids.length) problems.push(`${page.key}: ${all.length} headings, ${page.ids.length} in English`)
    all.forEach((n, i) => { n.slug = page.ids[i] ?? `section-${i}` })
    ;(function filter(node) {
      if (!node.children) return
      node.children = node.children.flatMap((c) => {
        if (c.name === drop || c.name === 'AgentsOnly') return []
        filter(c)
        return c.name === 'AppOnly' || c.name === 'PagesOnly' ? c.children : [c]
      })
    })(tree)
    const slugger = new GithubSlugger()
    page.anchors = new Set()
    for (const n of headings(tree)) {
      const id = slugger.slug(n.slug)
      n.data = { hProperties: { id } }
      page.anchors.add(id)
    }
    walk(tree, (n) => {
      const id = n.attributes?.find((a) => a.name === 'id')
      if (id) page.anchors.add(id.value)
    })
    page.blocks = tree.children.filter((n) => !n.type.startsWith('mdxFlowExpression')).length
  }
}

/** English-only pieces inside Arabic text keep their own direction: `next.config.js (optional)`. */
function rehypeDirection() {
  const INLINE = ['a', 'strong', 'em']
  const BLOCK = ['h2', 'h3', 'h4', 'h5', 'h6', 'td', 'th', 'p', 'li', 'summary']
  const own = (n) => (n.tagName === 'code' ? '' : n.children ? n.children.map(own).join('') : toText(n))
  return (tree) => walk(tree, (n) => {
    if (!INLINE.includes(n.tagName) && !BLOCK.includes(n.tagName)) return
    const text = own(n)
    if (isArabic(text) || !(INLINE.includes(n.tagName) ? /[A-Za-z0-9]/ : /[A-Za-z]/).test(text)) return
    if (INLINE.includes(n.tagName)) n.properties.dir = 'ltr'
    else if (!n.children.some((c) => ['p', 'ul', 'ol', 'pre'].includes(c.tagName) || c.type === 'mdxJsxFlowElement'))
      n.children = [{ type: 'element', tagName: 'bdi', properties: { dir: 'ltr' }, children: n.children }]
  })
}

for (const page of all) {
  try {
    const mod = await evaluate(page.body, {
      ...runtime,
      remarkPlugins: [gfm, () => remarkPage(page), remarkCode],
      rehypePlugins: page.english ? [] : [rehypeDirection],
    })
    page.Content = mod.default
  } catch (e) {
    problems.push(`${page.key}: ${e.message}`)
    page.Content = () => null
    page.anchors ??= new Set()
  }
}

// ---------- links ----------
const lostAnchors = new Set()
const outside = new Set()
function resolve(href, page) {
  let to = href.startsWith(NEXT + '/docs') ? href.slice(NEXT.length) : href
  if (!/^[/#]/.test(to)) return href
  const [path, hash] = to.split('#')
  const target = path === '' ? page : pages.get(path.replace(/\/*$/, '/'))
  if (!target) {
    if (path.startsWith('/docs')) outside.add(path)
    return NEXT + to
  }
  if (!hash) return target.href
  if (hash === 'top') return target.href + '#main'
  // Some links in the English docs still have the "3-" that nextjs.org leaves out of its ids.
  const id = [hash, hash.replace(/^\d+-/, '')].find((x) => target.anchors.has(x))
  if (id) return (path === '' ? '' : target.href) + '#' + id
  lostAnchors.add(`${page.key} → ${href}`)
  return target.href
}

// ---------- navigation ----------
const root = { children: [] }
{
  const dirs = new Map([['', root]])
  const dir = (path) => {
    if (!dirs.has(path)) {
      const node = { name: path, children: [] }
      dirs.set(path, node)
      dir(path.includes('/') ? dirname(path) : '').children.push(node)
    }
    return dirs.get(path)
  }
  for (const page of all) {
    const parts = page.key.split('/')
    const file = parts.pop()
    if (file === 'index') dir(parts.join('/')).page = page
    else dir(parts.join('/')).children.push({ name: page.key, page, children: [] })
  }
  const order = new Intl.Collator('en', { numeric: true })
  for (const d of dirs.values()) d.children.sort((a, b) => order.compare(a.name, b.name))
}
const [app, pagesRouter, ...shared] = root.children
const flatten = (n) => [n.page, ...n.children.flatMap(flatten)]
const nodeOf = new Map()
;(function index(n) { nodeOf.set(n.page, n); n.children.forEach(index) })(root)

const item = (p, page, text = inline(label(p))) =>
  `<li><a href="${p.href}"${p === page ? ' aria-current="page"' : ''}>${text}${badge(p.version)}</a></li>`
const inside = (n, page) => n.page === page || page.key.startsWith(n.name + '/')
const branch = (n, page) => n.children.length === 0 ? item(n.page, page)
  : `<li><details${inside(n, page) ? ' open' : ''}><summary>${inline(label(n.page))}</summary><ul>${item(n.page, page, 'نظرة عامة')}${n.children.map((c) => branch(c, page)).join('')}</ul></details></li>`

function sidebar(page) {
  const old = page.key.startsWith('02-pages')
  const twin = (from, to) => pages.get(page.url.replace(`/docs/${from}/`, `/docs/${to}/`)) ?? find(to)
  const tab = (name, p, on) => `<a href="${p.href}"${on ? ' aria-current="true"' : ''}>${name}</a>`
  const top = old ? pagesRouter : app
  return `<nav class="routers" aria-label="الـ router" dir="ltr">${tab('App Router', old ? twin('pages', 'app') : app.page, !old)}${tab('Pages Router', old ? pagesRouter.page : twin('app', 'pages'), old)}</nav><nav aria-label="الصفحات">` +
    [...shared.filter((n) => n.page.own), ...top.children, ...shared.filter((n) => !n.page.own)].map((n) => n.children.length
      ? `<h2><a href="${n.page.href}"${n.page === page ? ' aria-current="page"' : ''}>${inline(label(n.page))}</a></h2><ul>${n.children.map((c) => branch(c, page)).join('')}</ul>`
      : `<ul class="alone">${item(n.page, page)}</ul>`).join('') + '</nav>'
}

const orders = [app, pagesRouter].map((top) => [top, ...shared].flatMap(flatten))

function crumbs(page) {
  const out = []
  let path = page.key.replace(/\/index$/, '')
  while (path.includes('/')) {
    path = dirname(path)
    const n = [...nodeOf.values()].find((x) => x.name === path)
    out.unshift(`<li><a href="${n.page.href}">${inline(label(n.page))}</a></li>`)
  }
  return out.length ? `<nav class="crumbs" aria-label="مسار الصفحة" data-pagefind-ignore><ol>${out.join('')}</ol></nav>` : ''
}

// ---------- write ----------
const out = at('out')
rmSync(out, { recursive: true, force: true })
const write = (file, text) => { mkdirSync(dirname(`${out}/${file}`), { recursive: true }); writeFileSync(`${out}/${file}`, text) }
cpSync(at('assets'), `${out}/assets`, { recursive: true })
cpSync(at('../LICENSE'), `${out}/LICENSE.txt`)
const style = readFileSync(at('assets/style.css'), 'utf8') + colourCss()
write('assets/style.css', style)
const version = createHash('sha256').update(style + readFileSync(at('assets/client.js'), 'utf8')).digest('hex').slice(0, 8)

for (const page of all) {
  const Link = ({ href, ...props }) => h('a', { ...props, href: resolve(href, page) })
  let text = ''
  try {
    text = renderToStaticMarkup(h(page.Content, { components: components(Link) }))
  } catch (e) { problems.push(`${page.key}: ${e.message}`) }

  const node = nodeOf.get(page)
  if (page.key.endsWith('/index') && page.blocks <= 1 && !page.related)
    text += `<div class="cards" data-pagefind-ignore>${node.children.map((n) => card(n.page)).join('')}</div>`

  let related = ''
  if (page.related) {
    const links = page.related.links.map((l) => find(l) ?? problems.push(`${page.key}: related page ${l} does not exist`)).filter((p) => p.href)
    related = `<section class="related" data-pagefind-ignore><h2>${inline(page.related.title ?? 'الخطوات التالية')}</h2>${page.related.description ? `<p>${inline(page.related.description)}</p>` : ''}<div class="cards">${links.map(card).join('')}</div></section>`
  }

  const heads = [...text.matchAll(/<h([23]) id="([^"]+)">(.*?)<a class="anchor"/g)]
  const toc = heads.length > 1 ? `<nav class="toc" aria-label="في هذه الصفحة"><h2>في هذه الصفحة</h2><ul>${heads.map(([, level, id, html]) =>
    `<li class="l${level}"><a href="#${id}">${html.replace(/<(?!\/?(code|bdi)\b)[^>]*>/g, '')}</a></li>`).join('')}</ul></nav>` : ''

  const old = page.key.startsWith('02-pages')
  const router = old ? 'Pages Router' : page.key.startsWith('01-app') ? 'App Router' : ''
  const order = orders[old ? 1 : 0]
  const i = order.indexOf(page)
  const step = (p, cls, name) => (p ? `<a class="${cls}" href="${p.href}"><small>${name}</small>${inline(label(p))}</a>` : '<span></span>')
  const english = page.english ? ' lang="en" dir="ltr"' : ''
  const body = `${crumbs(page)}
<article data-pagefind-body${router && ` data-pagefind-meta="router:${router}"`}${old ? ' data-pagefind-weight="0.6"' : ''}${english}>
<h1>${inline(page.title)}</h1>
${notice(page.version)}
${text}
</article>
${related}
<nav class="steps" aria-label="الصفحة السابقة والتالية">${step(order[i - 1], 'prev', 'السابق')}${step(order[i + 1], 'next', 'التالي')}</nav>`
  write(page.url.slice(1) + 'index.html', layout({
    title: page.title, description: page.description, path: page.url, original: NEXT + (page.own ? '/docs' : page.url.replace(/\/$/, '')),
    sidebar: sidebar(page), toc, body, version,
  }))
}

const start = (p, text) => `<a class="card" href="${find(p).href}"><b>${inline(label(find(p)))}</b><span>${text}</span></a>`
write('index.html', layout({
  title: 'توثيق Next.js بالعربية', path: '/', original: NEXT + '/docs', version,
  description: 'ترجمة عربية غير رسمية لتوثيق Next.js: البدء، والأدلة، ومرجع الـ API.',
  body: `<div class="home"><h1>توثيق Next.js بالعربية</h1>
<p>Next.js إطار عمل مبني على React لبناء تطبيقات الويب الكاملة. تجد هنا توثيقه كاملًا باللغة العربية: خطوات البدء، والأدلة، ومرجع الـ API.</p>
<p class="actions"><a class="main" href="${find('app/getting-started/installation').href}">ابدأ بالتثبيت</a><a href="${find('').href}">عن هذا التوثيق</a></p>
<h2 id="app"><bdi>App Router</bdi></h2><p>الـ router الأحدث، وهو الخيار المناسب للمشاريع الجديدة.</p>
<div class="cards">${start('app/getting-started', 'أنشئ تطبيقك الأول وتعلّم الأساسيات خطوة بخطوة.')}${start('app/guides', 'شروح لحالات محددة، اختر منها ما يناسب مشروعك.')}${start('app/api-reference', 'مرجع تقني مفصّل لكل ميزة.')}</div>
<h2 id="pages"><bdi>Pages Router</bdi></h2><p>الـ router الأصلي، وما زال مدعومًا.</p>
<div class="cards">${start('pages/getting-started', 'أساسيات العمل مع مجلد <code dir="ltr">pages</code>.')}${start('pages/guides', 'شروح للمشاريع القائمة على هذا الـ router.')}${start('pages/api-reference', 'الـ components والدوال وخيارات الإعداد.')}</div></div>`,
}))
write('404.html', layout({
  title: 'الصفحة غير موجودة', description: 'الصفحة غير موجودة', path: '', original: NEXT + '/docs', version,
  body: `<div class="home"><h1>الصفحة غير موجودة</h1><p>ربما تغيّر عنوانها، أو لم تُترجم بعد.</p><p class="actions"><a class="main" href="${BASE}/">الصفحة الرئيسية</a><a href="${NEXT}/docs" data-original>ابحث عنها في الأصل الإنجليزي</a></p></div>`,
}))
write('.nojekyll', '')
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/', ...pages.keys()].map((u) => `<url><loc>${SITE}${u}</loc></url>`).join('')}</urlset>\n`)

const { index } = await pagefind.createIndex({ forceLanguage: 'ar' })
const { page_count, errors } = await index.addDirectory({ path: out })
problems.push(...errors)
await index.writeFiles({ outputPath: `${out}/pagefind` })
await pagefind.close()

// ---------- report ----------
const english = all.filter((p) => p.english)
console.log(`pages: ${all.length}, files read for search: ${page_count}`)
console.log(`still in English: ${english.length} (${english.filter((p) => !p.source).length} files to translate)`)
console.log(`links to docs pages we do not have, sent to nextjs.org: ${outside.size}`)
console.log(`#anchors missing in the English page too, links kept without them: ${lostAnchors.size}`)
if (process.argv.includes('--verbose')) console.log([...outside, ...lostAnchors].join('\n'))
problems.push(...check(out))
if (process.argv.includes('--strict')) problems.push(...english.filter((p) => !p.source).map((p) => `${p.key}: still in English`))
if (problems.length) {
  console.error(`\n${problems.length} problems:\n${problems.join('\n')}`)
  process.exit(1)
}
