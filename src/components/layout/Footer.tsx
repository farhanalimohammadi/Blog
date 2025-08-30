import Link from 'next/link'
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-[#222831] text-[#EEEEEE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 space-x-reverse mb-4">
              <div className="w-10 h-10 bg-[#00ADB5] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">ب</span>
              </div>
              <span className="text-2xl font-bold">بلاگ</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              پلتفرم بلاگ تعاملی ما مکانی برای اشتراک‌گذاری ایده‌ها، تجربیات و دانش شماست. 
              با جامعه‌ای از نویسندگان و خوانندگان در ارتباط باشید.
            </p>
            <div className="flex space-x-4 space-x-reverse">
              <a href="#" className="text-gray-300 hover:text-[#00ADB5] transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-[#00ADB5] transition-colors">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-[#00ADB5] transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-[#00ADB5] transition-colors">
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">لینک‌های مفید</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-[#00ADB5] transition-colors">
                  خانه
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-[#00ADB5] transition-colors">
                  درباره ما
                </Link>
              </li>
              <li>
                <Link href="/tech" className="text-gray-300 hover:text-[#00ADB5] transition-colors">
                  تکنولوژی‌ها
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">تماس با ما</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 space-x-reverse">
                <Mail size={20} className="text-[#00ADB5]" />
                <span className="text-gray-300">farhanmohammadi045@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse">
                <Phone size={20} className="text-[#00ADB5]" />
                <span className="text-gray-300">+98 921 986 1953</span>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse">
                <MapPin size={20} className="text-[#00ADB5]" />
                <span className="text-gray-300">روستای حسین ایاد . شهرستان سلطانیه . استان زنجان . ایزان</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © {new Date().getFullYear()} بلاگ. تمامی حقوق محفوظ است.
          </p>
        </div>
      </div>
    </footer>
  )
}
