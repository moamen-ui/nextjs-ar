# Arabic Next.js docs: rules and terms

Simple, clear Modern Standard Arabic for developers: sentence by sentence, but not word for word. Nothing left out, nothing added. Speak to the reader as «استخدم»، «أنشئ»، «يمكنك». The rule for terms is the same on all our Arabic docs sites (first [ngrx-ar](https://github.com/moamen-ui/ngrx-ar/blob/main/TERMS.md), for React [react-ar](https://github.com/moamen-ui/react-ar/blob/main/TERMS.md)); the lists below are those of Next.js.

## The three kinds of words

**1. Technical terms stay in English**, with the Arabic article and no Arabic translation or brackets: «الـ component»، «كل layout»، «من الـ props»، «للـ route».

- React: component, props, prop, children, Hook, custom Hook, Effect, ref, reducer, action, dispatch, context, provider, consumer, render, re-render, commit, mount, unmount, memoization, memoize, memoized, portal, fallback, suspend, Transition, hydration, hydrate, Error Boundary, Strict Mode, Server Component, Client Component, Server Function, Server Action, directive, root, shell
- Routing: router, route, routing, route segment, segment, route group, dynamic route, dynamic segment, catch-all segment, parallel routes, intercepting routes, slot, Route Handler, API Routes, layout, root layout, nested layout, template, middleware, proxy, redirect, rewrite, prefetch, prefetching, preload, hard / soft / instant navigation, endpoint
- Rendering: server rendering, client rendering, server-side rendering, client-side rendering, static rendering, dynamic rendering, prerender, prerendering, Partial Prerendering, streaming, stream, static shell, App Shell, static export, dynamic hole, SSR, SSG, ISR, CSR, RSC, SPA, RSC payload
- Data and cache: cache, caching, revalidate, revalidation, cache profile, cache entry, cache hit, cache miss, Client Cache, Cache Function, soft tag, waterfall, fetch (the function)
- Tools and hosting: bundle, bundler, chunk, loader, plugin, adapter, codemod, tree shaking, code splitting, lazy loading, Fast Refresh, HMR, polyfill, source map, serverless, Edge Runtime, CDN, monorepo, linter, webhook, instrumentation, observability, span, trace, exporter, collector, telemetry, tainting, nonce, zone, heap, polling
- General: callback, promise, side effect, hook, module, package, metadata, lazy, eager, generic, boilerplate, mock, debounce, wrapper, cookie, header (HTTP), token, session, viewport, skeleton, modal, prompt, agent, service worker, constructor, schema, headless, SDK, overlay, subscribe, subscription, unsubscribe, immutable, immutability, serializable, serialization, migration, dependency, dependencies, API, backend, IDE, CLI, DOM, JSX

Plurals stay in English too: «الـ components»، «الـ layouts»، «عدة routes». Verbs around them are Arabic.

`render` as a verb: «يعمل Next.js render للـ route»، «عند عمل render للـ component»، «أثناء الـ render»؛ "re-render": «يعمل re-render». When "renders X" only says what appears on the screen or what a component gives back, write «يعرض». `prerender`: «يعمل prerender للصفحة»، «أثناء الـ prerendering». Never «يصيّر»، «التصيير».

The other verbs in the same way: «يعمل hydrate للـ HTML»؛ «يعمل cache للبيانات» or «يحفظ البيانات في الـ cache»؛ «يعمل revalidate للـ cache»؛ «يعمل prefetch للـ route»؛ «يعمل الـ component suspend»؛ «يعمل stream للمحتوى»؛ «يعمل redirect إلى» or, where it reads better, «يحوّل المستخدم إلى». «يحدّث»، «يجلب»، «ينتقل» stay Arabic for update, fetch data, navigate.

`immutable`: «كائن immutable»; `migration`: «الـ migration» (the verb "migrate" is «ينتقل إلى»); `dependency`: «الـ dependency»، «الـ dependencies». `page` is «صفحة» without brackets. `layout` is the file and its component; the layout of things on a page is «تخطيط». `template` is the file; a starter project is «قالب». `header` is the HTTP header; the header of a page is «رأس الصفحة». `proxy`: `proxy.js` and the general word.

The Arabic equivalents of these words stand only on the page «المصطلحات» (`docs/terms`, a page of this translation; «المسرد» at `docs/app/glossary` is the page of the original).

**2. General programming words are Arabic, with the English in brackets at the first use in each section** (a section is the text under one heading); after that Arabic alone in the same section. Every heading starts a new section, also `###` and `####`. Directly before a name in code («الدالة `redirect`») the brackets may be left out; they then go on the next use without a name. No brackets in headings, table cells that repeat a word, or a word the page explains in the same sentence.

| English | Arabic |
|---|---|
| state; initial / local / shared state | الحالة (state)؛ الحالة الابتدائية / المحلية / المشتركة |
| function; pure function | دالة، دوال (function)؛ دالة نقية (pure function) |
| class; interface; type | صنف، أصناف (class)، also «صنف CSS (CSS class)»؛ واجهة، واجهات (interface)؛ نوع، أنواع (type) |
| method | دالة الصنف، دوال الصنف (method): only for a method of a class or object, and only where the sentence needs the word. It is heavy, so avoid it: name the method in code or rephrase. "HTTP method" is «طريقة HTTP (HTTP method)» |
| argument; parameter | وسيط، وسائط (argument)؛ معامل، معاملات (parameter) |
| object; property; attribute; array | كائن (object)؛ خاصية، خصائص (property)؛ سمة، سمات (attribute)؛ مصفوفة (array) |
| variable; environment variable; constant; string; boolean; value | متغير (variable)؛ متغير البيئة (environment variable)؛ ثابت (constant)؛ سلسلة نصية (string)؛ قيمة منطقية (boolean)؛ قيمة |
| event; event handler; listener | حدث، أحداث (event)؛ معالج الحدث (event handler)؛ مستمع (listener) |
| element; node; tree; parent, child, sibling | عنصر (element)؛ عقدة (node)؛ شجرة (tree)؛ أب (parent)، ابن (child)، شقيق (sibling) |
| key | مفتاح (key) |
| mutate, mutation | يعدّل (mutate)، تعديل البيانات (mutation) of data on the server؛ يعدّل القيمة نفسها (mutate) of a value in memory |
| stale | قديم (stale) |
| lifecycle; runtime; build time; request time | دورة الحياة (lifecycle)؛ وقت التشغيل (runtime)، or بيئة التشغيل (runtime) for Node.js and the like؛ وقت البناء (build time)؛ وقت الطلب (request time) |
| request; response; server; client | طلب (request)؛ استجابة (response)؛ الخادم (server)؛ العميل (client) |
| asynchronous; synchronous; concurrent; parallel | غير متزامن (asynchronous)؛ متزامن (synchronous)؛ في الوقت نفسه (concurrent)؛ بالتوازي (parallel) |
| breaking change; deprecated; experimental | تغيير كاسر (breaking change)؛ مهمل (deprecated)؛ تجريبي (experimental) |
| reactive; declarative; imperative | تفاعلي (reactive)؛ تصريحي (declarative)؛ أمري (imperative) |
| nested; inline; static; dynamic | متداخل (nested)؛ مضمّن (inline)؛ ثابت (static)؛ ديناميكي (dynamic) |
| framework; compiler; markup; syntax | إطار العمل (framework)؛ المصرّف (compiler)؛ الترميز (markup)؛ الصياغة (syntax) |
| boundary | حدّ، حدود (boundary) |
| authentication; authorization | المصادقة (authentication)؛ التفويض (authorization) |
| optimistic update; race condition; layout shift; version skew | تحديث متفائل (optimistic)؛ حالة تسابق (race condition)؛ انزياح التخطيط (layout shift)؛ تباين الإصدارات (version skew) |
| locale; internationalization | اللغة المحلية (locale)؛ التدويل (internationalization) |
| alias; tenant; self-hosting | اسم مستعار (alias)؛ مستأجر (tenant)؛ الاستضافة الذاتية (self-hosting) |
| command; option; flag | أمر؛ خيار؛ خيار سطر الأوامر (flag), or خيار for a flag that is not on the command line |

**3. Ordinary words are Arabic without brackets:** page صفحة، link رابط، navigation التنقل، user interface واجهة المستخدم، application تطبيق، library مكتبة، example مثال، file ملف، folder مجلد، code الشيفرة، button زر، form نموذج، browser متصفح، logic منطق، test اختبار، error خطأ، default الافتراضي، configuration الإعدادات، performance الأداء، feature ميزة، return يُرجع، throw يرمي، custom مخصص، production / development بيئة الإنتاج / التطوير، debugging تصحيح الأخطاء، documentation التوثيق، deployment النشر، upgrade الترقية، image صورة، font خط، style نمط، database قاعدة بيانات. When the page has another right word for one of these, it stays.

A word in none of the lists: if developers normally say it in English, leave it in English; a rare word keeps the Arabic the page has, with its English in brackets at the first use in a section.

Package and product names stay English without «الـ»: Next.js, React, App Router, Pages Router, Cache Components, Turbopack, webpack, Suspense, Proxy (the file convention), Edge Runtime, Core Web Vitals, Canary, Vercel, TypeScript. Next.js is masculine: «يعرض Next.js…».

## Fixed texts

| English | Arabic |
|---|---|
| **Good to know**: | **معلومة مفيدة**: |
| Reference; Parameters; Returns; Props; Options; Examples; Usage | المرجع؛ المعاملات؛ القيمة المُرجعة؛ الـ props؛ الخيارات؛ أمثلة؛ الاستخدام |
| Version History; Version, Changes; Next Steps; Troubleshooting; Caveats | سجل الإصدارات؛ الإصدار، التغييرات؛ الخطوات التالية؛ استكشاف الأخطاء وإصلاحها؛ محاذير |
| Default; Required; Learn more; API Reference | الافتراضي؛ مطلوب؛ اعرف المزيد؛ مرجع الـ API |
| This feature is currently experimental and subject to change | هذه الميزة تجريبية حاليًا وقابلة للتغيير |

## One wording on all pages

| English | Always |
|---|---|
| the DOM | «الـ DOM»؛ after a noun without the article: «عقدة DOM»، «عنصر DOM» |
| two components, both components | «اثنان من الـ components»، «كلا الـ components» (no Arabic dual on an English word) |
| initial state; initial value | الحالة الابتدائية؛ القيمة الأولية |
| console; feature flag; waterfall; call stack; stack trace | وحدة التحكم (console)؛ English؛ English؛ «الـ call stack»؛ «الـ stack trace» |
| declare; define; trigger (verb); render (verb) | يصرّح عن؛ يعرّف؛ يُطلق; «يعمل render لـ»; «يعرض» for what appears |
| option; command | خيار؛ أمر, without brackets |
| arrow function; click handler | دالة سهمية (arrow function)؛ معالج النقر (click handler) |
| parent / child component, layout, segment | «الـ layout الأب (parent)»، «الـ segments الأبناء (child)» |
| `Link`, `Image` component | «الـ component `<Link>`» |
| root layout; nested layout | «الـ root layout»؛ «الـ layout المتداخل (nested)» |
| cached data, cached function | «البيانات المحفوظة في الـ cache»؛ «الدالة (function) المحفوظة نتيجتها في الـ cache» |
| lazy, eager | «بأسلوب lazy»: «يُحمَّل بأسلوب lazy» |
| syntax | الصياغة (syntax), not الصيغة |
| subscribe | «يعمل subscribe في …», not «لـ» |
| metadata; API; a term in the singular | masculine: «الـ metadata الذي»، «هذا الـ API» |
| CLI, API alone | with the article: «ينشئه الـ CLI»؛ «أمر CLI»، «Next.js CLI» without |
| prerendered page, static page | «الصفحة التي ينتجها الـ prerendering»؛ صفحة ثابتة (static) |
| cached / uncached data | «البيانات المحفوظة / غير المحفوظة في الـ cache» |
| self-hosted; opt-in | مستضاف ذاتيًا؛ «يفعّل … صراحةً» |
| a title that is only a term | with the article: «الـ Route Handlers»، «الـ caching»; a file or function name alone stays as it is: `proxy.js` |
| provider (of AI, hosting, sign-in) | «الـ provider»، «الـ hosting provider» |
| client-side navigation, client-side transition | English, like hard / soft navigation: «الـ client-side navigation» |
| Partial Prefetching, Partial Prerendering | names, without «الـ» |
| prefetched UI; serialized data; static route | «الواجهة التي جلبها الـ prefetching»؛ «البيانات بعد الـ serialization»؛ «الـ static route» |
| runtime APIs, request-time APIs | «الـ APIs الخاصة بوقت التشغيل (runtime)»، «بوقت الطلب (request time)» |
| search params | «معاملات (parameter) البحث»; `searchParams` in code |
| loading / error state; fallback UI | «حالة (state) التحميل / الخطأ»؛ «واجهة الـ fallback» |
| static generation; statically generated page; Incremental Static Regeneration | «الـ static generation»؛ «صفحة ينتجها الـ static generation»؛ «الـ Incremental Static Regeneration (ISR)», then «الـ ISR» |
| linting; formatter | «الـ linting»؛ أداة تنسيق (formatter) |
| Route Handler; Server Action; Proxy | «الـ Route Handler»؛ «الـ Server Action»؛ Proxy |
| opt out of, opt into | «يستثني … من»، «يفعّل … صراحةً» |

## Writing

- Western digits. Arabic punctuation (، ؛ ؟). Prose quotes «…». Tanween before the alif: «تلقائيًا».
- «الـ» and the English word have a space between them: «الـ component»، «بالـ cache»، «للـ route»، «والـ props». Without an article: «لـ Next.js»، «بـ layout».
- English terms are masculine (الـ component يعرض، الـ route يستجيب); their plurals take the feminine singular (الـ components تعرض، هذه الـ routes). «دالة»، «حالة» and other Arabic words keep their own gender.
- "your component": usually «الـ component»؛ «الـ component الخاص بك» only where the sentence needs the owner. No Arabic ending on an English word.
- The English in brackets is the plain singular word, also after an Arabic plural: «الدوال (function)». It stands directly after its Arabic word, also inside a phrase: «دالة (function) الـ callback»، «صنف (class) الـ component»؛ after a pair only when the pair is one word of the table: «معالج الحدث (event handler)».
- `API`: «الـ API»، «الـ APIs», never واجهة. «واجهة المستخدم» is the user interface only.
- A sentence or heading should not begin with inline code or an English word when an Arabic word can come first: «يوفّر Next.js…»، «الدالة `redirect`…».
- No direction marks, no «تم + مصدر» chains (write the verb), no English comma after an Arabic word.

## Marks

- Exactly as in English: code blocks, inline `code`, link targets, comments `{/* … */}` and `<!-- … -->`, tags (`<AppOnly>`, `<PagesOnly>`, `<Image …>`, `<Check …>`, `<FixCard …>`, `<details>`, `<summary>`) with their attributes, table shape, number of list items and paragraphs, `#anchor` links. Code comments stay English.
- Front matter: every key stays; only the values of `title`, `nav_title` and `description` are Arabic (also inside `related:`). A title that is only an API or file name stays as it is. A value with a colon and a space stands in quotes.
- Translated: link texts, headings, table texts, and the visible attributes `title`, `alt`, `caption`, `description`.
