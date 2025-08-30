'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { 
  ArrowRight, 
  BookOpen, 
  Users, 
  Globe,
  PenTool,
  Sparkles,
  TrendingUp,
  Star,
  MessageSquare,
  Heart,
  Eye
} from 'lucide-react';
import { useEffect, useState } from 'react';

export default function HomePage() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalPosts: 0,
    publishedPosts: 0,
    totalComments: 0,
    totalLikes: 0,
    totalViews: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/stats');
        if (response.ok) {
          const data = await response.json();
          setStats({
            totalUsers: data.overview.totalUsers,
            totalPosts: data.overview.totalPosts,
            publishedPosts: data.overview.publishedPosts,
            totalComments: data.overview.totalComments,
            totalLikes: data.overview.totalLikes,
            totalViews: data.overview.totalViews
          });
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 animate-fade-in">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">پلتفرم بلاگ تعاملی</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">
              اشتراک‌گذاری ایده‌ها
              <br />
              <span className="text-primary-200">و تجربیات شما</span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto animate-fade-in-up delay-100">
              مکانی برای اشتراک‌گذاری دانش، تجربیات و ایده‌های شما. 
              با جامعه‌ای از نویسندگان و خوانندگان در ارتباط باشید.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up delay-200">
              <Link href="/posts">
                <Button size="lg" variant="default" className="text-lg px-8 py-4 bg-white text-primary-700 hover:bg-primary-50">
                  مشاهده پست‌ها
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/create">
                <Button variant="outline" size="lg" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary-700">
                  شروع نوشتن
                  <PenTool className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 dark:text-white mb-4">
              چرا بلاگ ما؟
            </h2>
            <p className="text-lg text-secondary-600 dark:text-secondary-400 max-w-2xl mx-auto">
              ویژگی‌های منحصر به فرد که بلاگ ما را از بقیه متمایز می‌کند
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group hover:shadow-large transition-all duration-300 hover:-translate-y-2">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <BookOpen className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                </div>
                <CardTitle className="text-xl">محتوای با کیفیت</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-secondary-600 dark:text-secondary-400">
                  مقالات تخصصی و با کیفیت از نویسندگان متخصص در حوزه‌های مختلف
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-large transition-all duration-300 hover:-translate-y-2">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-accent-100 dark:bg-accent-900/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Users className="h-8 w-8 text-accent-600 dark:text-accent-400" />
                </div>
                <CardTitle className="text-xl">جامعه فعال</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-secondary-600 dark:text-secondary-400">
                  تعامل با جامعه‌ای از خوانندگان و نویسندگان علاقه‌مند
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-large transition-all duration-300 hover:-translate-y-2">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-secondary-100 dark:bg-secondary-800 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Globe className="h-8 w-8 text-secondary-600 dark:text-secondary-400" />
                </div>
                <CardTitle className="text-xl">دسترسی جهانی</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-secondary-600 dark:text-secondary-400">
                  دسترسی از هر جای دنیا با رابط کاربری بهینه و سریع
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 bg-white dark:bg-secondary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 dark:text-white mb-6">
              تکنولوژی‌های استفاده شده
            </h2>
            <p className="text-lg text-secondary-600 dark:text-secondary-400 max-w-3xl mx-auto">
              این پروژه با استفاده از جدیدترین و بهترین تکنولوژی‌های وب توسعه یافته است
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">N</span>
              </div>
              <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-100 mb-2">Next.js 15</h3>
              <p className="text-blue-700 dark:text-blue-300 text-sm">فریم‌ورک React با App Router</p>
            </div>
            
            <div className="text-center p-6 bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-900/20 dark:to-cyan-800/20 rounded-xl">
              <div className="w-16 h-16 bg-cyan-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">T</span>
              </div>
              <h3 className="text-xl font-semibold text-cyan-900 dark:text-cyan-100 mb-2">Tailwind CSS</h3>
              <p className="text-cyan-700 dark:text-cyan-300 text-sm">فریم‌ورک CSS Utility-First</p>
            </div>
            
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl">
              <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">P</span>
              </div>
              <h3 className="text-xl font-semibold text-purple-900 dark:text-purple-100 mb-2">Prisma ORM</h3>
              <p className="text-purple-700 dark:text-purple-300 text-sm">ORM مدرن برای TypeScript</p>
            </div>
            
            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">TS</span>
              </div>
              <h3 className="text-xl font-semibold text-green-900 dark:text-green-100 mb-2">TypeScript</h3>
              <p className="text-green-700 dark:text-green-300 text-sm">زبان برنامه‌نویسی Type Safe</p>
            </div>
          </div>
          
          <div className="text-center">
            <Link href="/tech">
              <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                مشاهده جزئیات تکنولوژی‌ها
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50 dark:bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 dark:text-white mb-6">
                آمار و ارقام
              </h2>
              <p className="text-lg text-secondary-600 dark:text-secondary-400 mb-8">
                بلاگ ما در حال رشد و توسعه است. با ما همراه باشید تا شاهد پیشرفت‌های بیشتر باشیم.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">{stats.publishedPosts}</div>
                  <div className="text-sm text-secondary-600 dark:text-secondary-400">مقاله</div>
                </div>
                <div className="text-center p-4 bg-accent-50 dark:bg-accent-900/20 rounded-lg">
                  <div className="text-3xl font-bold text-accent-600 dark:text-accent-400 mb-2">{stats.totalUsers}</div>
                  <div className="text-sm text-secondary-600 dark:text-secondary-400">نویسنده</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-primary-600 to-accent-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">شروع کنید</h3>
                <p className="text-primary-100 mb-6">
                  اولین پست خود را بنویسید و با جامعه ما آشنا شوید
                </p>
                <div className="space-y-3">
                  <Link href="/create">
                    <Button variant="outline" size="lg" className="w-full border-white text-white hover:bg-white hover:text-primary-700">
                      شروع نوشتن
                      <PenTool className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/guide">
                    <Button variant="outline" size="sm" className="w-full border-white/50 text-white/90 hover:bg-white/10">
                      راهنمای نوشتن
                      <BookOpen className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-secondary-900 to-secondary-800 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            آماده شروع هستید؟
          </h2>
          <p className="text-xl text-secondary-300 mb-8 max-w-2xl mx-auto">
            همین امروز ثبت نام کنید و اولین پست خود را بنویسید. 
            با جامعه ما آشنا شوید و تجربیات خود را به اشتراک بگذارید.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" variant="default" className="text-lg px-8 py-4">
                ثبت نام کنید
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/auth/signin">
              <Button variant="outline" size="lg" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-secondary-900">
                ورود
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
