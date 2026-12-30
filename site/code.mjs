// Code blocks: highlighting, TypeScript/JavaScript switch, package manager tabs.
import { createHighlighter } from 'shiki'
import { esc } from './layout.mjs'

const LANG = { text: 'txt', prompt: 'txt', plain: 'txt', typescript: 'ts', sh: 'bash' }
const highlighter = await createHighlighter({
  themes: ['github-light', 'github-dark'],
  langs: ['tsx', 'jsx', 'js', 'ts', 'bash', 'html', 'json', 'css', 'scss', 'go', 'yaml', 'mdx', 'md', 'diff', 'xml', 'nginx', 'powershell'],
})

// Token colours become classes; the same few pairs repeat in every page.
const colours = new Map()
export const colourCss = () =>
  [...colours].map(([style, name]) => {
    const [light, dark] = ['light', 'dark'].map((t) =>
      style.split(';').filter((d) => d.startsWith(`--shiki-${t}`)).map((d) => d
        .replace(new RegExp(`^--shiki-${t}:`), 'color:').replace(new RegExp(`^--shiki-${t}-`), '')).join(';'))
    return `.${name}{${light}}[data-theme=dark] .${name}{${dark}}`
  }).join('\n')

function meta(text) {
  const out = {}
  for (const m of (text ?? '').matchAll(/([\w-]+)(?:="([^"]*)"|=\{([^}]*)\})?/g)) out[m[1]] = m[2] ?? m[3] ?? true
  return out
}

function lineSet(spec) {
  const set = new Set()
  for (const part of String(spec ?? '').split(',').filter((p) => p.trim())) {
    const [from, to = from] = part.split('-').map(Number)
    for (let i = from; i <= to; i++) set.add(i)
  }
  return set
}

function pre(node) {
  const m = meta(node.meta)
  const marked = lineSet(m.highlight)
  const lang = LANG[node.lang] ?? node.lang ?? 'txt'
  const html = highlighter.codeToHtml(node.value, {
    lang,
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false,
    transformers: [{ line(el, n) { if (marked.has(n)) this.addClassToHast(el, 'hl') } }],
  })
  const plain = lang === 'txt' || lang === 'bash' || m.hideLineNumbers || !node.value.includes('\n')
  const cls = [!plain && 'num', node.lang === 'prompt' && 'wrap'].filter(Boolean).join(' ')
  return html
    .replace(/<pre [^>]*>/, `<pre dir="ltr" tabindex="0"${cls && ` class="${cls}"`}>`)
    .replace(/ style="(--shiki-[^"]*)"/g, (_, s) => {
      if (!colours.has(s)) colours.set(s, `k${colours.size}`)
      return ` class="${colours.get(s)}"`
    })
}

const COPY = '<button type="button" class="copy" data-copy>نسخ</button>'
const fileName = (node) => { const m = meta(node.meta); return m.filename ?? m.fileName ?? m.file }
const nameTag = (f) => (f ? `<span class="file" dir="ltr">${esc(f)}</span>` : '')

function single(node) {
  const f = fileName(node)
  return `<div class="code${f ? '' : ' bare'}"><div class="bar" data-pagefind-ignore>${nameTag(f)}${COPY}</div>${pre(node)}</div>`
}

let count = 0
function tabs(group, items) {
  const id = `c${count++}`
  const names = items.map((x) => nameTag(fileName(x.node)))
  return `<div class="code" data-group="${group}"><div class="bar" data-pagefind-ignore>` +
    names.map((n, i) => n && `<span data-value="${items[i].value}"${i ? ' hidden' : ''}>${n}</span>`).join('') +
    `<div class="tabs" role="tablist" dir="ltr" aria-label="${group === 'lang' ? 'لغة المثال' : 'مدير الـ packages'}">` +
    items.map((x, i) => `<button type="button" role="tab" id="${id}t${i}" aria-controls="${id}p${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''} data-value="${x.value}">${x.label}</button>`).join('') +
    `</div>${COPY}</div>` +
    items.map((x, i) => `<div role="tabpanel" id="${id}p${i}" aria-labelledby="${id}t${i}" data-value="${x.value}"${i ? ' hidden data-pagefind-ignore' : ''}>${pre(x.node)}</div>`).join('') +
    '</div>'
}

const family = (node) => (/^(tsx?|typescript)$/.test(node.lang) ? 'ts' : /^jsx?$/.test(node.lang) ? 'js' : null)

// Remark plugin: fences → <CodeBlock html>, joined when they are variants of one example.
export function remarkCode() {
  return function transform(parent) {
    const kids = parent.children
    if (!kids) return
    for (let i = 0; i < kids.length; i++) {
      const node = kids[i]
      if (node.type !== 'code') { transform(node); continue }
      const m = meta(node.meta)
      const next = kids[i + 1]
      let used = 1
      let html
      if (m.package) {
        const items = []
        while (kids[i + items.length]?.type === 'code') {
          const n = kids[i + items.length]
          const value = meta(n.meta).package
          if (!value || items.some((x) => x.value === value)) break
          items.push({ node: n, value, label: value })
        }
        used = items.length
        html = tabs('pkg', items)
      } else if (m.switcher && next?.type === 'code' && meta(next.meta).switcher && family(node) && family(next) && family(node) !== family(next)) {
        used = 2
        html = tabs('lang', [node, next].map((n) => ({ node: n, value: family(n), label: { ts: 'TypeScript', js: 'JavaScript' }[family(n)] })))
      } else html = single(node)
      kids.splice(i, used, {
        type: 'mdxJsxFlowElement', name: 'CodeBlock', children: [],
        attributes: [{ type: 'mdxJsxAttribute', name: 'html', value: html }],
      })
    }
  }
}
