/**
 * RTL Text Extension - Ctrl Click
 * Version: 2.5.0
 * 
 * Toggle text direction (RTL/LTR) by Ctrl+Click on any element
 * تحويل اتجاه النص بالضغط على Ctrl + النقر
 */

// الاستماع للنقر مع مفتاح Ctrl (Ctrl + Click)
document.addEventListener('click', function (event) {
    // فقط عند الضغط على Ctrl
    if (!event.ctrlKey) return;

    const element = event.target;

    // التحقق من أن العنصر موجود
    if (!element) return;

    // منع السلوك الافتراضي ووقف انتشار الحدث
    event.preventDefault();
    event.stopPropagation();

    // الحصول على الاتجاه الحالي للعنصر
    const currentDirection = element.style.direction ||
        window.getComputedStyle(element).direction ||
        'ltr';

    // Toggle بين RTL و LTR
    if (currentDirection === 'rtl') {
        element.style.direction = 'ltr';
        element.style.textAlign = 'left';
        showIndicator('LTR ←');
    } else {
        element.style.direction = 'rtl';
        element.style.textAlign = 'right';
        showIndicator('RTL →');
    }
}, true);

/**
 * دالة لإظهار مؤشر بصري عند التغيير
 * @param {string} text - النص المعروض في المؤشر
 */
function showIndicator(text) {
    // إضافة الرسوم المتحركة إذا لم تكن موجودة
    if (!document.getElementById('rtl-indicator-style')) {
        const style = document.createElement('style');
        style.id = 'rtl-indicator-style';
        style.textContent = `
            @keyframes rtlFadeInOut {
                0% { opacity: 0; transform: translateY(-10px); }
                20% { opacity: 1; transform: translateY(0); }
                80% { opacity: 1; transform: translateY(0); }
                100% { opacity: 0; transform: translateY(-10px); }
            }
        `;
        document.head.appendChild(style);
    }

    // إنشاء عنصر المؤشر
    const indicator = document.createElement('div');
    indicator.textContent = text;
    indicator.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 10px 20px;
        border-radius: 5px;
        font-family: Arial, sans-serif;
        font-size: 14px;
        font-weight: bold;
        z-index: 999999;
        box-shadow: 0 2px 5px rgba(0,0,0,0.3);
        animation: rtlFadeInOut 1.5s ease-in-out;
        pointer-events: none;
    `;

    // إضافة المؤشر إلى الصفحة
    document.body.appendChild(indicator);

    // إزالة المؤشر بعد الرسوم المتحركة
    setTimeout(() => {
        if (indicator.parentNode) {
            indicator.remove();
        }
    }, 1500);
}
