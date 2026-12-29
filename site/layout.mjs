// The page around the text.
import { readFileSync } from 'node:fs'
export const BASE = '/nextjs-ar'
export const SITE = 'https://moamen-ui.github.io' + BASE
const REPO = 'https://github.com/moamen-ui/nextjs-ar'

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
export const isArabic = (s) => /[\u0600-\u06ff]/.test(s)
/** Front matter text: `code` marks, and English names kept left to right. */
export const inline = (s) => {
  const html = esc(s).replace(/`([^`]+)`/g, '<code dir="ltr">$1</code>')
  return isArabic(s) ? html : `<bdi dir="ltr">${html}</bdi>`
}
export const plain = (s) => String(s).replace(/`/g, '')

const { commit, date } = JSON.parse(readFileSync(new URL('upstream.json', import.meta.url), 'utf8'))
const SOURCE_DATE = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date))

const ICON = {
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  theme: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 000 16z" fill="currentColor"/></svg>',
}

const THEME = `(()=>{let t;try{t=localStorage.getItem('nextjs-ar:theme')}catch{}document.documentElement.dataset.theme=t==='light'||t==='dark'?t:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')})()`

const VERSION = {
  experimental: ['تجريبي', 'هذه الميزة تجريبية حاليًا وقد تتغيّر، ولا يُنصح باستخدامها في بيئة الإنتاج.'],
  canary: ['Canary', 'هذه الميزة متاحة حاليًا في قناة Canary وقد تتغيّر.'],
  unstable: ['غير مستقر', 'هذه الميزة غير مستقرة حاليًا وقد تتغيّر، ولا يُنصح باستخدامها في بيئة الإنتاج.'],
  legacy: ['قديم', 'هذه الواجهة قديمة ولم يعد يُنصح بها، لكنها ما زالت مدعومة للتوافق مع الإصدارات السابقة.'],
  draft: ['مسودة', 'هذه الصفحة مسودة، وقد يتغيّر محتواها.'],
}
export const badge = (v) => (v ? `<span class="badge">${VERSION[v]?.[0] ?? esc(v)}</span>` : '')
export const notice = (v) => (VERSION[v] ? `<p class="notice" data-pagefind-ignore>${VERSION[v][1]}</p>` : '')

export function card(page) {
  return `<a class="card" href="${page.href}"><b>${inline(page.title)}</b><span>${inline(page.description)}</span></a>`
}

export function layout({ title, description, path, original, body, sidebar = '', toc = '', version }) {
  const full = path === '/' ? title : `${plain(title)} | Next.js بالعربية`
  const v = `?v=${version}`
  return `<!doctype html>
<html lang="ar" dir="rtl" data-theme="light" data-base="${BASE}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(plain(description))}">
${path ? `<link rel="canonical" href="${SITE}${path}">
<meta property="og:url" content="${SITE}${path}">` : '<meta name="robots" content="noindex">'}
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(plain(description))}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ar">
<link rel="icon" href="${BASE}/assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="${BASE}/assets/fonts/thmanyahsans-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${BASE}/assets/style.css${v}">
<script>${THEME}</script>
<script src="${BASE}/assets/client.js${v}" defer></script>
</head>
<body>
<a class="skip" href="#main">انتقل إلى المحتوى</a>
<p class="unofficial">ترجمة عربية غير رسمية من المجتمع، مبنية على نسخة <a href="https://github.com/vercel/next.js/tree/${commit}/docs">${SOURCE_DATE} (<bdi dir="ltr">${commit.slice(0, 8)}</bdi>)</a>. الأصل على <a href="${original}" dir="ltr">nextjs.org</a></p>
<header class="top">
${sidebar && `<button type="button" class="icon menu" data-menu aria-expanded="false" aria-controls="sidebar" aria-label="القائمة">${ICON.menu}</button>`}
<a class="name" href="${BASE}/">Next.js بالعربية</a>
<nav aria-label="الرئيسية"><a href="${BASE}/docs/app/">App Router</a><a href="${BASE}/docs/pages/">Pages Router</a></nav>
<button type="button" class="search" data-search aria-label="ابحث في التوثيق">${ICON.search}<span>ابحث في التوثيق</span><kbd dir="ltr">Ctrl K</kbd></button>
<button type="button" class="icon" data-theme-toggle aria-label="تبديل المظهر الفاتح والداكن">${ICON.theme}</button>
</header>
<div class="${sidebar ? 'docs' : 'plain'}">
${sidebar && `<aside id="sidebar" class="sidebar" aria-label="صفحات التوثيق">${sidebar}</aside>`}
<main id="main">
${body}
</main>
${toc}
</div>
<footer class="foot">
<p>مشروع مستقل لا يتبع شركة Vercel ولم تعتمده. النص الأصلي من إعداد Vercel والمساهمين في Next.js، بموجب رخصة <a href="${BASE}/LICENSE.txt">MIT</a>. خط ثمانية ملك لثمانية ولا تشمله هذه الرخصة.</p>
<p>تُرجم بأدوات الذكاء الاصطناعي ضمن مشروع <a href="https://github.com/moamen-ui/taareeb">تعريب</a>. وجدت خطأ؟ <a href="${REPO}/issues">أبلغنا به</a>. نعدّ الزيارات بأداة GoatCounter دون ملفات تعريف ارتباط.</p>
</footer>
<script defer src="${BASE}/assets/stats.js"></script>
</body>
</html>
`
}
