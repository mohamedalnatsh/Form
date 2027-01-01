# قالب نموذج تسجيل

<div dir="ltr">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![Live Demo](https://img.shields.io/badge/Live%20Demo-2F855A?style=flat-square&logo=githubpages&logoColor=white)

</div>

🌐 [English](README.md)

قالب نموذج تسجيل في صفحة واحدة: بطاقة شفافة فوق صورة خلفية، مع مجموعة حقول منسّقة.

**[افتح النسخة الحية](https://mohamedalnatsh.github.io/Form/)**

---

## نظرة عامة

نقطة بداية لنموذج تسجيل أو ملف شخصي. الترميز يغطي الحقول التي تحتاجها معظم النماذج (اسم المستخدم، الاسم الكامل، العمر، البريد، كلمة المرور، الهاتف، العنوان، الدولة، ملاحظات)، وملف التنسيق يمنحها بطاقة زجاجية فوق صورة خلفية مع صورة شخصية دائرية.

## المميزات

- **مجموعة حقول كاملة**: اسم المستخدم، الاسم الكامل، العمر، البريد الإلكتروني، كلمة المرور، الهاتف، العنوان، الدولة، الملاحظات.
- **تخطيط بطاقة زجاجية** فوق صورة خلفية، مع صورة شخصية دائرية.
- **ملفان فقط**: `index.html` للبنية و`template.css` لكل ما هو بصري، فتغيير المظهر في ملف واحد.
- **سهل التوسيع**: أضف تحققاً أو خلفية بربط معالج إرسال النموذج.

## التقنيات المستخدمة

| المجال | التقنيات |
| :--- | :--- |
| البنية | HTML5 |
| التنسيق | CSS3 |
| الاستضافة | GitHub Pages |

## لقطات الشاشة

![معاينة النموذج](template_images/template_screen_shout.png)

## التشغيل والإعداد

لا خطوة بناء ولا مكتبات. استنسخ المستودع:

```bash
git clone https://github.com/mohamedalnatsh/Form.git
cd Form
```

افتح `index.html` مباشرة، أو شغّل سيرفراً محلياً:

```bash
python -m http.server 8000
```

ثم افتح <http://localhost:8000>.

## التخصيص

- **مسارات الصور** في `template.css` نسبية من جذر المشروع (`template_images/...`)؛ إن نقلت الملفات فحدّثها.
- **الحقول**: أضف أو احذف حقولاً في `index.html`؛ التنسيق يشمل `input` و`select` و`textarea` عبر `template.css`.
- **الألوان**: زر الإرسال هو `input[type="submit"]`، والبطاقة هي حاوية النموذج.
- **الخلفية والصورة الشخصية**: استبدل `template_images/background.jpg` و`template_images/profile.jpg`.
- **العربية**: أضف `dir="rtl"` و`lang="ar"` إلى وسم `<html>` فينقلب التخطيط.
- **التحقق والإرسال**: النموذج بلا معالج إرسال بعد؛ اربطه بنقطة نهاية عندك.

## هيكل المشروع

```text
Form/
├── index.html          # نموذج التسجيل
├── template.css        # تنسيق البطاقة والخلفية والحقول
└── template_images/
    ├── background.jpg
    ├── profile.jpg
    └── template_screen_shout.png
```

## المؤلف

**محمد عبد النبي (النتشة)**، مطوّر واجهات أمامية وبرمجيات.

- GitHub: [@mohamedalnatsh](https://github.com/mohamedalnatsh)
- الموقع الشخصي: [mohamedalnatsh.github.io/portfolio](https://mohamedalnatsh.github.io/portfolio/)
- البريد: [mohamed.alnatsh@gmail.com](mailto:mohamed.alnatsh@gmail.com)

## الترخيص

المستودع لا يحتوي على ملف ترخيص. راجع المؤلف قبل إعادة استخدام الكود.
