// دالة تبديل اللغة بين العربية والإنجليزية
function switchLanguage(lang) {
    // إخفاء جميع العناصر التي تحتوي على سمة data-lang
    document.querySelectorAll('[data-lang]').forEach(element => {
        element.style.display = 'none';
    });

    // إظهار العناصر المطابقة للغة المحددة فقط
    document.querySelectorAll(`[data-lang="${lang}"]`).forEach(element => {
        element.style.display = 'block';
    });

    // تغيير اتجاه الصفحة حسب اللغة المختارة
    if (lang === 'ar') {
        document.body.setAttribute('dir', 'rtl'); // من اليمين لليسار للعربية
    } else {
        document.body.setAttribute('dir', 'ltr'); // من اليسار لليمين للإنجليزية
    }
}

// دالة تبديل اللغة بين العربية والإنجليزية
function toggleExtraInfo() {
    const extraInfoContent = document.getElementById('extraInfoContent');
    if (extraInfoContent.style.display === 'none' || extraInfoContent.style.display === '') {
        extraInfoContent.style.display = 'block';
    } else {
        extraInfoContent.style.display = 'none';
    }
}

// إضافة حدث النقر على زر تبديل اللغة
document.getElementById('lang-toggle').addEventListener('click', function() {
    // تحديد اللغة الحالية من خلال اتجاه الصفحة
    const currentLang = document.body.getAttribute('dir') === 'rtl' ? 'ar' : 'en';
    const newLang = currentLang === 'en' ? 'ar' : 'en';
    
    // تحديث نص الزر
    this.querySelector('.lang-text').textContent = newLang.toUpperCase();
    
    // تبديل اللغة
    switchLanguage(newLang);
});

// تعيين اللغة الإنجليزية كلغة افتراضية عند تحميل الصفحة
switchLanguage('en');

// إضافة خاصية التمرير السلس للروابط في القائمة
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault(); // منع السلوك الافتراضي للرابط
        const sectionId = this.getAttribute('href');
        const section = document.querySelector(sectionId);
        
        // التمرير السلس إلى القسم المحدد مع مراعاة ارتفاع الهيدر
        window.scrollTo({
            top: section.offsetTop - 70,
            behavior: 'smooth'
        });
    });
});

// إضافة تأثيرات حركية للأقسام عند الظهور
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show'); // إضافة صنف 'show' عند ظهور القسم
        }
    });
}, { threshold: 0.1 }); // تحديد نسبة الظهور المطلوبة

// تطبيق المراقب على جميع الأقسام
document.querySelectorAll('section').forEach((section) => {
    section.classList.add('hidden');
    observer.observe(section);
});

// إضافة حالة نشطة للروابط في القائمة حسب القسم المعروض
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a');

// مراقبة حدث التمرير لتحديث حالة الروابط
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    // تحديث حالة الروابط في القائمة
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});