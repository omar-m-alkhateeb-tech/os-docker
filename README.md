# دفتري | مشروع Next.js لإدارة الفواتير والعملاء

مشروع تعليمي عربي يستند إلى فكرة لوحة التحكم المالية في [Next.js Learn](https://nextjs.org/learn/dashboard-app). يطبّق مفاهيم الوحدات 1–10 مع تسجيل الدخول وإدارة الفواتير. أُعيد تنفيذ الواجهة والمنطق لهذا المشروع. يستخدم التطبيق حساب إدارة واحدًا ويعرض المبالغ بالشيكل. جميع أسماء العملاء والفواتير التي ينشئها عند التجربة افتراضية.

## تشغيل سريع باستخدام Docker Desktop

ثبّت Node.js 24 وشغّل Docker Desktop الذي يتضمن Docker Compose v2. افتح مجلد **daftari** الذي يحوي package.json في VS Code، ثم افتح Terminal واكتب الأمرين التاليين.

```sh
npm ci
npm run local:start
```

1. انتظر حتى تظهر رسالة جاهزية Next.js. افتح [الصفحة الرئيسية](http://127.0.0.1:3000) في المتصفح.
2. افتح الملف المحلي المخفي `.env.local` في VS Code. ستجد البريد عند `ADMIN_EMAIL` وكلمة المرور المولدة عند `ADMIN_PASSWORD`. لا ترسل هذا الملف إلى أحد.
3. اضغط «تسجيل الدخول» واستخدم القيمتين كما هما. تظهر بيانات 8 عملاء و24 فاتورة عند التهيئة الأولى.
4. أوقف الخادم باستخدام Ctrl+C ثم أوقف الحاوية باستخدام `npm run local:stop`. لتشغيلهما مجددًا استعمل `npm run local:start`. لا يحذف الإيقاف البيانات.

يولّد الأمر السريع ملف الإعدادات إن لم يكن موجودًا ويشغّل قاعدة PostgreSQL على المنفذ 5433. احتفظ بالملف نفسه ما دمت تستخدم وحدة التخزين نفسها. تغيير LOCAL_DB_PASSWORD وحده لا يغيّر كلمة مرور قاعدة موجودة. إذا أردت تشغيلًا بلا عينات، شغّل `npm run local:env` أولًا، ثم غيّر SEED_DEMO إلى false قبل أول تشغيل.

## إذا كانت PostgreSQL مثبتة لديك أصلًا

اختر هذا المسار بديلًا عن Docker. استخدم قاعدة جديدة مخصصة للمشروع.

1. افتح pgAdmin وأنشئ قاعدة باسم `daftari`، أو نفّذ `CREATE DATABASE daftari;` وأنت متصل بقاعدة postgres.
2. انسخ `.env.example` باسم `.env.local` في جذر المشروع. في PowerShell استخدم `Copy-Item .env.example .env.local` وفي macOS أو Linux استخدم `cp .env.example .env.local`.
3. عيّن DATABASE_URL لرابط قاعدتك. استبدل YOUR_PASSWORD في النموذج بكلمة مرور PostgreSQL مع ترميز المحارف المحجوزة في الرابط. عدّل اسم المستخدم والمنفذ عند الحاجة.
4. اختر ADMIN_EMAIL وكلمة مرور مستقلة من 12 إلى 128 محرفًا في ADMIN_PASSWORD. استخدم علامات اقتباس عند الحاجة وتجنب علامة الدولار في ملفات البيئة المحلية حتى لا تُفسّر كمتغير.
5. نفّذ الأوامر الآتية ثم افتح [صفحة الدخول](http://127.0.0.1:3000/login).

```sh
npm ci
npm run db:setup
npm run dev
```

لتغيير بيانات دخول التطبيق عدّل المتغيرين ثم أعد تشغيل `npm run db:setup` وأعد تشغيل الخادم. يلغي تغيير بيانات الحساب الجلسات السابقة. لا تضع قيمًا حقيقية في `.env.example` أو `render.yaml`.

## أين تجد كل وحدة؟

| الوحدة | الفكرة التي يمكنك شرحها | ملفات التطبيق |
| --- | --- | --- |
| 1 | إنشاء مشروع Next.js وتشغيله باستخدام npm | `package.json` و`app/page.tsx` |
| 2 | تنسيق عام وتنسيق خاص بالصفحة الرئيسية | `app/globals.css` و`app/home.module.css` |
| 3 | استخدام خط Vazirmatn المحلي مع next/font وصورة WebP مع next/image | `app/layout.tsx` و`app/ui/brand.tsx` |
| 4 | المسارات المتداخلة وشريط التنقل المشترك | `app/dashboard/layout.tsx` ومجلدات الصفحات |
| 5 | التنقل باستخدام Link وتحديد الرابط الحالي عبر usePathname | `app/ui/nav.tsx` |
| 6 | إنشاء جداول PostgreSQL وبيانات البداية مع إعداد Render | `scripts/setup.mjs` و`render.yaml` |
| 7 | استعلامات SQL على الخادم وتجميع الإيرادات | `app/lib/data.ts` و`app/lib/db.ts` |
| 8 | الصفحة العامة ثابتة ولوحة التحكم تعتمد على جلسة الطلب | `app/page.tsx` و`app/lib/auth.ts` |
| 9 | التحميل التدريجي وواجهة الانتظار ومجموعة المسارات | `app/dashboard/loading.tsx` و`app/dashboard/(overview)/page.tsx` |
| 10 | البحث وحالة الفاتورة والتنقل بين النتائج عبر الرابط | `app/ui/search.tsx` و`app/dashboard/invoices/page.tsx` |

تجد النماذج في `app/ui/forms.tsx` وإجراءات الخادم في `app/lib/actions.ts`. يفحص `requireUser` الجلسة قبل قراءة البيانات أو تغييرها. يحتفظ المتصفح بمعرّف جلسة داخل Cookie من نوع HttpOnly، وتخزّن القاعدة بصمته. ينتهي عمر الجلسة بعد ثماني ساعات. عند إدخال خمس كلمات مرور خاطئة للبريد المسجل، يتوقف تسجيل الدخول لخمس دقائق. لا يدعم المشروع التسجيل العام أو فصل حسابات عدة شركات.

## الفحص

```sh
npm test
npm run build
npm run typecheck
```

تعالج الاختبارات قيم المبالغ والتواريخ والمعرّفات وكلمات المرور. للتجربة العملية افتح رابطًا محميًا من نافذة خاصة ثم سجّل الدخول. أضف عميلًا وأنشئ له فاتورة بقيمة 120.50، ثم عدّلها من غير مدفوعة إلى مدفوعة. راقب انتقال المبلغ بين البطاقتين. ابحث باسم العميل ثم احذف فاتورة الاختبار وسجّل الخروج.

## النشر الاختياري لاحقًا

لا يلزم النشر لتجربة المشروع محليًا. عند رغبتك بالنشر، أنشئ مستودعًا فارغًا في GitHub. استبدل OWNER وREPO في الرابط. تأكد بعد git status من غياب .env.local وnode_modules و.next. نفّذ الأوامر داخل مجلد المشروع بحيث يكون render.yaml في جذر المستودع.

```sh
git init -b main
git add .
git status
git commit -m "Build Daftari dashboard"
git remote add origin https://github.com/OWNER/REPO.git
git push -u origin main
```

1. افتح [لوحة Render](https://dashboard.render.com/) واختر New ثم Blueprint واربط المستودع والفرع main.
2. راجع الخطة والمنطقة قبل الموافقة. يطلب الملف خدمة ويب Node.js وقاعدة PostgreSQL من الفئة المجانية في Frankfurt. لا تختر خطة مدفوعة إذا كانت المجانية غير متاحة إلا بقرار منك.
3. يمرّر Render رابط الاتصال الداخلي إلى DATABASE_URL. يغلق ipAllowList الفارغ الاتصال الخارجي بالقاعدة. ينفذ أمر بدء الخدمة التهيئة قبل تشغيل الموقع. لا تنشئ قاعدة ثانية يدويًا.
4. من Environment في خدمة الويب اقرأ ADMIN_PASSWORD الذي يولده Render. بريد التطبيق المحدد في الملف هو admin@daftari.example. لا تستخدم بيانات حساب Render الشخصي في نموذج التطبيق.
5. بعد ظهور Live افتح عنوان الخدمة وجرب تسجيل الدخول والبحث والخروج. خذ في الحسبان أن قاعدة Render المجانية تنتهي بعد 30 يومًا من إنشائها وقد يتأخر أول طلب بعد سكون الخدمة. استخدم بيانات تعليمية فقط.

## مراجع

- [تطبيق لوحة التحكم في الدورة](https://nextjs.org/learn/dashboard-app)
- [البحث وتقسيم الصفحات](https://nextjs.org/learn/dashboard-app/adding-search-and-pagination)
- [المصادقة في Next.js](https://nextjs.org/docs/app/guides/authentication)
- [استضافة Next.js على Render](https://render.com/docs/deploy-nextjs-app)
- [صيغة ملف Render](https://render.com/docs/blueprint-spec) و[قيود الفئة المجانية](https://render.com/docs/free)
- [أيقونات Lucide](https://lucide.dev/) و[خط Vazirmatn](https://fontsource.org/fonts/vazirmatn). أُنتج رسم القرية خصيصًا للمشروع بمساعدة الذكاء الاصطناعي.
