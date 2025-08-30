'use client';

import React, { useState } from 'react';
import { signIn, getSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Loader2, 
  ArrowRight,
  BookOpen,
  Sparkles,
  Shield,
  Users
} from 'lucide-react';
import Link from 'next/link';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError('ایمیل یا رمز عبور اشتباه است');
      } else {
        router.push('/dashboard');
      }
    } catch (error) {
      setError('خطا در ورود به سیستم');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    signIn('google', { callbackUrl: '/dashboard' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-secondary-900 dark:via-secondary-800 dark:to-secondary-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary-200/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-secondary-200/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-accent-200/20 rounded-full blur-2xl animate-pulse delay-500"></div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-2xl">
                <BookOpen className="h-8 w-8 text-primary-600 dark:text-primary-400" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-2">
              خوش آمدید
            </h1>
            <p className="text-secondary-600 dark:text-secondary-400">
              وارد حساب کاربری خود شوید
            </p>
          </div>

          {/* Sign In Form */}
          <Card className="backdrop-blur-sm bg-white/80 dark:bg-secondary-800/80 border-0 shadow-2xl">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-xl text-secondary-900 dark:text-white">
                ورود به سیستم
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    type="email"
                    placeholder="ایمیل"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    leftIcon={<Mail className="h-4 w-4" />}
                    required
                    className="bg-white/50 dark:bg-secondary-700/50 border-secondary-200 dark:border-secondary-600 focus:border-primary-500 dark:focus:border-primary-400"
                  />
                </div>
                
                <div>
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="رمز عبور"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    leftIcon={<Lock className="h-4 w-4" />}
                    rightIcon={
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-secondary-500 hover:text-secondary-700 dark:hover:text-secondary-300 transition-colors"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    }
                    required
                    className="bg-white/50 dark:bg-secondary-700/50 border-secondary-200 dark:border-secondary-600 focus:border-primary-500 dark:focus:border-primary-400"
                  />
                </div>

                {error && (
                  <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                    <p className="text-sm text-red-600 dark:text-red-400 text-center">
                      {error}
                    </p>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin ml-2" />
                      در حال ورود...
                    </>
                  ) : (
                    <>
                      ورود
                      <ArrowRight className="h-4 w-4 mr-2" />
                    </>
                  )}
                </Button>
              </form>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-secondary-200 dark:border-secondary-600"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white/80 dark:bg-secondary-800/80 text-secondary-500 dark:text-secondary-400">
                    یا
                  </span>
                </div>
              </div>

              {/* Google Sign In */}
              <Button
                type="button"
                variant="outline"
                onClick={handleGoogleSignIn}
                className="w-full border-secondary-200 dark:border-secondary-600 hover:border-secondary-300 dark:hover:border-secondary-500 bg-white/50 dark:bg-secondary-700/50 hover:bg-white/70 dark:hover:bg-secondary-700/70 transition-all duration-300"
              >
                <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                ورود با گوگل
              </Button>

              {/* Sign Up Link */}
              <div className="text-center pt-4">
                <p className="text-secondary-600 dark:text-secondary-400">
                  حساب کاربری ندارید؟{' '}
                  <Link 
                    href="/auth/signup" 
                    className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold transition-colors"
                  >
                    ثبت‌نام کنید
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Features */}
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div className="flex flex-col items-center">
              <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg mb-2">
                <Shield className="h-5 w-5 text-primary-600 dark:text-primary-400" />
              </div>
              <p className="text-xs text-secondary-600 dark:text-secondary-400">امن</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg mb-2">
                <Sparkles className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <p className="text-xs text-secondary-600 dark:text-secondary-400">سریع</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg mb-2">
                <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <p className="text-xs text-secondary-600 dark:text-secondary-400">اجتماعی</p>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
}
