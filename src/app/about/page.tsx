'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { 
  Github, 
  Globe, 
  Code, 
  Database, 
  Palette, 
  Zap,
  Users,
  BookOpen,
  MessageSquare,
  Heart,
  Eye,
  Star,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-secondary-900 dark:via-secondary-800 dark:to-secondary-900 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 dark:text-white mb-6">
            درباره ما
          </h1>
          <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-3xl mx-auto leading-relaxed">
            ما تیمی از توسعه‌دهندگان جوان و با انگیزه هستیم که با اشتیاق به ایجاد تجربه‌های دیجیتال 
            منحصر به فرد و کاربردی می‌پردازیم
          </p>
        </div>

        {/* Team Members */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          {/* Farhan Ali Mohammadi */}
          <Card className="group hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-primary-200 dark:hover:border-primary-800">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Avatar 
                  src="/api/placeholder/150/150" 
                  alt="فرحان علی محمدی"
                  size="xl"
                  fallback="فرحان"
                  className="ring-4 ring-primary-100 dark:ring-primary-900"
                />
              </div>
              <CardTitle className="text-2xl text-primary-600 dark:text-primary-400">
                فرحان علی محمدی
              </CardTitle>
              <p className="text-secondary-600 dark:text-secondary-400">
                برنامه‌نویس Full-Stack
              </p>
              <Badge variant="secondary" className="mt-2">
                ۱۷ سال
              </Badge>
            </CardHeader>
            <CardContent className="text-center space-y-4">
                              <p className="text-secondary-700 dark:text-secondary-300 leading-relaxed">
                  فرحان یک برنامه‌نویس جوان و با استعداد است که بیش از یک سال در حوزه برنامه‌نویسی فعالیت دارد. 
                  او در زمینه‌های سرورهای مجازی، وب‌سایت و توسعه نرم‌افزار مهارت‌های قابل توجهی کسب کرده است.
                </p>
              
                              <div className="flex flex-wrap gap-2 justify-center">
                  <Badge variant="outline">Node.js</Badge>
                  <Badge variant="outline">React</Badge>
                  <Badge variant="outline">Next.js</Badge>
                  <Badge variant="outline">TypeScript</Badge>
                  <Badge variant="outline">Rust</Badge>
                  <Badge variant="outline">C</Badge>
                  <Badge variant="outline">C#</Badge>
                </div>

              <div className="pt-4">
                <Link href="https://github.com/farhanalimohammadi" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="w-full group-hover:bg-primary-50 dark:group-hover:bg-primary-900/20">
                    <Github className="h-4 w-4 mr-2" />
                    مشاهده پروفایل GitHub
                    <ExternalLink className="h-4 w-4 mr-2" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Alireza Eyni */}
          <Card className="group hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-secondary-200 dark:hover:border-secondary-800">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Avatar 
                  src="/api/placeholder/150/150" 
                  alt="علیرضا عینی"
                  size="xl"
                  fallback="علیرضا"
                  className="ring-4 ring-secondary-100 dark:ring-secondary-900"
                />
              </div>
              <CardTitle className="text-2xl text-secondary-600 dark:text-secondary-400">
                علیرضا عینی
              </CardTitle>
              <p className="text-secondary-600 dark:text-secondary-400">
                برنامه‌نویس Full-Stack
              </p>
              <Badge variant="secondary" className="mt-2">
                ۱۸ سال
              </Badge>
            </CardHeader>
            <CardContent className="text-center space-y-4">
                              <p className="text-secondary-700 dark:text-secondary-300 leading-relaxed">
                  علیرضا یک برنامه‌نویس Full-Stack با استعداد است که بیش از یک سال در حوزه برنامه‌نویسی فعالیت دارد. 
                  او در زمینه توسعه وب، طراحی رابط کاربری و تجربه کاربری مهارت‌های پیشرفته‌ای کسب کرده است.
                </p>
              
                              <div className="flex flex-wrap gap-2 justify-center">
                  <Badge variant="outline">Java</Badge>
                  <Badge variant="outline">Spring Boot</Badge>
                  <Badge variant="outline">Angular</Badge>
                  <Badge variant="outline">TypeScript</Badge>
                  <Badge variant="outline">React</Badge>
                  <Badge variant="outline">UI/UX Design</Badge>
                </div>

              <div className="pt-4">
                <Link href="https://github.com/alirezaeyni85" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="w-full group-hover:bg-secondary-50 dark:group-hover:bg-secondary-900/20">
                    <Github className="h-4 w-4 mr-2" />
                    مشاهده پروفایل GitHub
                    <ExternalLink className="h-4 w-4 mr-2" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Project Information */}
        <Card className="mb-16 border-2 border-primary-100 dark:border-primary-900">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-primary-600 dark:text-primary-400 flex items-center justify-center gap-3">
              <BookOpen className="h-8 w-8" />
              درباره پروژه
            </CardTitle>
            <p className="text-secondary-600 dark:text-secondary-400">
              پلتفرم بلاگ تعاملی با قابلیت‌های پیشرفته
            </p>
          </CardHeader>
          <CardContent className="space-y-8">
            
            {/* Project Description */}
            <div className="text-center max-w-4xl mx-auto">
              <p className="text-lg text-secondary-700 dark:text-secondary-300 leading-relaxed mb-6">
                این پروژه یک پلتفرم بلاگ تعاملی و مدرن است که با استفاده از جدیدترین تکنولوژی‌های وب توسعه یافته است. 
                هدف ما ایجاد تجربه‌ای متفاوت و کاربردی برای نویسندگان و خوانندگان محتوا است.
              </p>
            </div>

            {/* Technologies Used */}
            <div>
              <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4 text-center">
                تکنولوژی‌های استفاده شده
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <Code className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <div className="font-semibold text-blue-600">Next.js 15</div>
                  <div className="text-sm text-secondary-600 dark:text-secondary-400">Framework</div>
                </div>
                
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <Database className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <div className="font-semibold text-green-600">Prisma</div>
                  <div className="text-sm text-secondary-600 dark:text-secondary-400">ORM</div>
                </div>
                
                <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <Palette className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <div className="font-semibold text-purple-600">Tailwind CSS</div>
                  <div className="text-sm text-secondary-600 dark:text-secondary-400">Styling</div>
                </div>
                
                <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                  <Zap className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                  <div className="font-semibold text-orange-600">TypeScript</div>
                  <div className="text-sm text-secondary-600 dark:text-secondary-400">Language</div>
                </div>
              </div>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4 text-center">
                ویژگی‌های کلیدی
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-3 bg-secondary-50 dark:bg-secondary-800 rounded-lg">
                  <Users className="h-5 w-5 text-primary-600" />
                  <span className="text-secondary-700 dark:text-secondary-300">سیستم احراز هویت پیشرفته</span>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-secondary-50 dark:bg-secondary-800 rounded-lg">
                  <BookOpen className="h-5 w-5 text-primary-600" />
                  <span className="text-secondary-700 dark:text-secondary-300">مدیریت پست‌ها و کامنت‌ها</span>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-secondary-50 dark:bg-secondary-800 rounded-lg">
                  <Heart className="h-5 w-5 text-primary-600" />
                  <span className="text-secondary-700 dark:text-secondary-300">سیستم لایک و تعامل</span>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-secondary-50 dark:bg-secondary-800 rounded-lg">
                  <MessageSquare className="h-5 w-5 text-primary-600" />
                  <span className="text-secondary-700 dark:text-secondary-300">کامنت‌گذاری و پاسخ</span>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-secondary-50 dark:bg-secondary-800 rounded-lg">
                  <Eye className="h-5 w-5 text-primary-600" />
                  <span className="text-secondary-700 dark:text-secondary-300">آمار بازدید و تحلیل</span>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-secondary-50 dark:bg-secondary-800 rounded-lg">
                  <Star className="h-5 w-5 text-primary-600" />
                  <span className="text-secondary-700 dark:text-secondary-300">طراحی ریسپانسیو</span>
                </div>
              </div>
            </div>

            {/* How It Works */}
            <div>
              <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4 text-center">
                چگونه کار می‌کند؟
              </h3>
              <div className="space-y-4 text-secondary-700 dark:text-secondary-300">
                <p className="leading-relaxed">
                  این پلتفرم بر اساس معماری مدرن وب ساخته شده است. از Next.js 15 برای سرور-ساید رندرینگ، 
                  Prisma برای مدیریت پایگاه داده، و Tailwind CSS برای طراحی استفاده می‌شود. 
                  سیستم احراز هویت با NextAuth.js پیاده‌سازی شده و تمام API ها با TypeScript نوشته شده‌اند.
                </p>
                <p className="leading-relaxed">
                  کاربران می‌توانند پست‌های خود را ایجاد، ویرایش و منتشر کنند. سیستم کامنت‌گذاری امکان 
                  تعامل بین کاربران را فراهم می‌کند و آمار دقیق از فعالیت‌ها ارائه می‌دهد.
                </p>
              </div>
            </div>

            {/* More Information Link */}
            <div className="text-center pt-6 border-t border-secondary-200 dark:border-secondary-700">
              <p className="text-secondary-600 dark:text-secondary-400 mb-4">
                برای اطلاعات بیشتر در مورد پروژه و نحوه استفاده از آن
              </p>
              <Link href="/guide">
                <Button className="bg-primary-600 hover:bg-primary-700 text-white">
                  راهنمای کامل پروژه
                  <ArrowRight className="h-4 w-4 mr-2" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Contact & Collaboration */}
        <Card className="text-center border-2 border-secondary-100 dark:border-secondary-800">
          <CardHeader>
            <CardTitle className="text-2xl text-secondary-600 dark:text-secondary-400">
              همکاری و ارتباط
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-secondary-700 dark:text-secondary-300 mb-6 leading-relaxed">
              ما همیشه آماده همکاری با توسعه‌دهندگان دیگر و پروژه‌های جدید هستیم. 
              با تجربه‌ای که در زمینه‌های مختلف برنامه‌نویسی داریم، می‌توانیم در پروژه‌های متنوعی مشارکت کنیم.
              اگر ایده‌ای دارید یا می‌خواهید با ما همکاری کنید، خوشحال می‌شویم از طریق GitHub با ما در ارتباط باشید.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="https://github.com/farhanalimohammadi" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="w-full sm:w-auto">
                  <Github className="h-4 w-4 mr-2" />
                  GitHub فرحان
                </Button>
              </Link>
              
              <Link href="https://github.com/alirezaeyni85" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="w-full sm:w-auto">
                  <Github className="h-4 w-4 mr-2" />
                  GitHub علیرضا
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
