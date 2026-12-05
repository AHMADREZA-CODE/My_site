# Portfolio Website — GitHub Pages

این پوشه برای انتشار مستقیم وب‌سایت روی GitHub Pages آماده شده است.

## ساختار فایل‌ها

- `index.html` — صفحه اصلی وب‌سایت
- `style.css` و `script.js` — استایل‌ها و منطق تعاملی
- `HERO.png`, `about-me-1.png`, `about-me-2.png` — تصاویر مورد استفاده صفحه اصلی
- `CNAME` — دامنه اختصاصی
- `robots.txt` و `sitemap.xml` — فایل‌های پایه SEO
- `blog/` — سه صفحه مستقل مقاله که لینک‌های بخش Blog به آن‌ها اشاره می‌کنند

## انتشار در GitHub

1. یک repository جدید بساز؛ نام پیشنهادی `site` است. نام repository برای دامنه اختصاصی اهمیت خاصی ندارد.
2. تمام محتویات همین پوشه را مستقیماً در ریشه repository بارگذاری کن؛ خود پوشه `portfolio_source` را به‌عنوان یک پوشه تو در تو بارگذاری نکن.
3. در GitHub وارد `Settings → Pages` شو.
4. در بخش Build and deployment، گزینه `Deploy from a branch` را انتخاب کن.
5. Branch را روی `main` و Folder را روی `/(root)` بگذار و Save را بزن.
6. در بخش Custom domain باید `ahmadrezaghasemichermahini.ir` ثبت شده باشد. فایل `CNAME` هم باید در ریشه repository باقی بماند.
7. پس از تأیید DNS و فعال شدن گواهی، گزینه `Enforce HTTPS` را فعال کن.

## نکته مهم DNS

این پروژه از دامنه `ahmadrezaghasemichermahini.ir` استفاده می‌کند. تا وقتی GitHub Pages عبارت `DNS check successful` را نشان می‌دهد، رکوردهای DNS و Name Serverها را بدون دلیل تغییر نده. نام repository باعث تغییر مقصد رکورد `www` نمی‌شود؛ مقصد CNAME باید حساب GitHub Pages یعنی `ahmadreza-code.github.io` باشد.

## تست پس از انتشار

- `https://ahmadrezaghasemichermahini.ir/`
- `https://ahmadrezaghasemichermahini.ir/robots.txt`
- `https://ahmadrezaghasemichermahini.ir/sitemap.xml`
- `https://ahmadrezaghasemichermahini.ir/blog/post-01-foundations-of-agi.html`

فایل‌های HTML مقاله‌ها بر اساس متن موجود در پروژه ساخته شده‌اند و متن آن‌ها یادداشت‌های کوتاه معرفی هستند؛ برای تبدیل‌شدن به مقاله‌های پژوهشی بلندتر باید محتوای کامل هر مقاله بعداً نوشته و جایگزین شود.
