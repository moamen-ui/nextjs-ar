// Shared by build.mjs and upstream.mjs: front matter, parsing options, headings.
import remarkGfm from 'remark-gfm'
import { slug } from 'github-slugger'
import { parse } from 'yaml'

export const gfm = remarkGfm

export function frontMatter(text) {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(text)
  return { data: parse(m[1]), body: text.slice(m[0].length) }
}

export const toText = (n) =>
  n.value !== undefined && !/^mdx.*Expression$/.test(n.type) ? n.value : (n.children ?? []).map(toText).join('')

export function walk(node, fn) {
  fn(node)
  for (const c of node.children ?? []) walk(c, fn)
}

export function headings(tree) {
  const out = []
  walk(tree, (n) => n.type === 'heading' && out.push(n))
  return out
}

// The rule nextjs.org uses: GitHub's slug, without a leading "1. ".
// Repeated ones get -1, -2… later, when the parts for the other router are gone.
export const headingSlug = (node) => slug(toText(node).trim().replace(/^\d+\.\s+/, ''))
