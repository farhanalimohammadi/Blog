import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Home, Search, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#393E46]">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-[#00ADB5]">404</h1>
          <h2 className="text-2xl font-semibold text-[#222831] dark:text-[#EEEEEE] mb-4">
            صفحه مورد نظر یافت نشد
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-md mx-auto">
            متأسفانه صفحه‌ای که به دنبال آن هستید وجود ندارد یا به آدرس دیگری منتقل شده است.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button>
              <Home size={20} className="ml-2" />
              بازگشت به خانه
            </Button>
          </Link>
          <Link href="/posts">
            <Button variant="outline">
              <Search size={20} className="ml-2" />
              مشاهده پست‌ها
            </Button>
          </Link>
        </div>

        <div className="mt-8">
          <Link href="/" className="inline-flex items-center text-[#00ADB5] hover:text-[#00ADB5]/80">
            <ArrowLeft size={20} className="ml-2" />
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    </div>
  )
}

