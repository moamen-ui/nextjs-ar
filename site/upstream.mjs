// Writes upstream.json from ../upstream/docs: what the build needs from the English docs
// (heading ids by position, and the pages that only point to another page with `source:`).
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import { globSync, readFileSync, writeFileSync } from 'node:fs'
import { createProcessor } from '@mdx-js/mdx'
import { frontMatter, gfm, headings, headingSlug } from './mdx.mjs'

const docs = fileURLToPath(new URL('../upstream/docs/', import.meta.url))
const parser = createProcessor({ remarkPlugins: [gfm] })
const pages = {}
for (const file of globSync('**/*.mdx', { cwd: docs }).sort()) {
  const { data, body } = frontMatter(readFileSync(docs + file, 'utf8'))
  pages[file.slice(0, -4)] = data.source
    ? { source: data.source, version: data.version, related: data.related }
    : { ids: headings(parser.parse(body)).map(headingSlug) }
}
const commit = readFileSync(new URL('../UPSTREAM_COMMIT', import.meta.url), 'utf8').trim()
const clone = fileURLToPath(new URL('../upstream/', import.meta.url))
const date = execFileSync('git', ['show', '-s', '--format=%cd', '--date=format-local:%Y-%m-%d', commit], { cwd: clone, env: { ...process.env, TZ: 'UTC' }, encoding: 'utf8' }).trim()
const lines = Object.entries(pages).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`)
writeFileSync(new URL('upstream.json', import.meta.url), `{"commit": "${commit}", "date": "${date}", "pages": {\n${lines.join(',\n')}\n}}\n`)
console.log(`upstream.json: ${lines.length} pages`)
