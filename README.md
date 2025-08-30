# 🚀 پلتفرم وبلاگ تعاملی (Interactive Blog Platform)

یک پلتفرم وبلاگ مدرن و تعاملی با استفاده از تکنولوژی‌های به‌روز وب، شامل سیستم احراز هویت، مدیریت پست‌ها، نظرات، لایک‌ها و رابط کاربری زیبا.

## ✨ ویژگی‌های کلیدی

- 🔐 **سیستم احراز هویت کامل** با NextAuth.js
- 📝 **مدیریت پست‌ها** با قابلیت ایجاد، ویرایش و حذف
- 💬 **سیستم نظرات** تعاملی
- ❤️ **سیستم لایک** برای پست‌ها
- 🎨 **رابط کاربری مدرن** با Tailwind CSS
- 🌙 **حالت تاریک/روشن** 
- 📱 **طراحی Responsive** برای تمام دستگاه‌ها
- 🔍 **جستجوی پیشرفته** در پست‌ها
- 📊 **داشبورد مدیریتی** برای کاربران
- 🚀 **عملکرد بهینه** با Next.js 15

## 🛠️ تکنولوژی‌های استفاده شده

### Frontend
- **Next.js 15** - فریم‌ورک React با App Router
- **React 19** - کتابخانه UI با ویژگی‌های جدید
- **TypeScript 5** - زبان برنامه‌نویسی Type Safe
- **Tailwind CSS 3** - فریم‌ورک CSS Utility-First

### Backend
- **Next.js API Routes** - API endpoints داخلی
- **NextAuth.js** - سیستم احراز هویت
- **Prisma ORM** - ORM مدرن برای TypeScript
- **PostgreSQL** - پایگاه داده رابطه‌ای

### Development Tools
- **ESLint** - بررسی کیفیت کد
- **Turbopack** - Bundler سریع
- **Prisma Studio** - مدیریت بصری پایگاه داده

## 📋 پیش‌نیازها

قبل از شروع، مطمئن شوید که موارد زیر روی سیستم شما نصب شده:

- **Node.js** (نسخه 18.17 یا بالاتر)
- **npm** یا **yarn** یا **pnpm**
- **PostgreSQL** (نسخه 12 یا بالاتر)
- **Git**

### نصب Node.js

#### Ubuntu/Debian:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### macOS (با Homebrew):
```bash
brew install node
```

#### Windows:
از [وب‌سایت رسمی Node.js](https://nodejs.org/) دانلود و نصب کنید.

### نصب PostgreSQL

#### Ubuntu/Debian:
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

#### macOS (با Homebrew):
```bash
brew install postgresql
brew services start postgresql
```

#### Windows:
از [وب‌سایت رسمی PostgreSQL](https://www.postgresql.org/download/windows/) دانلود و نصب کنید.

## 🚀 راه‌اندازی پروژه

### 1. کلون کردن پروژه

```bash
git clone <repository-url>
cd interactive-blog-platform
```

### 2. نصب وابستگی‌ها

```bash
npm install
```

### 3. تنظیم متغیرهای محیطی

فایل `.env.local` را در ریشه پروژه ایجاد کنید:

```bash
touch .env.local
```

محتوای زیر را در فایل قرار دهید:

```env
# Database Configuration
DATABASE_URL="postgresql://username:password@localhost:5432/blogdb"

# NextAuth Configuration
NEXTAUTH_SECRET="your-super-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# Optional: Email Configuration (if using email provider)
# EMAIL_SERVER_HOST="smtp.gmail.com"
# EMAIL_SERVER_PORT=587
# EMAIL_SERVER_USER="your-email@gmail.com"
# EMAIL_SERVER_PASSWORD="your-app-password"
```

**نکات مهم:**
- `username` و `password` را با اطلاعات PostgreSQL خود جایگزین کنید
- `NEXTAUTH_SECRET` را با یک کلید تصادفی و امن جایگزین کنید
- `blogdb` نام پایگاه داده است که بعداً ایجاد خواهیم کرد

### 4. ایجاد پایگاه داده PostgreSQL

#### ورود به PostgreSQL:
```bash
sudo -u postgres psql
```

#### ایجاد کاربر و پایگاه داده:
```sql
CREATE USER bloguser WITH PASSWORD 'your_password';
CREATE DATABASE blogdb OWNER bloguser;
GRANT ALL PRIVILEGES ON DATABASE blogdb TO bloguser;
\q
```

#### یا با استفاده از psql:
```bash
psql -U postgres -h localhost
```

### 5. راه‌اندازی Prisma

#### تولید Prisma Client:
```bash
npx prisma generate
```

#### اعمال Schema به پایگاه داده:
```bash
npx prisma db push
```

#### پر کردن پایگاه داده با داده‌های نمونه:
```bash
npm run db:seed
```

### 6. اجرای پروژه

#### حالت توسعه:
```bash
npm run dev
```

پروژه در `http://localhost:3000` اجرا می‌شود.

#### حالت Production:
```bash
npm run build
npm start
```

## 📁 ساختار پروژه

```
interactive-blog-platform/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API Routes
│   │   ├── auth/              # صفحات احراز هویت
│   │   ├── dashboard/         # داشبورد کاربر
│   │   ├── posts/             # صفحات پست‌ها
│   │   ├── profile/           # پروفایل کاربر
│   │   ├── tech/              # صفحه تکنولوژی‌ها
│   │   └── layout.tsx         # Layout اصلی
│   ├── components/             # کامپوننت‌های React
│   │   ├── layout/            # کامپوننت‌های Layout
│   │   └── ui/                # کامپوننت‌های UI
│   ├── lib/                    # کتابخانه‌ها و تنظیمات
│   ├── hooks/                  # Custom Hooks
│   └── types/                  # TypeScript Types
├── prisma/                     # Prisma Schema و Migrations
├── public/                     # فایل‌های استاتیک
└── package.json                # وابستگی‌ها و Scripts
```

## 🗄️ مدیریت پایگاه داده

### Prisma Studio

برای مشاهده و مدیریت بصری پایگاه داده:

```bash
npm run db:studio
```

Prisma Studio در `http://localhost:5555` باز می‌شود.

### دستورات مفید Prisma

```bash
# مشاهده وضعیت پایگاه داده
npx prisma db pull

# ایجاد Migration جدید
npx prisma migrate dev --name migration_name

# بازنشانی پایگاه داده
npx prisma migrate reset

# مشاهده Schema
npx prisma format
```

## 🔧 Scripts مفید

```bash
# توسعه
npm run dev              # سرور توسعه
npm run build            # ساخت نسخه Production
npm run start            # اجرای نسخه Production
npm run lint             # بررسی کیفیت کد

# پایگاه داده
npm run db:generate      # تولید Prisma Client
npm run db:push         # اعمال Schema
npm run db:studio       # باز کردن Prisma Studio
npm run db:seed         # پر کردن با داده‌های نمونه
```

## 🌐 دسترسی به صفحات

- **صفحه اصلی**: `/`
- **پست‌ها**: `/posts`
- **ایجاد پست**: `/create`
- **داشبورد**: `/dashboard`
- **پروفایل**: `/profile`
- **تکنولوژی‌ها**: `/tech`
- **راهنما**: `/guide`
- **درباره ما**: `/about`
- **ورود**: `/auth/signin`
- **ثبت نام**: `/auth/signup`

## 🔐 سیستم احراز هویت

### Providers پشتیبانی شده:
- **Credentials** (ایمیل/رمز عبور)
- **Google** (قابل اضافه کردن)
- **GitHub** (قابل اضافه کردن)

### تنظیم Provider های اضافی:

در فایل `src/lib/auth.ts`:

```typescript
import GoogleProvider from "next-auth/providers/google"
import GitHubProvider from "next-auth/providers/github"

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      // تنظیمات موجود
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    }),
  ],
  // سایر تنظیمات
}
```

## 🎨 سفارشی‌سازی

### تغییر رنگ‌ها

فایل `tailwind.config.js` را ویرایش کنید:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        },
        // سایر رنگ‌ها
      }
    }
  }
}
```

### تغییر فونت

در فایل `src/app/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700&display=swap');

body {
  font-family: 'Vazirmatn', sans-serif;
}
```

## 🚀 Deployment

### Vercel (توصیه شده)

1. پروژه را به GitHub push کنید
2. در [Vercel](https://vercel.com) ثبت نام کنید
3. پروژه را import کنید
4. متغیرهای محیطی را تنظیم کنید
5. Deploy کنید

### سایر پلتفرم‌ها

- **Netlify**: با Next.js سازگار است
- **Railway**: برای Backend و Database
- **Supabase**: جایگزین PostgreSQL

## 🐛 رفع مشکلات رایج

### خطای Database Connection

```bash
# بررسی وضعیت PostgreSQL
sudo systemctl status postgresql

# راه‌اندازی مجدد
sudo systemctl restart postgresql
```

### خطای Prisma

```bash
# پاک کردن cache
rm -rf node_modules/.prisma

# نصب مجدد
npm install

# تولید مجدد Client
npx prisma generate
```

### خطای Port در حال استفاده

```bash
# یافتن Process
lsof -i :3000

# کشتن Process
kill -9 <PID>
```

### خطای TypeScript

```bash
# پاک کردن cache
rm -rf .next

# بررسی Types
npx tsc --noEmit
```

## 📚 منابع مفید

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth.js Documentation](https://next-auth.js.org)

## 🤝 مشارکت

1. پروژه را Fork کنید
2. یک Branch جدید ایجاد کنید (`git checkout -b feature/amazing-feature`)
3. تغییرات را Commit کنید (`git commit -m 'Add amazing feature'`)
4. Branch را Push کنید (`git push origin feature/amazing-feature`)
5. Pull Request ایجاد کنید

## 📄 لایسنس

این پروژه تحت لایسنس MIT منتشر شده است. برای جزئیات بیشتر فایل `LICENSE` را مطالعه کنید.

## 📞 پشتیبانی

اگر با مشکلی مواجه شدید:

- **Issue** در GitHub ایجاد کنید
- **Email**: farhanmohammadi045@gmail.com
- **Phone**: +98 921 986 1953

## 🙏 تشکر

از تمام افرادی که در توسعه این پروژه مشارکت داشته‌اند تشکر می‌کنیم.

---

**نکته**: این پروژه برای اهداف آموزشی و توسعه‌دهی ایجاد شده است. برای استفاده در محیط Production، حتماً تنظیمات امنیتی را بررسی و بهینه کنید.

**آخرین به‌روزرسانی**: دسامبر 2024
