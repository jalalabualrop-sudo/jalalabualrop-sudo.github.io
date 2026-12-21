# موقع جلال أبو الروب (EN / عربي / RU)

## رفع هذا التحديث إلى GitHub
1. فكّ ضغط الملف، وافتح المجلد الناتج.
2. في المستودع اضغط **Add file ← Upload files**.
3. حدّد **كل** ما داخل المجلد (المجلدات والملفات) واسحبها إلى الصفحة.
4. اضغط **Commit changes** (على الفرع master).
5. من تبويب **Actions** تأكد أن التشغيل ينتهي بعلامة ✓ خضراء.
6. لإيقاف الخطأ القديم: Actions ← **Scrape Talk Locations** ← ⋯ ← **Disable workflow**.

الملفات القديمة التي لم تعد مستعملة (القوالب التجريبية) تبقى في المستودع لكنها مستبعدة من الموقع، ويمكنك حذفها لاحقاً.

## إضافة محتوى
- **تأمل جديد:** انسخ `_templates/reflection-template.md` إلى مجلد `_posts` باسم `YYYY-MM-DD-slug-ar.md`.
  للترجمة: انسخه بلغة أخرى مع **نفس** `ref`، وغيّر `lang` و`permalink`، واحذف سطر `original`.
  الوسوم: `philosophy` أو `life-stories`.
- **بحث أو كتاب أو مؤتمر:** عدّل الملف `_data/publications.yml` (الشرح والمثال في أعلاه). الكتب بـ `category: books` وعنوان بكل لغة (`title_ar` و`title_en` و`title_ru`).
- **التأملات:** إذا لم تتوفر ترجمة، يظهر النص بلغته الأصلية مع علامة اللغة، بشرط وجود السطر `original: true` في الملف الأصلي. وكل تأمل يحتاج `lang` (en أو ar أو ru) وإلا لن يظهر.

## ما تراجعه أولاً
- كتابة اسمك بالعربية والروسية: `_data/authors.yml`
- نصوص صفحات About وCV في `pages/`
- ظهور بريدك الإلكتروني في الشريط الجانبي: احذف سطر `email` من `_config.yml` إن لم ترده.
- صورتك: ارفع `images/profile.png`
- احذف الملفات التجريبية الثلاثة `_posts/2026-12-20-sample-reflection-*.md`

## أزرار تحميل الأبحاث
- ارفع ملف كل بحث إلى المجلد `files/papers/` باسمه المذكور في `files/papers/README.txt` (مثل `innovation-economics-2026.pdf`)، فيظهر زر "تحميل PDF" بجانبه تلقائياً.
- الملخص: أضف `abstract_en` و`abstract_ar` و`abstract_ru` في ملف `_data/publications.yml` لأي مدخل.
- سيرتك الذاتية: الملف `files/CV-Jalal-Abu-Alrop-en.pdf`. لتحديثه ارفع ملفاً جديداً بالاسم نفسه.
