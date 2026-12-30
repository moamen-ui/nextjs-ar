// The tags used inside the docs. `Link` is made per page in build.mjs because it resolves addresses.
import { createElement as h } from 'react'

const FILES = 'https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com'
const GROUPS = {
  stream: 'الـ streaming', cache: 'الـ cache', block: 'الحجب', client: 'العميل',
  disable: 'التعطيل', dynamic: 'ديناميكي', remove: 'الإزالة', upgrade: 'الترقية',
}

const heading = (Tag) => ({ children, ...props }) =>
  h(Tag, props, children, props.id && h('a', { className: 'anchor', href: `#${props.id}`, 'aria-label': 'رابط هذا القسم', 'data-pagefind-ignore': '' }, '#'))

const mark = (name, label, d) => ({ size = 18 }) =>
  h('svg', { className: name, width: size, height: size, viewBox: '0 0 24 24', role: 'img', 'aria-label': label }, h('path', { d }))

export const components = (Link) => ({
  a: Link,
  h2: heading('h2'), h3: heading('h3'), h4: heading('h4'), h5: heading('h5'), h6: heading('h6'),
  code: (props) => h('code', { dir: 'ltr', ...props }),
  table: (props) => h('div', { className: 'table', tabIndex: 0 }, h('table', props)),
  CodeBlock: ({ html }) => h('div', { className: 'code-wrap', dangerouslySetInnerHTML: { __html: html } }),
  Image: ({ alt, srcLight, srcDark, width, height, caption }) =>
    h('figure', null,
      [['light', srcLight], ['dark', srcDark]].map(([t, src]) =>
        h('img', { key: t, className: `on-${t}`, src: FILES + src, alt, width, height, loading: 'lazy' })),
      caption && h('figcaption', null, caption)),
  Video: ({ src, caption, width, height }) =>
    h('figure', null,
      h('video', { src: FILES + src, width, height, controls: true, preload: 'none', 'aria-label': caption }),
      caption && h('figcaption', null, caption)),
  Check: mark('yes', 'نعم', 'M4 12.5l5.5 5.5L20 7'),
  Cross: mark('no', 'لا', 'M6 6l12 12M18 6L6 18'),
  FixCardGrid: ({ children }) => h('div', { className: 'cards' }, children),
  FixCard: ({ group, title, href, snippets }) =>
    h(Link, { href, className: 'card fix' },
      h('small', null, GROUPS[group] ?? group),
      h('b', { dir: /[\u0600-\u06ff]/.test(title) ? undefined : 'ltr' }, title),
      h('pre', { dir: 'ltr' }, h('code', null, snippets.map((s, i) =>
        h('span', { key: i, className: s.highlight ? 'line hl' : 'line' }, s.text))))),
})
