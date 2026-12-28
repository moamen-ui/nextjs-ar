# Arabic Next.js docs: rules and terms
Clear, simple Modern Standard Arabic for developers; sentence by sentence, not word for word; nothing left out, added or shortened. The reader is addressed as «يمكنك / استخدم» (masculine singular). Next.js is masculine: يعرض Next.js. Western digits, Arabic punctuation (، ؛ ؟), tanween ًا (دائمًا), no invisible direction marks.
**Keep exactly:** lines ⟦CODE n⟧ (each on its own line, same order and indentation), inline `code`, link targets, comments {/* ... */} and <!-- ... -->, tags (<AppOnly>, <PagesOnly>, <Image …>, <Check …>, <FixCard …>, <details>, <summary>) and their attributes except the visible texts title="", alt="", caption="", description="", names of Next.js, React and Web APIs, products and people, file names, signs such as ✓ ✅. Same headings, lists, tables, blank lines.
**Front matter:** keep every key, and the values of version, source, links and anything else; translate only the values of title, nav_title and description (also inside related:). A title that is only an API or file name (`useRouter`, next.config.js, layout.js) stays as it is. Quote a value with "…" when the Arabic contains a colon followed by a space.
A term's first use on a page has the English in parentheses; later Arabic only.

| English | Arabic |
|---|---|
| component | مكوّن، مكوّنات |
| props, prop | الخصائص (props)، خاصية |
| state | الحالة |
| Hook, custom Hook | خطّاف، خطّافات؛ خطّاف مخصص |
| Effect (capital E), side effect | تأثير (Effect)، تأثيرات؛ أثر جانبي |
| render, re-render, initial render | يصيّر، التصيير؛ إعادة التصيير؛ التصيير الأول |
| commit | الالتزام (commit) |
| mount / unmount | التركيب / الإزالة (unmount) |
| ref | مرجع (ref)، مراجع |
| context, provider, consumer | السياق (context)، مزوّد، مستهلك |
| memoize, memoization, cache | يحفظ النتيجة، حفظ النتائج (memoization)، ذاكرة التخزين المؤقت |
| event, event handler | حدث، معالج الحدث |
| pure, purity | نقي، النقاء |
| mutate, mutation, immutable | يعدّل مباشرةً، التعديل المباشر (mutation)، غير قابل للتغيير |
| array, object, function, variable | مصفوفة، كائن، دالة، متغير |
| argument / parameter | وسيط / معامل |
| return | يُرجع |
| dependency, dependency array | تبعية، تبعيات، مصفوفة التبعيات |
| cleanup function | دالة التنظيف |
| batching | التجميع (batching) |
| snapshot | لقطة |
| queue | قائمة الانتظار |
| controlled / uncontrolled | متحكَّم به / غير متحكَّم به |
| conditional rendering | التصيير الشرطي |
| key | مفتاح (key) |
| tree, parent, child, sibling | شجرة، أب، ابن، شقيق |
| DOM node, browser DOM | عقدة DOM |
| Suspense, fallback | Suspense، المحتوى البديل (fallback) |
| transition | انتقال (Transition) |
| Server / Client Components | مكوّنات الخادم / مكوّنات العميل |
| Server Functions, directive | دوال الخادم، توجيه (directive) |
| hydrate, hydration | الترطيب (hydration) |
| streaming | البثّ |
| Error Boundary | حدّ الخطأ (Error Boundary) |
| throw | يرمي |
| compiler, compile | المصرِّف، التصريف |
| build tool, bundler, framework | أداة البناء، أداة التحزيم، إطار العمل |
| deprecated, experimental, canary | مهمل، تجريبي، Canary |
| caveats; pitfall; troubleshooting; usage; reference | محاذير؛ مأزق؛ استكشاف الأخطاء وإصلاحها؛ الاستخدام؛ المرجع |
| debug | تصحيح الأخطاء |
| markup, syntax | الترميز، الصياغة |
| default | الافتراضي |
| hard-coded | مكتوب مباشرةً في الشيفرة |
| code | الشيفرة |
| App Router / Pages Router | App Router / Pages Router (always English) |
| router, routing, route, route segment | الموجّه، التوجيه، مسار (route)، مقطع المسار (route segment) |
| route group, dynamic route, parallel routes, intercepting routes | مجموعة المسارات، مسار ديناميكي، المسارات المتوازية، المسارات الاعتراضية |
| Route Handler | معالج المسار (Route Handler) |
| page, layout, template | صفحة، تخطيط (layout)، قالب (template) |
| nested layout, root layout | تخطيط متداخل، التخطيط الجذر |
| navigation, link, prefetch | التنقل، رابط، الجلب المسبق (prefetching) |
| fetch data, data fetching | يجلب البيانات، جلب البيانات |
| caching, revalidate, revalidation, stale | التخزين المؤقت، يعيد التحقق، إعادة التحقق (revalidation)، قديم (stale) |
| Cache Components, Partial Prerendering | Cache Components، العرض المسبق الجزئي (Partial Prerendering) |
| prerender, static rendering, dynamic rendering | العرض المسبق (prerendering)، التصيير الثابت، التصيير الديناميكي |
| static shell, static export | الهيكل الثابت (static shell)، التصدير الثابت (static export) |
| SSR, SSG, ISR, CSR | التصيير من جهة الخادم (SSR)، توليد المواقع الثابتة (SSG)، إعادة التوليد الثابت التدريجي (ISR)، التصيير من جهة العميل (CSR) |
| Server Action | إجراء الخادم (Server Action) |
| middleware, proxy | البرمجية الوسيطة (middleware)، الوكيل (proxy) |
| request, response, header, cookie | الطلب، الاستجابة، ترويسة، ملف تعريف الارتباط (cookie) |
| redirect, rewrite | إعادة التوجيه، إعادة الكتابة (rewrite) |
| metadata, Open Graph image | البيانات الوصفية، صورة Open Graph |
| runtime, Edge Runtime, build time, request time | بيئة التشغيل، Edge Runtime، وقت البناء، وقت الطلب |
| deploy, self-hosting, serverless | النشر، الاستضافة الذاتية، بلا خادم (serverless) |
| loading UI, skeleton, not found | واجهة التحميل، الهيكل المؤقت (skeleton)، غير موجود |
| environment variables | متغيرات البيئة |
| lazy loading, code splitting, bundle, tree shaking | التحميل الكسول، تقسيم الشيفرة، حزمة، إزالة الشيفرة غير المستخدمة (tree shaking) |
| Fast Refresh, HMR | Fast Refresh، الاستبدال الفوري للوحدات (HMR) |
| authentication, authorization, session | المصادقة، التفويض، الجلسة |
| instrumentation, analytics, telemetry | الرصد (instrumentation)، التحليلات، القياس عن بُعد |
| option, property, boolean, string | خيار، خاصية، قيمة منطقية، سلسلة نصية |
| codemod, upgrade, migrate | أداة تعديل الشيفرة (codemod)، الترقية، الترحيل |

Fixed texts: Good to know = «معلومة مفيدة:»; Reference = المرجع; Parameters = المعاملات; Returns = القيمة المُرجعة; Props = الخصائص; Options = الخيارات; Examples = أمثلة; Usage = الاستخدام; Version History = سجل الإصدارات; Version | Changes = الإصدار | التغييرات; Next Steps = الخطوات التالية; Troubleshooting = استكشاف الأخطاء وإصلاحها; Caveats = محاذير; Default = الافتراضي; Required = مطلوب; Learn more = اعرف المزيد; "This feature is currently experimental and subject to change" = «هذه الميزة تجريبية حاليًا وقابلة للتغيير».

Settled after the first batches (these win over earlier choices; the review brings all pages to them):

| English | Arabic |
|---|---|
| Proxy (the proxy.js file convention), Middleware | «الوكيل (Proxy)»، ثم Proxy حين يُقصد الملف؛ «البرمجية الوسيطة (Middleware)» |
| App Shell, Cache Components, Core Web Vitals, stale-while-revalidate, nonce, webhook, frontmatter, Navigation Inspector, World (Workflow SDK) | English |
| Partial Prefetching, per-link prefetching | الجلب المسبق الجزئي (Partial Prefetching)، الجلب المسبق لكل رابط |
| hard navigation / soft navigation / instant navigation | تنقل كامل (hard navigation) / تنقل سلس (soft navigation) / التنقل الفوري |
| shell | الهيكل |
| boundary | حدّ، حدود |
| insight; fix card; dev overlay | ملاحظة (insight)؛ بطاقة إصلاح؛ طبقة التطوير (dev overlay) |
| Skill, coding agent, prompt | مهارة، وكيل برمجة، موجّه نصي (prompt) |
| adapter | محوّل (adapter) |
| plugin | إضافة (plugin) |
| loader | محمّل (loader) |
| cache hit / cache miss | العثور في ذاكرة التخزين المؤقت (hit) / عدم العثور (miss) |
| Client Cache; Cache Function; cache profile | ذاكرة العميل المؤقتة؛ دالة ذاكرة مؤقتة (Cache Function)؛ ملف إعداد التخزين المؤقت (profile) |
| mutation (of data on the server) | تعديل البيانات |
| effect, effects (generic) | أثر، آثار |
| locale | اللغة المحلية (locale) |
| optimistic UI | الواجهة المتفائلة (optimistic UI) |
| codemod | أداة تعديل الشيفرة (codemod)، ثم codemod |
| colocation | وضع الملفات متجاورة (colocation) |
| waterfall | التسلسل المتتابع للطلبات (waterfall) |
| layout shift | انزياح التخطيط (layout shift) |
| observability | قابلية المراقبة (observability) |
| span, trace, exporter, collector (OpenTelemetry) | English |
| tenant; zone; slot | مستأجر؛ منطقة (zone)؛ فتحة (slot) |
| polling; heap; source map | الاستطلاع (polling)؛ الكومة (heap)؛ خريطة المصدر |
| API Reference | مرجع API |
| page header (not HTTP) | رأس الصفحة |

Names of buttons and panels in tools (DevTools, VS Code) stay English. Words in table cells are translated unless they are code values. `**Good to know**:` = `**معلومة مفيدة**:`. #anchor links stay English (the site gives headings the English address).

Settled after the review (final, for all pages):

| English | Arabic |
|---|---|
| Error Boundary, plural | حدود الخطأ |
| Route Handler, plural | معالجات المسار |
| uncaught / unhandled | غير الملتقطة / غير المعالجة |
| viewport | منفذ العرض (viewport) |
| cache profile | ملف إعداد التخزين المؤقت (profile) |
| cache entry | إدخال، إدخالات |
| dynamic hole | فجوة ديناميكية، فجوات |
| preload / prefetch | التحميل المسبق / الجلب المسبق |
| flag | الراية (flag)، رايات |
| callback | دالة رد نداء (callback) |
| suspend (React) | يُعلَّق |
| block, blocking | يحجب، حاجب |
| resolve (a promise) | يُحَلّ |
| promise | وعد (promise) |
| concurrent rendering | التصيير التزامني (concurrent rendering) |
| tainting | التلويث (tainting) |
| git commit | الإيداع (commit) |
| soft tags | الوسوم الضمنية (soft tags) |
| catch-all segment | مقطع شامل (catch-all) |
| root parameters | معاملات الجذر |
| stale time | مدة الصلاحية (stale time) |
| feedback (visual, pending) | استجابة بصرية |
| chunk | جزء، أجزاء (chunk) |
| bundle | حزمة |
| CSS class | صنف، أصناف |
| monorepo | مستودع أحادي (monorepo) |
| path / import alias | اسم مستعار للمسار (alias) |
| version skew | تباين الإصدارات (version skew) |
| polyfill | polyfill (English) |
| millisecond | مللي ثانية |
| pull request | طلب سحب (pull request) |
| API Routes | مسارات API (API Routes) |
| API reference for x | مرجع `x` |
| built-in | مدمج |
| endpoint | نقطة النهاية |
| directory, folder | مجلد |
| attribute (HTML) / theme | سمة / مظهر (theme) |
| breaking change | تغيير كاسر للتوافق |
| React, Next.js, function names | masculine |
