# مدونة عدسة (Adasa Blog)

مشروع React + React Router لمدونة تصوير فوتوغرافي. الداتا من ملف JSON محلي (`src/data/posts.json`) بدون APIs.

## التشغيل

```bash
npm install
npm run dev
```

## الصفحات (Routes)

| المسار | الصفحة |
| --- | --- |
| `/` | الرئيسية |
| `/blog` | المدونة (بحث + فلترة بالتصنيف + Pagination + Grid/List) |
| `/blog/:slug` | تفاصيل التدوينة |
| `/about` | من نحن |
| `/terms` | شروط الاستخدام |
| `/privacy` | سياسة الخصوصية |
| `*` | 404 |

## هيكل المشروع

```
src/
  components/  Layout, Navbar, Footer, PostCard, Pagination
  pages/       Home, Blog, BlogDetails, About, Terms, Privacy, NotFound
  data/        posts.json
```
