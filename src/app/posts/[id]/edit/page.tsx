'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { 
  ArrowLeft, 
  Plus, 
  X, 
  Save, 
  Eye, 
  EyeOff,
  BookOpen,
  Tag,
  Calendar,
  User,
  Loader2,
  AlertCircle
} from 'lucide-react';
import Link from 'next/link';

interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    id: string;
    name: string;
    image?: string;
  };
  publishedAt: Date;
  readTime: number;
  views: number;
  likes: number;
  comments: number;
  tags: string[];
  published: boolean;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export default function EditPostPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  
  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    tags: [] as string[],
    published: false
  });

  const [tagInput, setTagInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const postId = params.id as string;

  // Fetch post data
  useEffect(() => {
    const fetchPost = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(`/api/posts/${postId}`);
        
        if (!response.ok) {
          throw new Error('پست یافت نشد');
        }

        const postData = await response.json();
        setPost(postData);
        
        // Check if user is the author
        if (session?.user?.id !== postData.author.id) {
          router.push('/posts');
          return;
        }

        // Initialize form data
        setFormData({
          title: postData.title,
          excerpt: postData.excerpt,
          content: postData.content,
          tags: postData.tags,
          published: postData.published
        });

      } catch (err) {
        setError(err instanceof Error ? err.message : 'خطا در دریافت پست');
      } finally {
        setIsLoading(false);
      }
    };

    if (postId && session) {
      fetchPost();
    }
  }, [postId, session, router]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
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

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'عنوان پست الزامی است';
    } else if (formData.title.length < 10) {
      newErrors.title = 'عنوان باید حداقل 10 کاراکتر باشد';
    }

    if (!formData.excerpt.trim()) {
      newErrors.excerpt = 'خلاصه پست الزامی است';
    } else if (formData.excerpt.length < 50) {
      newErrors.excerpt = 'خلاصه باید حداقل 50 کاراکتر باشد';
    }

    if (!formData.content.trim()) {
      newErrors.content = 'محتوای پست الزامی است';
    } else if (formData.content.length < 100) {
      newErrors.content = 'محتوا باید حداقل 100 کاراکتر باشد';
    }

    if (formData.tags.length === 0) {
      newErrors.tags = 'حداقل یک تگ انتخاب کنید';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSaving(true);
    
    try {
      const response = await fetch(`/api/posts/${postId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const result = await response.json();
        router.push(`/posts/${postId}`);
      } else {
        const error = await response.json();
        setErrors({ submit: error.error || 'خطا در به‌روزرسانی پست' });
      }
    } catch (error) {
      setErrors({ submit: 'خطا در ارتباط با سرور' });
    } finally {
      setIsSaving(false);
    }
  };

  const calculateReadTime = (content: string) => {
    const wordsPerMinute = 200;
    const words = content.trim().split(/\s+/).length;
    return Math.ceil(words / wordsPerMinute);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-secondary-900 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <Loader2 className="h-12 w-12 animate-spin text-primary-600 mx-auto mb-4" />
              <p className="text-secondary-600 dark:text-secondary-400">
                در حال بارگذاری پست...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-secondary-900 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center py-12">
            <CardContent>
              <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
                خطا در بارگذاری پست
              </h2>
              <p className="text-secondary-600 dark:text-secondary-400 mb-6">
                {error || 'پست یافت نشد'}
              </p>
              <div className="flex gap-4 justify-center">
                <Button onClick={() => router.back()}>
                  بازگشت
                </Button>
                <Link href="/posts">
                  <Button variant="outline">
                    مشاهده همه پست‌ها
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-secondary-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Link href={`/posts/${postId}`}>
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                بازگشت
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-secondary-900 dark:text-white">
              ویرایش پست
            </h1>
          </div>
          <p className="text-secondary-600 dark:text-secondary-400">
            پست خود را ویرایش کنید و تغییرات را ذخیره کنید
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  ویرایش پست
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
                      <p className="text-sm text-red-600 dark:text-red-400">
                        {errors.content}
                      </p>
                    )}
                    <p className="text-xs text-secondary-500 dark:text-secondary-400">
                      زمان مطالعه: {calculateReadTime(formData.content)} دقیقه
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-secondary-900 dark:text-white">
                      تگ‌ها
                    </label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="تگ جدید اضافه کنید..."
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        rightIcon={
                          <Button
                            type="button"
                            size="sm"
                            onClick={handleAddTag}
                            className="h-8 px-2"
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        }
                        className="flex-1"
                      />
                    </div>
                    {formData.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {formData.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="gap-1">
                            <Tag className="h-3 w-3" />
                            {tag}
                            <button
                              type="button"
                              onClick={() => handleRemoveTag(tag)}
                              className="hover:text-red-500 transition-colors"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                    )}
                    {errors.tags && (
                      <p className="text-sm text-red-600 dark:text-red-400">
                        {errors.tags}
                      </p>
                    )}
                  </div>

                  {/* Submit */}
                  <div className="flex items-center gap-4 pt-4">
                    <Button
                      type="submit"
                      size="lg"
                      loading={isSaving}
                      className="flex-1"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      {isSaving ? 'در حال ذخیره...' : 'ذخیره تغییرات'}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      onClick={() => setShowPreview(!showPreview)}
                    >
                      {showPreview ? (
                        <>
                          <EyeOff className="h-4 w-4 mr-2" />
                          مخفی کردن پیش‌نمایش
                        </>
                      ) : (
                        <>
                          <Eye className="h-4 w-4 mr-2" />
                          پیش‌نمایش
                        </>
                      )}
                    </Button>
                  </div>

                  {errors.submit && (
                    <p className="text-sm text-red-600 dark:text-red-400 text-center">
                      {errors.submit}
                    </p>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Post Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">تنظیمات پست</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-secondary-600 dark:text-secondary-400">
                    انتشار فوری
                  </span>
                  <Button
                    variant={formData.published ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFormData(prev => ({ ...prev, published: !prev.published }))}
                  >
                    {formData.published ? 'بله' : 'خیر'}
                  </Button>
                </div>
                
                <div className="pt-4 border-t border-secondary-200 dark:border-secondary-700">
                  <p className="text-xs text-secondary-500 dark:text-secondary-400">
                    {formData.published 
                      ? 'پست بلافاصله منتشر خواهد شد'
                      : 'پست به عنوان پیش‌نویس ذخیره می‌شود'
                    }
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Post Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">اطلاعات پست</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm text-secondary-600 dark:text-secondary-400 space-y-2">
                  <p>• تاریخ ایجاد: {new Date(post.createdAt).toLocaleDateString('fa-IR')}</p>
                  <p>• آخرین ویرایش: {new Date(post.updatedAt).toLocaleDateString('fa-IR')}</p>
                  <p>• بازدید: {post.views.toLocaleString()}</p>
                  <p>• لایک: {post.likes.toLocaleString()}</p>
                  <p>• کامنت: {post.comments.toLocaleString()}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Preview Modal */}
        {showPreview && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-secondary-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-secondary-900 dark:text-white">
                    پیش‌نمایش پست
                  </h2>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowPreview(false)}
                  >
                    <X className="h-4 w-4 mr-2" />
                    بستن
                  </Button>
                </div>
                
                <div className="prose prose-lg max-w-none dark:prose-invert">
                  <h1>{formData.title || 'عنوان پست'}</h1>
                  <p className="text-lg text-secondary-600 dark:text-secondary-400">
                    {formData.excerpt || 'خلاصه پست'}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-secondary-500 dark:text-secondary-400 mb-6">
                    <span className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {post.author.name}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date().toLocaleDateString('fa-IR')}
                    </span>
                    <span className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      {calculateReadTime(formData.content)} دقیقه
                    </span>
                  </div>
                  <div className="whitespace-pre-wrap">
                    {formData.content || 'محتوای پست اینجا نمایش داده می‌شود...'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
