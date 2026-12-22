# مكوّن شريط العضويات Functivo

مكوّن مستقل لبطاقات أفقية متداخلة داخل إطار ثابت، مع قص المحتوى الزائد وسهمين على جانبي الإطار في منتصف ارتفاعه، وحركة تمرير انسيابية. يعمل بـ HTML وCSS وJavaScript فقط، دون مكتبات خارجية.

## الملفات

- `functivo-membership-carousel.css` — الألوان والتصميم والإطار والأسهم والحركة.
- `functivo-membership-carousel.js` — بناء البطاقات والتحكم في الحركة والتنقل والاتجاه.
- `membership-carousel.data.example.js` — شكل السجل وحقول توثيق الصورة.
- `membership-carousel.demo.html` — معاينة مستقلة للمكوّن.
- `REFERENCE-AR.md` — المرجع التفصيلي: التصميم، البيانات، الصور الحقيقية، الحقوق، التركيب، الأمان، الاختبار واستكشاف الأخطاء.

## موضع التركيب

داخل صفحة **العضويات**، بعد عنوان الصفحة ومقدمة قصيرة، وقبل فلاتر الأعضاء أو القائمة الكاملة. لا تضعه داخل نموذج التسجيل أو الدفع.

## الحد الأدنى للتركيب

أضف الحاوية:

```html
<div id="functivo-membership-carousel"></div>
```

حمّل الملفات مع تعديل المسارات بحسب موقعك:

```html
<link rel="stylesheet" href="/assets/css/functivo-membership-carousel.css">
<script src="/assets/js/functivo-membership-carousel.js" defer></script>
<script src="/assets/js/membership-carousel.data.js" defer></script>
<script src="/assets/js/membership-carousel.init.js" defer></script>
```

ثم مرر بيانات الأعضاء الحقيقية:

```js
window.functivoMembershipCarousel = new window.FunctivoMembershipCarousel({
  root: "#functivo-membership-carousel",
  items: window.FUNCTIVO_MEMBERSHIP_ITEMS || [],
  lang: document.documentElement.lang === "en" ? "en" : "ar",
  dir: document.documentElement.dir === "ltr" ? "ltr" : "rtl",
  showStatus: true
});
```

## الصور

لا تستخدم بيانات المثال على أنها بيانات إنتاجية أو حسابات حقيقية. استخدم صورًا حقيقية من ملفات الأعضاء المصرح بعرضها، أو صورًا رسمية/مرخصة مرتبطة بالمحتوى. لا تستخدم صور كتّاب CSS-Tricks على أنها صور أعضاء Functivo، ولا تستخدم رسومات مولّدة أو صورًا عشوائية بديلة. عند غياب صورة العضو أو فشل تحميلها، يعرض المكوّن الأحرف الأولى من اسمه.

احفظ مع الصورة مصدرها وترخيصها أو موافقة صاحبها وتاريخ التحقق منها. راجع `REFERENCE-AR.md` لمعرفة الحقول وخطوات التوصيل بالتفصيل.

## حقول العرض الرئيسية

`id`, `title`, `description`, `badge`, `date`, `memberName`, `memberLabel`, `avatar`, `href`.

الحقول `avatarSourceUrl`, `avatarCredit`, `avatarLicense`, `avatarVerifiedAt`, `avatarAlt` لتوثيق الصورة وإدارتها. لا تُستخدم بيانات أعضاء وهمية في الإنتاج.

## حدود الحزمة

الحزمة الحالية لا تتضمن صفحة عضويات الموقع الأصلي أو قاعدة بيانات الأعضاء أو صورهم؛ لذلك فهي تجهز المكوّن وطريقة ربطه، لكنها لا تدّعي اكتمال الدمج المباشر. يلزم توفير ملفات صفحة العضويات ومصدر بيانات الأعضاء لإتمام التوصيل الفعلي.
