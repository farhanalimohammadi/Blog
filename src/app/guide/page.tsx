import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { 
  BookOpen, 
  PenTool, 
  Lightbulb, 
  Target, 
  Users, 
  TrendingUp,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Star,
  Clock,
  Tag,
  Eye,
  Heart,
  MessageCircle
} from 'lucide-react';

export default function WritingGuidePage() {
  const writingTips = [
    {
      title: 'عنوان جذاب بنویسید',
      description: 'عنوان اولین چیزی است که خوانندگان می‌بینند. آن را جذاب و توصیفی کنید.',
      tips: [
        'از اعداد استفاده کنید (مثل "5 راه برای...")',
        'سوال بپرسید (مثل "چگونه می‌توان...؟")',
        'از کلمات قدرتمند استفاده کنید (مثل "بهترین"، "کامل")',
        'طول مناسب داشته باشد (50-60 کاراکتر)'
      ]
    },
    {
      title: 'خلاصه مؤثر بنویسید',
      description: 'خلاصه باید خواننده را ترغیب کند تا ادامه مطلب را بخواند.',
      tips: [
        'مشکل اصلی را مطرح کنید',
        'راه حل را پیشنهاد دهید',
        'مزایای خواندن مطلب را بیان کنید',
        'بین 100-150 کاراکتر باشد'
      ]
    },
    {
      title: 'محتوای با کیفیت ارائه دهید',
      description: 'محتوای شما باید ارزش واقعی به خوانندگان ارائه دهد.',
      tips: [
        'از مثال‌های عملی استفاده کنید',
        'داده‌ها و آمار معتبر ارائه دهید',
        'مراحل را به ترتیب توضیح دهید',
        'از تصاویر و نمودارها استفاده کنید'
      ]
    },
    {
      title: 'تگ‌های مناسب انتخاب کنید',
      description: 'تگ‌ها به خوانندگان کمک می‌کنند تا محتوای شما را پیدا کنند.',
      tips: [
        'از کلمات کلیدی مرتبط استفاده کنید',
        'تگ‌های محبوب و پرجستجو انتخاب کنید',
        'بین 3-7 تگ استفاده کنید',
        'از تگ‌های خیلی عمومی پرهیز کنید'
      ]
    }
  ];

  const commonMistakes = [
    'نوشتن عنوان خیلی طولانی یا خیلی کوتاه',
    'عدم استفاده از پاراگراف‌بندی مناسب',
    'نوشتن محتوای تکراری و بدون ارزش',
    'عدم استفاده از تگ‌های مناسب',
    'عدم بررسی املایی و گرامری',
    'کپی کردن محتوا از منابع دیگر'
  ];

  const successMetrics = [
    {
      icon: <Eye className="h-5 w-5" />,
      title: 'بازدید',
      description: 'تعداد افرادی که پست شما را می‌بینند'
    },
    {
      icon: <Heart className="h-5 w-5" />,
      title: 'لایک',
      description: 'تعداد افرادی که پست شما را دوست دارند'
    },
    {
      icon: <MessageCircle className="h-5 w-5" />,
      title: 'کامنت',
      description: 'تعداد تعاملات و بحث‌ها'
    },
    {
      icon: <TrendingUp className="h-5 w-5" />,
      title: 'اشتراک',
      description: 'تعداد افرادی که شما را دنبال می‌کنند'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-secondary-900 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary-100 dark:bg-primary-900/20 rounded-full px-4 py-2 mb-6">
            <BookOpen className="h-4 w-4 text-primary-600 dark:text-primary-400" />
            <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
              راهنمای نوشتن
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 dark:text-white mb-6">
            چگونه پست‌های بهتر بنویسیم؟
          </h1>
          
          <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-3xl mx-auto mb-8">
            راهنمای کامل برای نوشتن پست‌های جذاب، مفید و موفق در بلاگ تعاملی
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/create">
              <Button size="lg" className="text-lg px-8 py-4">
                شروع نوشتن
                <PenTool className="h-5 w-5 mr-2" />
              </Button>
            </Link>
            <Link href="/posts">
              <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                مشاهده نمونه‌ها
                <ArrowRight className="h-5 w-5 mr-2" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Writing Tips */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4">
              نکات کلیدی نوشتن
            </h2>
            <p className="text-lg text-secondary-600 dark:text-secondary-400">
              این نکات به شما کمک می‌کنند تا پست‌های بهتری بنویسید
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {writingTips.map((tip, index) => (
              <Card key={index} className="group hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center">
                      <span className="text-primary-600 dark:text-primary-400 font-bold">
                        {index + 1}
                      </span>
                    </div>
                    {tip.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-secondary-600 dark:text-secondary-400 mb-4">
                    {tip.description}
                  </p>
                  <ul className="space-y-2">
                    {tip.tips.map((tipItem, tipIndex) => (
                      <li key={tipIndex} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{tipItem}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Success Metrics */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4">
              معیارهای موفقیت
            </h2>
            <p className="text-lg text-secondary-600 dark:text-secondary-400">
              این معیارها نشان می‌دهند که پست شما چقدر موفق بوده
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {successMetrics.map((metric, index) => (
              <Card key={index} className="text-center group hover:shadow-medium transition-all duration-300">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <div className="text-primary-600 dark:text-primary-400">
                      {metric.icon}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
                    {metric.title}
                  </h3>
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">
                    {metric.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Common Mistakes */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4">
              اشتباهات رایج
            </h2>
            <p className="text-lg text-secondary-600 dark:text-secondary-400">
              از این اشتباهات پرهیز کنید تا پست‌های بهتری بنویسید
            </p>
          </div>

          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {commonMistakes.map((mistake, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                    <span className="text-secondary-700 dark:text-secondary-300">
                      {mistake}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Best Practices */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4">
              بهترین شیوه‌ها
            </h2>
            <p className="text-lg text-secondary-600 dark:text-secondary-400">
              این شیوه‌ها به شما کمک می‌کنند تا پست‌های حرفه‌ای بنویسید
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">
                  هدف مشخص
                </h3>
                <p className="text-secondary-600 dark:text-secondary-400">
                  قبل از نوشتن، هدف پست خود را مشخص کنید. آیا می‌خواهید آموزش دهید، سرگرم کنید یا اطلاع‌رسانی کنید؟
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">
                  مخاطب محور
                </h3>
                <p className="text-secondary-600 dark:text-secondary-400">
                  مخاطب خود را بشناسید و محتوایی بنویسید که برای آنها مفید و جذاب باشد.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">
                  خلاقیت
                </h3>
                <p className="text-secondary-600 dark:text-secondary-400">
                  از زاویه جدیدی به موضوع نگاه کنید و محتوای منحصر به فرد ارائه دهید.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <Card className="bg-gradient-to-r from-primary-600 to-accent-600 text-white">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold mb-4">
                آماده شروع هستید؟
              </h2>
              <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                حالا که نکات مهم را یاد گرفتید، اولین پست حرفه‌ای خود را بنویسید
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/create">
                  <Button size="lg" variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary-700">
                    شروع نوشتن
                    <PenTool className="h-5 w-5 mr-2" />
                  </Button>
                </Link>
                <Link href="/posts">
                  <Button size="lg" variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary-700">
                    مشاهده نمونه‌ها
                    <ArrowRight className="h-5 w-5 mr-2" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
