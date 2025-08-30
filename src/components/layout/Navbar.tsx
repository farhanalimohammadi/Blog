'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { Search, Menu, X, Sun, Moon, User, LogOut, Settings, BookOpen, PenTool, Home, Info, Code2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useTheme } from '@/hooks/useTheme';

export function Navbar() {
  const { data: session } = useSession();
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/posts?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  const navigationItems = [
    { href: '/', label: 'خانه', icon: <Home className="h-4 w-4" /> },
    { href: '/posts', label: 'پست‌ها', icon: <BookOpen className="h-4 w-4" /> },
    { href: '/guide', label: 'راهنما', icon: <BookOpen className="h-4 w-4" /> },
    { href: '/tech', label: 'تکنولوژی‌ها', icon: <Code2 className="h-4 w-4" /> },
    { href: '/about', label: 'درباره ما', icon: <Info className="h-4 w-4" /> },
  ];

  return (
    <nav className="bg-white dark:bg-secondary-800 shadow-lg sticky top-0 z-50 border-b border-secondary-200 dark:border-secondary-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-accent-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <span className="text-white font-bold text-lg">ب</span>
              </div>
              <span className="text-xl font-bold text-secondary-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                بلاگ تعاملی
              </span>
            </Link>
          </div>

          {/* Medium Screen Navigation (shows fewer items) */}
          <div className="hidden md:flex lg:hidden items-center gap-2">
            {navigationItems.slice(0, 3).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-1 text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 px-2 py-2 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 text-xs"
              >
                {item.icon}
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            ))}
            {session && (
              <Link
                href="/create"
                className="flex items-center gap-1 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors duration-200 px-2 py-2 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 text-xs"
              >
                <PenTool className="h-4 w-4" />
                <span className="hidden sm:inline">نوشتن</span>
              </Link>
            )}
          </div>

          {/* Large Screen Navigation (shows all items) */}
          <div className="hidden lg:flex items-center gap-3">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-1.5 text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 px-2.5 py-2 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 text-sm"
              >
                {item.icon}
                {item.label}
              </Link>
            ))}
            {session && (
              <Link
                href="/create"
                className="flex items-center gap-1.5 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors duration-200 px-2.5 py-2 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 text-sm"
              >
                <PenTool className="h-4 w-4" />
                نوشتن پست
              </Link>
            )}
          </div>

          {/* Medium Screen Actions (compact) */}
          <div className="hidden md:flex lg:hidden items-center gap-2">
            {/* Compact Search */}
            <form onSubmit={handleSearch} className="relative">
              <Input
                placeholder="جستجو..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                variant="search"
                className="w-32"
                size="sm"
              />
            </form>

            {/* Theme Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={toggleTheme}
              className="p-2 h-8 w-8"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            {/* User Menu for Medium Screen */}
            {session && (
              <div className="relative group">
                <Button variant="outline" size="sm" className="flex items-center gap-1 h-8 px-2">
                  <User className="h-4 w-4" />
                </Button>
                <div className="absolute left-0 mt-2 w-40 bg-white dark:bg-secondary-800 rounded-lg shadow-lg border border-secondary-200 dark:border-secondary-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <Link 
                    href="/dashboard" 
                    className="flex items-center gap-2 px-3 py-2 text-secondary-700 dark:text-secondary-300 hover:bg-secondary-50 dark:hover:bg-secondary-700 transition-colors rounded-t-lg text-sm"
                  >
                    <Settings className="h-4 w-4" />
                    داشبورد
                  </Link>
                  <Link 
                    href="/profile" 
                    className="flex items-center gap-2 px-3 py-2 text-secondary-700 dark:text-secondary-300 hover:bg-secondary-50 dark:hover:bg-secondary-700 transition-colors text-sm"
                  >
                    <User className="h-4 w-4" />
                    پروفایل
                  </Link>
                  <Link 
                    href="/create" 
                    className="flex items-center gap-2 px-3 py-2 text-secondary-700 dark:text-secondary-300 hover:bg-secondary-50 dark:hover:bg-secondary-700 transition-colors text-sm"
                  >
                    <PenTool className="h-4 w-4" />
                    ایجاد پست
                  </Link>
                  <button
                    onClick={() => signOut()}
                    className="flex items-center gap-2 w-full text-right px-3 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-b-lg text-sm"
                  >
                    <LogOut className="h-4 w-4" />
                    خروج
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Large Screen Actions (full) */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Full Search */}
            <form onSubmit={handleSearch} className="relative">
              <Input
                placeholder="جستجو..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                variant="search"
                className="w-48"
                size="sm"
              />
            </form>

            {/* Theme Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={toggleTheme}
              className="p-2 h-8 w-8"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            {/* User Menu for Large Screen */}
            {session && (
              <div className="relative group">
                <Button variant="outline" size="sm" className="flex items-center gap-1.5 h-8 px-3">
                  <User className="h-4 w-4" />
                  <span className="hidden xl:inline text-sm">{session.user?.name}</span>
                </Button>
                <div className="absolute left-0 mt-2 w-48 bg-white dark:bg-secondary-800 rounded-lg shadow-lg border border-secondary-200 dark:border-secondary-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <Link 
                    href="/dashboard" 
                    className="flex items-center gap-2 px-4 py-3 text-secondary-700 dark:text-secondary-300 hover:bg-secondary-50 dark:hover:bg-secondary-700 transition-colors rounded-t-lg"
                  >
                    <Settings className="h-4 w-4" />
                    داشبورد
                  </Link>
                  <Link 
                    href="/profile" 
                    className="flex items-center gap-2 px-4 py-3 text-secondary-700 dark:text-secondary-300 hover:bg-secondary-50 dark:hover:bg-secondary-700 transition-colors"
                  >
                    <User className="h-4 w-4" />
                    پروفایل
                  </Link>
                  <Link 
                    href="/create" 
                    className="flex items-center gap-2 px-3 py-2 text-secondary-700 dark:text-secondary-300 hover:bg-secondary-50 dark:hover:bg-secondary-700 transition-colors"
                  >
                    <PenTool className="h-4 w-4" />
                    ایجاد پست
                  </Link>
                  <button
                    onClick={() => signOut()}
                    className="flex items-center gap-2 w-full text-right px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-b-lg"
                  >
                    <LogOut className="h-4 w-4" />
                    خروج
                  </button>
                </div>
              </div>
            )}
          </div>



          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 h-9 w-9"
            >
              {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800">
            <div className="space-y-4">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="relative">
                <Input
                  placeholder="جستجو در پست‌ها..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  variant="search"
                  className="w-full"
                  size="sm"
                />
              </form>

              {/* Mobile Navigation */}
              <div className="space-y-2">
                {navigationItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-3 px-3 py-2 text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors rounded-lg"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.icon}
                    {item.label}
                  </Link>
                ))}
                {session && (
                  <Link
                    href="/create"
                    className="flex items-center gap-3 px-3 py-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors rounded-lg"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <PenTool className="h-4 w-4" />
                    نوشتن پست
                  </Link>
                )}
              </div>

              {/* Mobile User Actions */}
              {session ? (
                <div className="pt-4 border-t border-secondary-200 dark:border-secondary-700 space-y-2">
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-3 px-3 py-2 text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors rounded-lg"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Settings className="h-4 w-4" />
                    داشبورد
                  </Link>
                  <Link
                    href="/profile"
                    className="flex items-center gap-3 px-3 py-2 text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors rounded-lg"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <User className="h-4 w-4" />
                    پروفایل
                  </Link>
                  <button
                    onClick={() => {
                      signOut();
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center gap-3 w-full text-right px-3 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-lg"
                  >
                    <LogOut className="h-4 w-4" />
                    خروج
                  </button>
                </div>
              ) : (
                <div className="pt-4 border-t border-secondary-200 dark:border-secondary-700 space-y-2">
                  <Link
                    href="/auth/signin"
                    className="block w-full"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Button variant="outline" className="w-full">ورود</Button>
                  </Link>
                  <Link
                    href="/auth/signup"
                    className="block w-full"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Button className="w-full">ثبت نام</Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
