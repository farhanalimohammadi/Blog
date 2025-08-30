'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { 
  BookOpen, 
  Eye, 
  Tag, 
  Clock, 
  Save, 
  EyeOff,
  ArrowLeft
} from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

interface FormData {
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  published: boolean;
}

interface Errors {
  title?: string;
  excerpt?: string;
  content?: string;
  submit?: string;
}

export default function CreatePost() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    title: '',
    excerpt: '',
    content: '',
    tags: [],
    published: false
  });
  
  const [tagInput, setTagInput] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleInputChange = (field: keyof FormData, value: string | boolean | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field as keyof Errors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleAddTag = () => {
    const tag = tagInput.trim();
    if (tag && !formData.tags.includes(tag)) {
      setFormData(prev => ({ ...prev, tags: [...prev.tags, tag] }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData(prev => ({ 
      ...prev, 
      tags: prev.tags.filter(tag => tag !== tagToRemove) 
    }));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Errors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'عنوان الزامی است';
    } else if (formData.title.length < 10) {
      newErrors.title = 'عنوان باید حداقل 10 کاراکتر باشد';
    }

    if (!formData.excerpt.trim()) {
      newErrors.excerpt = 'خلاصه الزامی است';
    } else if (formData.excerpt.length < 50) {
      newErrors.excerpt = 'خلاصه باید حداقل 50 کاراکتر باشد';
    }

    if (!formData.content.trim()) {
      newErrors.content = 'محتوا الزامی است';
    } else if (formData.content.length < 100) {
      newErrors.content = 'محتوا باید حداقل 100 کاراکتر باشد';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const result = await response.json();
        toast.success(result.message || 'پست با موفقیت ایجاد شد');
        router.push('/dashboard');
      } else {
        const error = await response.json();
        setErrors({ submit: error.error || 'خطا در ایجاد پست' });
      }
    } catch (error) {
      setErrors({ submit: 'خطا در ارتباط با سرور' });
    } finally {
      setIsLoading(false);
    }
  };

  const calculateReadTime = (content: string) => {
    const wordsPerMinute = 200;
    const words = content.trim().split(/\s+/).length;
    return Math.ceil(words / wordsPerMinute);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-secondary-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                بازگشت
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-secondary-900 dark:text-white">
              ایجاد پست جدید
            </h1>
          </div>
          <p className="text-secondary-600 dark:text-secondary-400">
            محتوای خود را با جامعه ما به اشتراک بگذارید
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  اطلاعات پست
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Title */}
                  <Input
                    label="عنوان پست"
                    placeholder="عنوان جذاب و توصیفی برای پست خود بنویسید..."
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    error={errors.title}
                    size="lg"
                    required
                  />

                  {/* Excerpt */}
                  <Input
                    label="خلاصه پست"
                    placeholder="خلاصه کوتاه و جذاب از محتوای پست..."
                    value={formData.excerpt}
                    onChange={(e) => handleInputChange('excerpt', e.target.value)}
                    error={errors.excerpt}
                    helperText="این خلاصه در لیست پست‌ها نمایش داده می‌شود"
                    required
                  />

                  {/* Content */}
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-secondary-900 dark:text-white">
                      محتوای پست
                    </label>
                    <textarea
                      className="w-full h-64 px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-secondary-800 text-secondary-900 dark:text-secondary-100 resize-none transition-all duration-200"
                      placeholder="محتوای کامل پست خود را اینجا بنویسید..."
                      value={formData.content}
                      onChange={(e) => handleInputChange('content', e.target.value)}
                      required
                    />
                    {errors.content && (
                      <p className="text-red-500 text-sm">{errors.content}</p>
                    )}
                    <div className="flex items-center justify-between text-sm text-secondary-600 dark:text-secondary-400">
                      <span>حداقل 100 کاراکتر</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {calculateReadTime(formData.content)} دقیقه مطالعه
                      </span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-secondary-900 dark:text-white">
                      برچسب‌ها
                    </label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="برچسب جدید اضافه کنید..."
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        rightIcon={<Tag className="h-4 w-4" />}
                      />
                      <Button 
                        type="button" 
                        onClick={handleAddTag}
                        variant="outline"
                        size="sm"
                      >
                        اضافه
                      </Button>
                    </div>
                    {formData.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {formData.tags.map(tag => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                            <button
                              type="button"
                              onClick={() => handleRemoveTag(tag)}
                              className="ml-2 hover:text-red-500"
                            >
                              ×
                            </button>
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Publish Options */}
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={formData.published}
                        onChange={(e) => handleInputChange('published', e.target.checked)}
                        className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                      />
                      <span className="text-sm text-secondary-700 dark:text-secondary-300">
                        منتشر کردن پست
                      </span>
                    </label>
                  </div>

                  {/* Submit Error */}
                  {errors.submit && (
                    <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                      <p className="text-red-600 dark:text-red-400 text-sm">{errors.submit}</p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowPreview(!showPreview)}
                      disabled={!formData.content.trim()}
                    >
                      {showPreview ? <EyeOff className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
                      {showPreview ? 'مخفی کردن پیش‌نمایش' : 'پیش‌نمایش'}
                    </Button>
                    <Button
                      type="submit"
                      loading={isLoading}
                      disabled={isLoading}
                      className="flex-1"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      {formData.published ? 'انتشار پست' : 'ذخیره پیش‌نویس'}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Preview Card */}
            {showPreview && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="h-5 w-5" />
                    پیش‌نمایش
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg text-secondary-900 dark:text-white">
                        {formData.title || 'عنوان پست'}
                      </h3>
                      <p className="text-secondary-600 dark:text-secondary-400 text-sm mt-1">
                        {formData.excerpt || 'خلاصه پست'}
                      </p>
                    </div>
                    <div className="text-secondary-700 dark:text-secondary-300 text-sm leading-relaxed">
                      {formData.content || 'محتوای پست اینجا نمایش داده می‌شود...'}
                    </div>
                    {formData.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {formData.tags.map(tag => (
                          <Badge key={tag} variant="outline" size="sm">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-sm text-secondary-500">
                      <Clock className="h-4 w-4" />
                      {calculateReadTime(formData.content)} دقیقه مطالعه
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Tips Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">نکات مهم</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-secondary-600 dark:text-secondary-400">
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p>عنوان جذاب و توصیفی انتخاب کنید</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p>خلاصه کوتاه و مفید بنویسید</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p>از برچسب‌های مناسب استفاده کنید</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p>محتوا را قبل از انتشار بررسی کنید</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
