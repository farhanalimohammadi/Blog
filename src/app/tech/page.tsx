import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { 
  Code2, 
  Database, 
  Globe, 
  Shield, 
  Palette, 
  Zap, 
  Layers,
  ArrowLeft,
  ExternalLink
} from 'lucide-react'

export default function TechPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Code2 className="w-12 h-12 text-blue-600 dark:text-blue-400 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              تکنولوژی‌های پروژه
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            بررسی جامع تکنولوژی‌های استفاده شده در پلتفرم وبلاگ تعاملی
          </p>
        </div>

        {/* Back Button */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              بازگشت به صفحه اصلی
            </Button>
          </Link>
        </div>

        {/* Frontend Technologies */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 flex items-center">
            <Globe className="w-8 h-8 text-green-600 mr-3" />
            تکنولوژی‌های Frontend
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Next.js */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center font-bold">
                    N
                  </div>
                  Next.js 15
                </CardTitle>
                <CardDescription>
                  فریم‌ورک React برای تولید اپلیکیشن‌های وب با قابلیت SSR و SSG
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">ویژگی‌های کلیدی:</h4>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                    <li>• Server-Side Rendering (SSR)</li>
                    <li>• Static Site Generation (SSG)</li>
                    <li>• App Router با قابلیت‌های جدید</li>
                    <li>• API Routes داخلی</li>
                    <li>• بهینه‌سازی خودکار تصاویر</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">مثال در پروژه:</h4>
                  <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                    <code className="text-sm text-gray-800 dark:text-gray-200">
                      {`// app/posts/[id]/page.tsx
export default async function PostPage({ params }: { params: { id: string } }) {
  const post = await getPost(params.id);
  return <PostDetail post={post} />;
}`}
                    </code>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Badge variant="secondary">React 19</Badge>
                  <Badge variant="secondary">TypeScript</Badge>
                  <Badge variant="secondary">App Router</Badge>
                </div>
              </CardContent>
            </Card>

            {/* React */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold">
                    R
                  </div>
                  React 19
                </CardTitle>
                <CardDescription>
                  کتابخانه JavaScript برای ساخت رابط‌های کاربری تعاملی
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">ویژگی‌های جدید:</h4>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                    <li>• Hooks پیشرفته</li>
                    <li>• Concurrent Features</li>
                    <li>• Suspense برای Data Fetching</li>
                    <li>• Server Components</li>
                    <li>• بهینه‌سازی عملکرد</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">مثال در پروژه:</h4>
                  <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                    <code className="text-sm text-gray-800 dark:text-gray-200">
                      {`// components/PostCard.tsx
export default function PostCard({ post }: { post: Post }) {
  const [isLiked, setIsLiked] = useState(false);
  
  return (
    <Card className="hover:shadow-lg transition-all">
      <CardHeader>
        <CardTitle>{post.title}</CardTitle>
        <CardDescription>{post.excerpt}</CardDescription>
      </CardHeader>
    </Card>
  );
}`}
                    </code>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Badge variant="secondary">Hooks</Badge>
                  <Badge variant="secondary">Components</Badge>
                  <Badge variant="secondary">JSX</Badge>
                </div>
              </CardContent>
            </Card>

            {/* TypeScript */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-700 text-white rounded-lg flex items-center justify-center font-bold">
                    TS
                  </div>
                  TypeScript 5
                </CardTitle>
                <CardDescription>
                  زبان برنامه‌نویسی با قابلیت Type Safety برای JavaScript
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">مزایا:</h4>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                    <li>• Type Safety در زمان توسعه</li>
                    <li>• IntelliSense پیشرفته</li>
                    <li>• تشخیص خطاهای احتمالی</li>
                    <li>• کد تمیزتر و قابل نگهداری</li>
                    <li>• پشتیبانی از Generics</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">مثال در پروژه:</h4>
                  <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                    <code className="text-sm text-gray-800 dark:text-gray-200">
                      {`// types/next-auth.d.ts
interface Post {
  id: string;
  title: string;
  content: string;
  authorId: string;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface User {
  id: string;
  email: string;
  name: string;
  posts: Post[];
}`}
                    </code>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Badge variant="secondary">Type Safety</Badge>
                  <Badge variant="secondary">Interfaces</Badge>
                  <Badge variant="secondary">Generics</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Tailwind CSS */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-cyan-500 text-white rounded-lg flex items-center justify-center font-bold">
                    T
                  </div>
                  Tailwind CSS 3
                </CardTitle>
                <CardDescription>
                  فریم‌ورک CSS Utility-First برای طراحی سریع و responsive
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">ویژگی‌ها:</h4>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                    <li>• Utility Classes آماده</li>
                    <li>• Responsive Design</li>
                    <li>• Dark Mode Support</li>
                    <li>• Custom Components</li>
                    <li>• JIT Compiler</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">مثال در پروژه:</h4>
                  <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                    <code className="text-sm text-gray-800 dark:text-gray-200">
                      {`// Responsive Card Design
<Card className="
  w-full 
  md:w-96 
  lg:w-[500px] 
  p-6 
  bg-white 
  dark:bg-gray-800 
  rounded-xl 
  shadow-lg 
  hover:shadow-xl 
  transition-all 
  duration-300
">
  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
    عنوان کارت
  </h2>
</Card>`}
                    </code>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Badge variant="secondary">Utility-First</Badge>
                  <Badge variant="secondary">Responsive</Badge>
                  <Badge variant="secondary">Dark Mode</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Backend Technologies */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 flex items-center">
            <Database className="w-8 h-8 text-purple-600 mr-3" />
            تکنولوژی‌های Backend
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Prisma */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-800 text-white rounded-lg flex items-center justify-center font-bold">
                    P
                  </div>
                  Prisma ORM
                </CardTitle>
                <CardDescription>
                  ORM مدرن برای Node.js و TypeScript با قابلیت Type Safety
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">قابلیت‌ها:</h4>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                    <li>• Type-Safe Database Queries</li>
                    <li>• Auto-generated Types</li>
                    <li>• Database Migrations</li>
                    <li>• Prisma Studio برای مدیریت</li>
                    <li>• Support برای PostgreSQL, MySQL, SQLite</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">مثال Schema:</h4>
                  <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                    <code className="text-sm text-gray-800 dark:text-gray-200">
                      {`// prisma/schema.prisma
model Post {
  id        String   @id @default(cuid())
  title     String
  content   String
  published Boolean  @default(false)
  author    User     @relation(fields: [authorId], references: [id])
  authorId  String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model User {
  id    String @id @default(cuid())
  email String @unique
  name  String?
  posts Post[]
}`}
                    </code>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Badge variant="secondary">ORM</Badge>
                  <Badge variant="secondary">Type Safety</Badge>
                  <Badge variant="secondary">Migrations</Badge>
                </div>
              </CardContent>
            </Card>

            {/* NextAuth.js */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-600 text-white rounded-lg flex items-center justify-center font-bold">
                    A
                  </div>
                  NextAuth.js
                </CardTitle>
                <CardDescription>
                  راه‌حل کامل احراز هویت برای Next.js با پشتیبانی از多种 providers
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">ویژگی‌ها:</h4>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                    <li>• Multiple Authentication Providers</li>
                    <li>• JWT و Database Sessions</li>
                    <li>• TypeScript Support</li>
                    <li>• Middleware Integration</li>
                    <li>• Callbacks و Events</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">مثال Configuration:</h4>
                  <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                    <code className="text-sm text-gray-800 dark:text-gray-200">
                      {`// lib/auth.ts
export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // احراز هویت کاربر
        const user = await validateUser(credentials);
        return user;
      }
    })
  ],
  session: { strategy: "jwt" },
  pages: { signIn: "/auth/signin" }
};`}
                    </code>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Badge variant="secondary">Authentication</Badge>
                  <Badge variant="secondary">JWT</Badge>
                  <Badge variant="secondary">Providers</Badge>
                </div>
              </CardContent>
            </Card>

            {/* API Routes */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-600 text-white rounded-lg flex items-center justify-center font-bold">
                    API
                  </div>
                  Next.js API Routes
                </CardTitle>
                <CardDescription>
                  API endpoints داخلی Next.js برای backend logic
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">قابلیت‌ها:</h4>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                    <li>• RESTful API Endpoints</li>
                    <li>• Dynamic Routes</li>
                    <li>• Middleware Support</li>
                    <li>• TypeScript Integration</li>
                    <li>• Built-in Error Handling</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">مثال API Route:</h4>
                  <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                    <code className="text-sm text-gray-800 dark:text-gray-200">
                      {`// app/api/posts/route.ts
export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      include: { author: true },
      orderBy: { createdAt: 'desc' }
    });
    return Response.json(posts);
  } catch (error) {
    return Response.json(
      { error: 'خطا در دریافت پست‌ها' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  const post = await prisma.post.create({
    data: { ...body, authorId: body.authorId }
  });
  return Response.json(post);
}`}
                    </code>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Badge variant="secondary">REST API</Badge>
                  <Badge variant="secondary">Dynamic Routes</Badge>
                  <Badge variant="secondary">TypeScript</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Database */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 text-white rounded-lg flex items-center justify-center font-bold">
                    DB
                  </div>
                  Database Design
                </CardTitle>
                <CardDescription>
                  طراحی پایگاه داده رابطه‌ای با Prisma Schema
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">جداول اصلی:</h4>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                    <li>• Users: اطلاعات کاربران</li>
                    <li>• Posts: محتوای وبلاگ</li>
                    <li>• Comments: نظرات کاربران</li>
                    <li>• Likes: لایک‌های پست‌ها</li>
                    <li>• Sessions: نشست‌های کاربران</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">مثال Query:</h4>
                  <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                    <code className="text-sm text-gray-800 dark:text-gray-200">
                      {`// دریافت پست با نظرات و لایک‌ها
const postWithDetails = await prisma.post.findUnique({
  where: { id: postId },
  include: {
    author: { select: { name: true, email: true } },
    comments: {
      include: { author: { select: { name: true } } },
      orderBy: { createdAt: 'desc' }
    },
    _count: { select: { likes: true, comments: true } }
  }
});`}
                    </code>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Badge variant="secondary">Relations</Badge>
                  <Badge variant="secondary">Queries</Badge>
                  <Badge variant="secondary">Schema</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Development Tools */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 flex items-center">
            <Zap className="w-8 h-8 text-yellow-600 mr-3" />
            ابزارهای توسعه
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* ESLint */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">ESLint</CardTitle>
                <CardDescription>کد linting و quality checking</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Badge variant="secondary">Code Quality</Badge>
                  <Badge variant="secondary">Linting</Badge>
                </div>
              </CardContent>
            </Card>

            {/* TypeScript */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">TypeScript Compiler</CardTitle>
                <CardDescription>کامپایل و type checking</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Badge variant="secondary">Type Checking</Badge>
                  <Badge variant="secondary">Compilation</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Tailwind */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Tailwind CSS</CardTitle>
                <CardDescription>CSS framework و utilities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Badge variant="secondary">CSS Framework</Badge>
                  <Badge variant="secondary">Utilities</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Prisma Studio */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Prisma Studio</CardTitle>
                <CardDescription>مدیریت بصری پایگاه داده</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Badge variant="secondary">Database GUI</Badge>
                  <Badge variant="secondary">Management</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Next.js Dev */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Next.js Dev Server</CardTitle>
                <CardDescription>سرور توسعه با hot reload</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Badge variant="secondary">Development</Badge>
                  <Badge variant="secondary">Hot Reload</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Turbopack */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Turbopack</CardTitle>
                <CardDescription>Bundler سریع برای Next.js</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Badge variant="secondary">Fast Bundling</Badge>
                  <Badge variant="secondary">Performance</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Project Architecture */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 flex items-center">
            <Layers className="w-8 h-8 text-orange-600 mr-3" />
            معماری پروژه
          </h2>
          
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>ساختار کلی پروژه</CardTitle>
              <CardDescription>
                بررسی لایه‌های مختلف و نحوه ارتباط آن‌ها
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Frontend Layer */}
                <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Frontend Layer</h4>
                  <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                    <li>• React Components</li>
                    <li>• Next.js Pages</li>
                    <li>• Tailwind CSS</li>
                    <li>• Client-side State</li>
                  </ul>
                </div>

                {/* API Layer */}
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2">API Layer</h4>
                  <ul className="text-sm text-green-800 dark:text-green-200 space-y-1">
                    <li>• Next.js API Routes</li>
                    <li>• Authentication</li>
                    <li>• Data Validation</li>
                    <li>• Error Handling</li>
                  </ul>
                </div>

                {/* Database Layer */}
                <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">Database Layer</h4>
                  <ul className="text-sm text-purple-800 dark:text-purple-200 space-y-1">
                    <li>• Prisma ORM</li>
                    <li>• PostgreSQL</li>
                    <li>• Schema Management</li>
                    <li>• Data Relations</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                <h5 className="font-semibold mb-2">جریان داده در پروژه:</h5>
                <div className="text-sm text-gray-700 dark:text-gray-300">
                  <p>1. کاربر درخواست می‌دهد → 2. Next.js Page Component → 3. API Route → 4. Prisma Query → 5. Database → 6. Response → 7. UI Update</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* How to Run */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 flex items-center">
            <Code2 className="w-8 h-8 text-green-600 mr-3" />
            نحوه اجرای پروژه
          </h2>
          
          <Card>
            <CardHeader>
              <CardTitle>مراحل راه‌اندازی</CardTitle>
              <CardDescription>
                راهنمای کامل برای اجرای پروژه در محیط توسعه
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">1. نصب وابستگی‌ها:</h4>
                  <code className="text-sm bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">
                    npm install
                  </code>
                </div>

                <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">2. تنظیم متغیرهای محیطی:</h4>
                  <div className="text-sm space-y-1">
                    <p>فایل <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">.env.local</code> ایجاد کنید:</p>
                    <code className="block bg-gray-200 dark:bg-gray-700 p-2 rounded text-xs">
                      {`DATABASE_URL="postgresql://user:password@localhost:5432/blogdb"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"`}
                    </code>
                  </div>
                </div>

                <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">3. راه‌اندازی پایگاه داده:</h4>
                  <div className="text-sm space-y-2">
                    <code className="block bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">
                      npx prisma generate
                    </code>
                    <code className="block bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">
                      npx prisma db push
                    </code>
                    <code className="block bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">
                      npm run db:seed
                    </code>
                  </div>
                </div>

                <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">4. اجرای پروژه:</h4>
                  <code className="text-sm bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">
                    npm run dev
                  </code>
                  <p className="text-sm mt-2">پروژه در <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">http://localhost:3000</code> اجرا می‌شود</p>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">دستورات مفید:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                  <div>
                    <code className="bg-blue-200 dark:bg-blue-800 px-2 py-1 rounded">npm run build</code>
                    <p className="text-blue-800 dark:text-blue-200">ساخت نسخه production</p>
                  </div>
                  <div>
                    <code className="bg-blue-200 dark:bg-blue-800 px-2 py-1 rounded">npm run db:studio</code>
                    <p className="text-blue-800 dark:text-blue-200">باز کردن Prisma Studio</p>
                  </div>
                  <div>
                    <code className="bg-blue-200 dark:bg-blue-800 px-2 py-1 rounded">npm run lint</code>
                    <p className="text-blue-800 dark:text-blue-200">بررسی کیفیت کد</p>
                  </div>
                  <div>
                    <code className="bg-blue-200 dark:bg-blue-800 px-2 py-1 rounded">npm run start</code>
                    <p className="text-blue-800 dark:text-blue-200">اجرای نسخه production</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Best Practices */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 flex items-center">
            <Shield className="w-8 h-8 text-emerald-600 mr-3" />
            بهترین شیوه‌ها
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Frontend Best Practices</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• استفاده از TypeScript برای type safety</li>
                  <li>• Component composition و reusability</li>
                  <li>• Responsive design با Tailwind CSS</li>
                  <li>• Error boundaries برای مدیریت خطاها</li>
                  <li>• Lazy loading برای بهینه‌سازی</li>
                  <li>• استفاده از React hooks بهینه</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Backend Best Practices</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Validation با Zod</li>
                  <li>• Error handling جامع</li>
                  <li>• Database query optimization</li>
                  <li>• Authentication middleware</li>
                  <li>• Rate limiting</li>
                  <li>• Logging و monitoring</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Database Best Practices</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• استفاده از Prisma migrations</li>
                  <li>• Index optimization</li>
                  <li>• Relationship modeling</li>
                  <li>• Data validation</li>
                  <li>• Backup strategies</li>
                  <li>• Performance monitoring</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Security Best Practices</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Input validation و sanitization</li>
                  <li>• SQL injection prevention</li>
                  <li>• XSS protection</li>
                  <li>• CSRF protection</li>
                  <li>• Secure authentication</li>
                  <li>• Environment variables</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Conclusion */}
        <section className="text-center">
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardContent className="pt-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                نتیجه‌گیری
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-4xl mx-auto">
                این پروژه با استفاده از تکنولوژی‌های مدرن و بهینه طراحی شده است. 
                Next.js 15 با App Router، React 19، TypeScript، Prisma ORM، و Tailwind CSS 
                ترکیبی قدرتمند برای ساخت اپلیکیشن‌های وب مدرن فراهم می‌کند.
              </p>
              <div className="flex justify-center gap-4">
                <Link href="/">
                  <Button variant="outline">
                    بازگشت به صفحه اصلی
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button>
                    مشاهده داشبورد
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
