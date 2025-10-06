# 🚀 تطبيق الدردشة — Kamal

مرحبًا! هذا المستودع يحتوي على تطبيق دردشة عملي وجذاب مبني بـ React في الواجهة و Node/Express + MongoDB في الخلفية. تم تصميمه وتطويره بشكل احترافي من قبل **Kamal** — مصمم ومطور الموقع ✨

---

## 🎯 لمحة سريعة
- واجهة تفاعلية لرسائل فورية.
- تسجيل/دخول المستخدمين.
- اختيار صورة شخصية (Avatar) مُولّدة محليًا (SVG) لتجنّب مشكلات CORS.
- تبادل الرسائل عبر REST + WebSocket (socket.io).

## 🧰 التقنيات المستخدمة
- واجهة: React, react-router, styled-components, axios
- خلفية: Node.js, Express, mongoose, socket.io
- قاعدة بيانات: MongoDB

---

## 📦 متطلبات قبل التشغيل
- Node.js (v14+ مُستحسن).
- npm
- MongoDB شغّال محليًا أو URI جاهز.
- (اختياري) Docker إذا رغبت بتشغيل الحاويات.

## 🔌 API Endpoints مهمة
- `GET /ping` — اختبار الصحة
- `POST /api/auth/register` — تسجيل
- `POST /api/auth/login` — تسجيل دخول
- `GET /api/auth/allusers/:id` — جلب المستخدمين
- `POST /api/auth/setavatar/:id` — تعيين صورة الملف الشخصي
- `POST /api/messages/addmsg` — إضافة رسالة
- `POST /api/messages/getmsg` — جلب المحادثة
- `GET /api/avatar/:seed` — مولّد أو بروكسي لأفاتار بصيغة SVG (يعمل محليًا)

> ملاحظة: تم توفير مولد SVG محلي للأفاتارات داخل `server/routes/avatar.js` لتجنّب أخطاء CORS أو رفض الطلبات من خدمات طرف ثالث.

## 🛠️ عرض المشكلات الذي واجهتني وطريقة حلها
-  ظهرت رسالة `EADDRINUSE: address already in use :::5000` — يعني المنفذ 5000 مستخدم بالفعل. قمت بتحرير المنفذ بهذه الأوامر (PowerShell):
```powershell
netstat -ano | findstr :5000
Stop-Process -Id <PID> -Force
```
-  حصل خطأ عند الاتصال بـ MongoDB: تأكد من أن خدمة MongoDB تعمل .
-  ظهرت مشكلة تحميل الأفاتارات CORS: تأكد أن الخادم يعمل لأن الواجهة تجلب الأفاتارات من `GET /api/avatar/:seed`.

## ✅ تطوير واختبار
- عند تعديل ملفات الخادم، nodemon يعيد التشغيل تلقائيًا (إن تم تثبيته).
- لعمل build للواجهة:
```powershell
cd public
npm run build
```

## 🤝 المساهمة
مرحب بأي مساهمة: افتح Issue أو قدم Pull Request. لو عندك ميزة تصميمية أو تحسين للأداء — سأكون سعيدًا بالمراجعة.

---

## 📬 تواصل
- المطور/المصمم: **Kamal**
- البريد الإلكتروني: [aboshadykemo@gmail.com](mailto:aboshadykemo@gmail.com)
- GitHub: [@Kamal ABO-Shady](https://github.com/KamalABO)
- Watsapp: [Kamal ABO-Shady](https://wa.me/201017232631)

---

شكراً لاستخدامك المشروع — أتمنى لك تجربة تطوير ممتعة! ✨
