'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { 
  Mail, 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  Loader2, 
  ArrowRight,
  BookOpen,
  Sparkles,
  Shield,
  Users,
  CheckCircle
} from 'lucide-react';
import Link from 'next/link';

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('نام الزامی است');
      return false;
    }
    if (!formData.email.trim()) {
      setError('ایمیل الزامی است');
      return false;
    }
    if (!formData.password) {
      setError('رمز عبور الزامی است');
      return false;
    }
    if (formData.password.length < 6) {
      setError('رمز عبور باید حداقل 6 کاراکتر باشد');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('رمز عبور و تکرار آن یکسان نیستند');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      setIsLoading(true);
      setError('');

      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('حساب کاربری با موفقیت ایجاد شد! در حال انتقال...');
        setTimeout(() => {
          router.push('/auth/signin');
        }, 2000);
      } else {
        setError(data.error || 'خطا در ایجاد حساب کاربری');
      }
    } catch (error) {
      setError('خطا در ارتباط با سرور');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-secondary-900 dark:via-secondary-800 dark:to-secondary-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-primary-200/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-secondary-200/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-accent-200/20 rounded-full blur-2xl animate-pulse delay-500"></div>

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
              ایجاد حساب کاربری
            </h1>
            <p className="text-secondary-600 dark:text-secondary-400">
              به جامعه ما بپیوندید
            </p>
          </div>

          {/* Sign Up Form */}
          <Card className="backdrop-blur-sm bg-white/80 dark:bg-secondary-800/80 border-0 shadow-2xl">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-xl text-secondary-900 dark:text-white">
                ثبت‌نام
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    type="text"
                    placeholder="نام کامل"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    leftIcon={<User className="h-4 w-4" />}
                    required
                    className="bg-white/50 dark:bg-secondary-700/50 border-secondary-200 dark:border-secondary-600 focus:border-primary-500 dark:focus:border-primary-400"
                  />
                </div>

                <div>
                  <Input
                    type="email"
                    placeholder="ایمیل"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    leftIcon={<Mail className="h-4 w-4" />}
                    required
                    className="bg-white/50 dark:bg-secondary-700/50 border-secondary-200 dark:border-secondary-600 focus:border-primary-500 dark:focus:border-primary-400"
                  />
                </div>
                
                <div>
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="رمز عبور"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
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

                <div>
                  <Input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="تکرار رمز عبور"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    leftIcon={<Lock className="h-4 w-4" />}
                    rightIcon={
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="text-secondary-500 hover:text-secondary-700 dark:hover:text-secondary-300 transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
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

                {success && (
                  <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                    <div className="flex items-center justify-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <p className="text-sm text-green-600 dark:text-green-400 text-center">
                        {success}
                      </p>
                    </div>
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
                      در حال ایجاد حساب...
                    </>
                  ) : (
                    <>
                      ایجاد حساب کاربری
                      <ArrowRight className="h-4 w-4 mr-2" />
                    </>
                  )}
                </Button>
              </form>

              {/* Sign In Link */}
              <div className="text-center pt-4">
                <p className="text-secondary-600 dark:text-secondary-400">
                  قبلاً حساب کاربری دارید؟{' '}
                  <Link 
                    href="/auth/signin" 
                    className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold transition-colors"
                  >
                    وارد شوید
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

          {/* Benefits */}
          <div className="mt-8 p-4 bg-white/50 dark:bg-secondary-800/50 rounded-xl backdrop-blur-sm">
            <h3 className="text-sm font-semibold text-secondary-900 dark:text-white mb-3 text-center">
              مزایای عضویت
            </h3>
            <div className="space-y-2 text-xs text-secondary-600 dark:text-secondary-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-3 w-3 text-green-500" />
                <span>ایجاد و مدیریت پست‌های شخصی</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-3 w-3 text-green-500" />
                <span>تعامل با سایر کاربران</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-3 w-3 text-green-500" />
                <span>دسترسی به آمار و تحلیل‌ها</span>
              </div>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
}
