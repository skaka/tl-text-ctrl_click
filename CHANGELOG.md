# سجل التغييرات | Changelog

All notable changes to the RTL Text extension will be documented in this file.

---

## [2.5.0] - 2025-12-14

### ✨ الإصدار النهائي | Final Release

- **آلية Ctrl+Click** - طريقة بسيطة وموثوقة لتحويل اتجاه النص
  - Simple and reliable Ctrl+Click method for toggling text direction

### 🧹 Code Cleanup | تنظيف الكود

- إزالة رسائل التصحيح (console.log)
- إزالة التأثير البصري عند المرور على العناصر
- تحسين بنية الكود وإضافة JSDoc

### 🚀 How to Use | كيفية الاستخدام

- **Ctrl + انقر** على أي عنصر نصي لتبديل الاتجاه
  - **Ctrl + Click** on any text element to toggle direction

---

## [2.0.0] - 2025-11-22

### ✨ Added | إضافات جديدة

- **نظام النقر المزدوج الجديد** - تحويل اتجاه النص بالنقر المزدوج على العنصر
  - New double-click system for toggling text direction
  
- **مؤشرات بصرية** - رسائل تأكيد جميلة عند كل تغيير
  - Visual indicators with smooth animations
  
- **Content Script** - سكريبت يعمل تلقائياً على جميع الصفحات
  - Automatic content script running on all pages
  
- **دعم جميع أنواع العناصر** - p, div, span, input, textarea, وغيرها
  - Support for all element types
  
- **رسوم متحركة سلسة** - تأثيرات Fade In/Out لطيفة
  - Smooth fade in/out animations

### 🔄 Changed | تغييرات

- **آلية التفعيل** - من النقر على أيقونة المتصفح إلى النقر المزدوج
  - Activation method changed from browser icon to double-click
  
- **نطاق التأثير** - من الصفحة كاملة إلى العنصر المحدد فقط
  - Scope changed from entire page to selected element only
  
- **اسم الإضافة** - من "RTL Text" إلى "RTL Text - Double Click"
  - Extension name updated to reflect new functionality
  
- **رقم الإصدار** - تحديث إلى 2.0.0
  - Version bumped to 2.0.0

### 🗑️ Removed | إزالات

- **Browser Action** - إزالة أيقونة شريط الأدوات (لم تعد مطلوبة)
  - Removed toolbar icon (no longer needed)
  
- **Background Script** - حذف background.js
  - Deleted background.js file
  
- **Storage Permission** - إزالة صلاحية التخزين (لم تعد مطلوبة)
  - Removed storage permission (no longer needed)
  
- **ActiveTab Permission** - إزالة صلاحية activeTab
  - Removed activeTab permission
  
- **Scripting Permission** - إزالة صلاحية scripting
  - Removed scripting permission

### ⚡ Performance | الأداء

- **حجم أقل** - الإضافة الآن < 5KB (كانت ~8KB)
  - Smaller size: now < 5KB (was ~8KB)
  
- **أسرع** - بدون background script = أداء أفضل
  - Faster: no background script = better performance
  
- **استهلاك أقل للذاكرة** - لا حاجة لحفظ الحالة
  - Lower memory usage: no state persistence needed

### 🔒 Security | الأمان

- **بدون صلاحيات** - الإضافة الآن لا تطلب أي صلاحيات!
  - Zero permissions required!
  
- **خصوصية أفضل** - لا وصول إلى أي بيانات
  - Better privacy: no data access

### 📝 Documentation | التوثيق

- إضافة `README.md` شامل بالعربية والإنجليزية
  - Added comprehensive bilingual README
  
- إضافة `USER_GUIDE.md` - دليل المستخدم المفصل
  - Added detailed user guide
  
- إضافة `STORE_DESCRIPTION.md` - وصف متجر فايرفوكس
  - Added Firefox store description
  
- إضافة `CHANGELOG.md` - هذا الملف
  - Added this changelog file

---

## [1.0.0] - 2025-11-21

### ✨ Initial Release | الإصدار الأول

- **الميزة الأساسية** - تحويل الصفحة كاملة من LTR إلى RTL
  - Basic feature: toggle entire page between LTR and RTL
  
- **أيقونة المتصفح** - النقر على الأيقونة لتفعيل RTL
  - Browser icon: click to activate RTL
  
- **حفظ الحالة** - تخزين حالة كل صفحة في storage
  - State persistence: save state for each page
  
- **استرجاع تلقائي** - استعادة الحالة عند إعادة تحميل الصفحة
  - Automatic restoration: restore state on page reload

### ⚠️ Known Issues | مشاكل معروفة

- المستخدمون يفضلون تحويل عنصر محدد بدلاً من الصفحة كاملة
  - Users prefer transforming specific elements instead of entire page
  
- النقر على الأيقونة أقل سهولة من التفاعل المباشر
  - Clicking icon is less convenient than direct interaction

---

## المخطط المستقبلي | Future Roadmap

### النسخة 2.1.0 (المخطط لها)

- [ ] **اختصارات لوحة المفاتيح** - Ctrl+Shift+R للتبديل
  - Keyboard shortcuts for toggling
  
- [ ] **قائمة سياق** - خيار النقر بالزر الأيمن
  - Context menu option
  
- [ ] **حفظ التفضيلات** - حفظ التخصيصات (اللون، المدة، إلخ)
  - Save user preferences
  
- [ ] **أيقونات ديناميكية** - أيقونات مختلفة لـ RTL و LTR
  - Dynamic icons for RTL/LTR states

### النسخة 2.2.0 (أفكار)

- [ ] **Popup واجهة** - نافذة منبثقة للإعدادات المتقدمة
  - Popup interface for advanced settings
  
- [ ] **قائمة استثناءات** - مواقع لا تطبق عليها RTL
  - Exclusion list for certain websites
  
- [ ] **وضع تلقائي** - تطبيق RTL تلقائياً على مواقع معينة
  - Auto-mode for specific websites
  
- [ ] **ثيمات ألوان** - خيارات ألوان مختلفة للمؤشر
  - Color themes for visual indicator

### النسخة 3.0.0 (رؤية طويلة المدى)

- [ ] **دعم Chrome** - نشر الإضافة على متجر Chrome
  - Chrome support and Chrome Web Store release
  
- [ ] **دعم Edge** - نشر على متجر Microsoft Edge
  - Edge support and Microsoft Edge Add-ons release
  
- [ ] **مزامنة السحابة** - مزامنة الإعدادات عبر الأجهزة
  - Cloud sync for settings across devices
  
- [ ] **تحليلات مجهولة** - فهم كيفية استخدام الإضافة (اختياري)
  - Anonymous analytics to understand usage (opt-in)

---

## الإصدارات التجريبية | Beta Versions

### [2.0.0-beta.2] - 2025-11-22
- إصلاح: المؤشر البصري كان يظهر خلف بعض العناصر
- تحسين: سرعة استجابة النقر المزدوج

### [2.0.0-beta.1] - 2025-11-22
- أول إصدار تجريبي للنسخة 2.0
- اختبار نظام النقر المزدوج

---

## التنسيق | Format

هذا السجل يتبع معيار [Keep a Changelog](https://keepachangelog.com/ar/1.0.0/)
ونظام الإصدارات يتبع [Semantic Versioning](https://semver.org/lang/ar/).

This changelog follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](https://semver.org/).

---

## أنواع التغييرات | Types of Changes

- **Added** (إضافات) - للميزات الجديدة
- **Changed** (تغييرات) - للتغييرات في الميزات الموجودة
- **Deprecated** (مهملات) - للميزات التي ستحذف قريباً
- **Removed** (إزالات) - للميزات المحذوفة
- **Fixed** (إصلاحات) - لإصلاح الأخطاء
- **Security** (أمان) - للتحديثات الأمنية

---

<p align="center">
  📝 آخر تحديث: 2025-11-22
</p>
