export default function TestPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full mx-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 text-center">
          تست Tailwind CSS
        </h1>
        <p className="text-gray-600 mb-6 text-center">
          اگر این متن را می‌بینید و استایل‌ها اعمال شده‌اند، Tailwind CSS به درستی کار می‌کند!
        </p>
        <div className="space-y-4">
          <div className="bg-blue-100 border-l-4 border-blue-500 text-blue-700 p-4 rounded">
            <p className="font-medium">✅ Tailwind CSS کار می‌کند!</p>
          </div>
          <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded">
            <p className="font-medium">✅ استایل‌های سفارشی اعمال شده‌اند!</p>
          </div>
          <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded">
            <p className="font-medium">✅ رنگ‌های شما فعال هستند!</p>
          </div>
        </div>
        <div className="mt-6 flex justify-center">
          <button className="bg-[#00ADB5] hover:bg-[#00ADB5]/90 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200">
            دکمه تست
          </button>
        </div>
      </div>
    </div>
  )
}
