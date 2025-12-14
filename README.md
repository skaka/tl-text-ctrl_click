# RTL Text - Ctrl Click 🔄

<p align="center">
  <img src="icons/color-icon-48.png" alt="RTL Text Icon" width="128" />
</p>

<p align="center">
  <strong>إضافة فايرفوكس لتحويل اتجاه النص بـ Ctrl+النقر</strong><br>
  <em>Firefox extension to toggle text direction with Ctrl+Click</em>
</p>

---

## 📖 الوصف | Description

### العربية

**RTL Text** هي إضافة بسيطة وفعالة لمتصفح فايرفوكس تتيح لك تحويل اتجاه أي عنصر نصي من اليسار إلى اليمين (LTR) إلى اليمين إلى اليسار (RTL) والعكس، بمجرد الضغط على **Ctrl + النقر**.

**مثالية لـ:**
- قراءة النصوص العربية والعبرية والفارسية على المواقع الأجنبية
- تصحيح اتجاه النصوص في المحررات النصية الإلكترونية
- معاينة كيف سيظهر النص بالاتجاه المعاكس
- المطورين الذين يختبرون واجهات متعددة اللغات

### English

**RTL Text** is a simple and effective Firefox extension that allows you to toggle the text direction of any element from Left-to-Right (LTR) to Right-to-Left (RTL) and vice versa, simply by pressing **Ctrl + Click**.

**Perfect for:**
- Reading Arabic, Hebrew, and Persian texts on foreign websites
- Correcting text direction in online text editors
- Previewing how text will appear in the opposite direction
- Developers testing multilingual interfaces

---

## ✨ الميزات | Features

### 🎯 سهولة الاستخدام
- ✅ Ctrl + نقرة واحدة فقط على أي عنصر
- ✅ لا حاجة للنقر على أيقونات أو قوائم
- ✅ يعمل على جميع المواقع تلقائياً
- ✅ لا يتعارض مع النقر العادي أو تحديد النص

### 🔄 تحكم دقيق
- ✅ تحويل العنصر المحدد فقط، وليس الصفحة بأكملها
- ✅ كل عنصر مستقل عن الآخر
- ✅ Toggle سريع بين RTL و LTR

### 🎨 مؤشرات بصرية
- ✅ رسالة تأكيد عند كل تغيير
- ✅ عرض واضح للحالة الحالية (RTL أو LTR)
- ✅ رسوم متحركة سلسة وجميلة

### 🔒 الأمان والخصوصية
- ✅ لا يجمع أي بيانات شخصية
- ✅ يعمل محلياً في المتصفح فقط
- ✅ لا يتطلب صلاحيات خاصة
- ✅ مفتوح المصدر

---

## 🚀 كيفية الاستخدام | How to Use

### 1️⃣ التثبيت | Installation

1. قم بتثبيت الإضافة من [متجر إضافات فايرفوكس](https://addons.mozilla.org)
2. الإضافة تعمل تلقائياً - لا حاجة لتكوين إضافي

### 2️⃣ الاستخدام الأساسي | Basic Usage

#### العربية
1. افتح أي صفحة ويب
2. **اضغط Ctrl + انقر** على أي عنصر نصي
3. سيتحول النص فوراً إلى RTL (محاذاة يمين)
4. **Ctrl + انقر مرة أخرى** لإعادته إلى LTR

#### English
1. Open any webpage
2. **Ctrl + Click** on any text element
3. The text will instantly switch to RTL (right-aligned)
4. **Ctrl + Click again** to return it to LTR

### 3️⃣ المؤشر البصري | Visual Indicator

عند كل تغيير، سيظهر مؤشر في الزاوية اليمنى العليا من الشاشة:
- **RTL →** عند التحويل إلى اليمين
- **LTR ←** عند التحويل إلى اليسار

When changing, an indicator appears in the top-right corner:
- **RTL →** when switching to right-to-left
- **LTR ←** when switching to left-to-right

---

## 🎓 أمثلة الاستخدام | Use Cases

### مثال 1: قراءة نص عربي على موقع إنجليزي
```
الموقف: نسخت نصاً عربياً ولصقته في موقع إنجليزي، لكنه يظهر بمحاذاة خاطئة
الحل: اضغط واستمر على النص → يتحول إلى RTL بمحاذاة صحيحة ✅
```

### مثال 2: اختبار واجهة متعددة اللغات
```
الموقف: أنت مطور وتريد رؤية كيف سيظهر العنصر بالعربية
الحل: اضغط واستمر على العنصر → معاينة فورية لاتجاه RTL ✅
```

### مثال 3: إصلاح نموذج ويب
```
الموقف: حقل إدخال نصي لا يدعم RTL بشكل صحيح
الحل: اضغط واستمر على الحقل → يصبح RTL مع محاذاة يمين ✅
```

---

## 🛠️ التفاصيل التقنية | Technical Details

### المواصفات
- **الإصدار الحالي:** 2.5.0
- **Manifest Version:** 3 (أحدث معيار)
- **الحجم:** أقل من 5 KB
- **الأداء:** خفيف جداً، لا يؤثر على سرعة التصفح

### التوافق
- ✅ فايرفوكس 109+
- ✅ يعمل على جميع المواقع
- ✅ متوافق مع الوضع الخاص (Private Mode)

### الملفات
```
rtl_text/
├── manifest.json       # تكوين الإضافة
├── content.js         # السكريبت الرئيسي
├── icons/             # الأيقونات
└── README.md          # هذا الملف
```

### الصلاحيات
الإضافة **لا تتطلب أي صلاحيات خاصة** ✅
- لا وصول إلى البيانات الشخصية
- لا وصول إلى كلمات المرور
- لا طلبات شبكة خارجية

---

## 🔧 التخصيص | Customization

### تغيير لون المؤشر

يمكنك تعديل ملف `content.js` وتغيير اللون:

```javascript
// السطر ~45
background: #4CAF50;   // أخضر (افتراضي)

// خيارات أخرى:
background: #2196F3;   // أزرق
background: #FF5722;   // برتقالي
background: #9C27B0;   // بنفسجي
```

### تغيير مدة ظهور المؤشر

```javascript
// السطر ~77
setTimeout(() => indicator.remove(), 1500);  // 1.5 ثانية

// مثلاً:
setTimeout(() => indicator.remove(), 3000);  // 3 ثوانٍ
```

---

## 📝 ملاحظات الإصدار | Release Notes

### الإصدار 2.5.0 (الحالي)
- ✨ **الإصدار النهائي:** Ctrl+Click لتبديل الاتجاه
- 🧹 **تنظيف:** إزالة الكود غير الضروري
- ⚡ **أداء أفضل:** كود أخف وأسرع

### الإصدار 2.0.0
- ✨ **ميزة سابقة:** النقر المزدوج بدلاً من أيقونة المتصفح
- 🎯 **تحسين:** تطبيق RTL على العنصر فقط بدلاً من الصفحة كاملة

### الإصدار 1.0.0
- 🎉 الإصدار الأول
- ⚠️ كان يحول الصفحة بأكملها

---

## 🐛 حل المشاكل | Troubleshooting

### المشكلة: لا يعمل الضغط المستمر
**الحل:**
1. تأكد من أن الإضافة مثبتة ومفعلة
2. أعد تحميل الصفحة (F5)
3. تأكد من الضغط لمدة نصف ثانية على الأقل
4. افتح الكونسول (F12) وتحقق من عدم وجود أخطاء

### المشكلة: لا يظهر المؤشر البصري
**الحل:**
- تحقق من أنك تضغط باستمرار لمدة كافية (500ms)
- افحص الكونسول - يجب أن ترى رسالة تأكيد

### المشكلة: بعض العناصر لا تتغير
**الحل:**
- بعض المواقع تستخدم CSS قوي جداً
- جرب عنصراً أكبر (مثل div بدلاً من span)

---

## 💬 الدعم | Support

### الإبلاغ عن مشاكل
إذا واجهت أي مشكلة، يمكنك:
- فتح issue على GitHub
- مراسلة المطور
- مراجعة الإضافة على متجر فايرفوكس

### طلب ميزات جديدة
نرحب باقتراحاتك! أخبرنا عن الميزات التي تود رؤيتها في الإصدارات القادمة.

---

## 📜 الترخيص | License

هذه الإضافة مجانية ومفتوحة المصدر.

This extension is free and open-source.

---

## 🙏 شكر خاص | Acknowledgments

شكراً لك على استخدام RTL Text! نأمل أن تجعل تجربة تصفحك أفضل.

Thank you for using RTL Text! We hope it makes your browsing experience better.

---

<p align="center">
  صُنع بـ ❤️ للمجتمع العربي والعالمي<br>
  Made with ❤️ for the Arabic-speaking community and the world
</p>

<p align="center">
  ⭐ إذا أعجبتك الإضافة، لا تنسَ تقييمها على متجر فايرفوكس!<br>
  ⭐ If you like this extension, don't forget to rate it on Firefox Add-ons!
</p>
