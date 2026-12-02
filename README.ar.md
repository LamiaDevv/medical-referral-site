<div align="center">

# 🏥 إحالة | Medical Referral Site

**منصّة عربيّة لإحالة المرضى — واجهة أماميّة كاملة، من تصميم إلى نشر.**

[![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![pnpm](https://img.shields.io/badge/pnpm-workspace-F69220?style=for-the-badge&logo=pnpm&logoColor=white)](https://pnpm.io)
[![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)](#-الترخيص)

**🔗 الموقع المباشر:** `https://medical-referral-site.vercel.app`
**💻 الكود:** `https://github.com/LamiaDevv/medical-referral-site`

</div>

---

## 📖 عن المشروع

موقع **إحالة** هو منصّة عربيّة (RTL بالكامل) تربط المريض بالطبيب أو المركز الطبي المناسب.
المستخدم يصف احتياجه، ويساعده الموقع على اكتشاف التخصص المناسب، ثم يتواصل مع الفريق لطلب الإحالة.

المشروع **واجهة أماميّة مستقلّة بالكامل**: كل المحتوى معروض من داخل الكود، ولا يحتاج أي API أو سيرفر
عشان يشتغل. يعني تقدر ترفعه على أي استضافة ثابتة ويشتغل مباشرة.

---

## ✨ مميزات الموقع

| القسم | الوصف |
|---|---|
| 🎬 **Hero متحرّك** | ثلاث شرائح تتبدّل تلقائياً مع صور مختلفة لكل شريحة |
| 🔎 **بحث** | درج بحث يفتح من الهيدر ويربط مباشرة بالمقالات |
| 🩺 **الخدمات** | تشخيص سريع، حجز المواعيد، الإحالة الطارئة |
| 🧠 **دليل التخصصات** | القلب والشرايين، الأطفال، الجلدية، العيون، العظام، النساء والولادة |
| 👩‍⚕️ **لوحة الأطباء** | بطاقة طبيب مميّز مع حالة التوفّر وزر طلب إحالة |
| 📝 **المدوّنة** | ثلاث مقالات كاملة تفتح في نافذة منبثقة داخل الصفحة |
| 🧭 **دليل المريض** | ثلاث خطوات تشرح كيف يبدأ المستخدم طلب الإحالة |
| ❓ **الأسئلة الشائعة** | أكورديون قابل للفتح والإغلاق مع تنبيه للحالات الطارئة |
| 📩 **نموذج التواصل** | اسم + بريد + رسالة مع رسالة تأكيد بعد الإرسال |
| 📱 **متجاوب بالكامل** | يضبط نفسه على الجوال والتابلت والشاشات الكبيرة |

---

## 🛠️ التقنيات المستخدمة

<table>
  <tr>
    <td width="50%">

**الأساس**
- React 19
- TypeScript 5.9
- Vite 7

**التصميم**
- Tailwind CSS 4
- Radix UI
- shadcn/ui
- Framer Motion
- Lucide Icons

</td>
    <td width="50%">

**إدارة المشروع**
- pnpm workspaces
- TanStack Query
- wouter (توجيه خفيف)
- Zod

**النشر**
- Vercel
- GitHub

</td>
  </tr>
</table>

---

## 📂 هيكل المشروع

```text
medical-referral-site/
├── artifacts/
│   └── medical-referral-site/        ← الموقع نفسه
│       ├── index.html                ← صفحة HTML الأساسية
│       ├── vite.config.ts            ← إعداد Vite
│       ├── package.json
│       ├── public/                   ← الصور والأيقونة
│       │   ├── hero-consultation.jpg
│       │   ├── hero-care-team.jpg
│       │   ├── hero-family-care.jpg
│       │   ├── doctor-profile.jpg
│       │   └── favicon.svg
│       └── src/
│           ├── App.tsx               ← كل أقسام الموقع والمحتوى
│           ├── index.css             ← التصميم وألوان الهوية
│           ├── main.tsx              ← نقطة التشغيل
│           ├── pages/not-found.tsx
│           ├── hooks/
│           └── components/ui/        ← مكوّنات الواجهة الجاهزة
├── lib/
│   └── api-client-react/             ← حزمة مشتركة داخل مساحة العمل
├── .gitignore
├── vercel.json                       ← إعداد النشر على Vercel
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
└── README.md
```

**أهم ملفين لو تبي تغيّر شي بسرعة:**
- `src/App.tsx` — النصوص، الأقسام، المقالات، والخدمات.
- `src/index.css` — الألوان، الخطوط، والتنسيقات.

---

## 🚀 التشغيل محلياً

### المتطلبات
- **Node.js** 18 أو أحدث
- **pnpm** — لو ما عندك: `npm install -g pnpm`

### الخطوات

```sh
# 1) تثبيت الاعتماديات
pnpm install

# 2) تشغيل موقع التطوير
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/medical-referral-site run dev
```

افتح المتصفح على: **http://localhost:5173/**

### البناء للإنتاج

```sh
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/medical-referral-site run build
```

الملفات الجاهزة تطلع في: `artifacts/medical-referral-site/dist/public`

### فحص الأنواع (Typecheck)

```sh
pnpm run typecheck
```

---

## 🌐 النشر على Vercel

### الطريقة الأولى — من GitHub (الأفضل)
1. ارفع الكود على GitHub.
2. ادخل [vercel.com/new](https://vercel.com/new) واضغط **Import** على المستودع.
3. Vercel بيقرأ `vercel.json` تلقائياَ — لا تغيّر شي.
4. اضغط **Deploy** واستخدم الرابط اللي يطلع لك.

### الطريقة الثانية — بدون GitHub
1. ادخل [vercel.com/new](https://vercel.com/new).
2. اسحب مجلد المشروع وأفلته في الصفحة.
3. اضغط **Deploy**.

### الإعداد المستخدم (موجود في `vercel.json`)
```json
{
  "installCommand": "pnpm install",
  "buildCommand": "pnpm --filter @workspace/medical-referral-site run build",
  "outputDirectory": "artifacts/medical-referral-site/dist/public",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## ⚙️ متغيّرات البيئة

| المتغيّر | القيمة | الوظيفة |
|---|---|---|
| `PORT` | `5173` | منفذ تشغيل موقع التطوير |
| `BASE_PATH` | `/` | مسار الموقع الأساسي — لازم يكون `/` للنشر |

---

## ⚠️ ملاحظات مهمّة

- **نموذج التواصل أمامي فقط:** الرسائل ما تنحفظ ولا تنرسل لإيميل حقيقي. لو تبيها تشتغل فعلاَ،
  اربطها بخدمة زي Formspree أو EmailJS.
- **لا يوجد قاعدة بيانات:** كل المحتوى (المقالات، الأطباء، التخصصات) مكتوب داخل `App.tsx`.
- **المحتوى طبي عام:** الموقع لا يشخّص ولا يستبدل استشارة مختص، وهذا مكتوب للمستخدم داخل الصفحات.
- **لا ترفع** `node_modules` ولا `dist` — `.gitignore` يمنعهم تلقائياَ.

---

## 🗺️ تطويرات قادمة

- [ ] ربط نموذج التواصل بإيميل حقيقي
- [ ] لوحة تحكم لإضافة الأطباء والمقالات
- [ ] نظام حجز مواعيد فعلي
- [ ] نسخة إنجليزية من الموقع
- [ ] تحسينات SEO إضافية

---

## 🤝 المساهمة

أفكارك وملاحظاتك تفرحني. لو شفت تحسين أو خطأ، افتح **Issue** أو أرسل **Pull Request**.

1. `git checkout -b feature/اسم-الميزة`
2. عدّل واختبر محلياً
3. `git commit -m "وصف التعديل"`
4. `git push origin feature/اسم-الميزة`
5. افتح Pull Request

---

## 📄 الترخيص

هذا المشروع مرخّص برخصة **MIT** — تقدر تستخدمه وتطوّره بحريّة.

---

<div align="center">

## 👩‍💻 المطوّرة

**LAMIA ALSHAMMARI**

**GitHub:** [LamiaDevv](https://github.com/LamiaDevv)

صُمّم وبُرمج بكل اهتمام 🤍

</div>
