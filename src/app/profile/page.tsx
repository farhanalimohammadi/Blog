'use client';

import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { 
  Edit3, 
  Save, 
  X, 
  BookOpen, 
  Eye, 
  Heart, 
  MessageCircle, 
  Calendar,
  FileText,
  Clock,
  Star,
  Loader2,
  AlertCircle
} from 'lucide-react';
import Link from 'next/link';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  image?: string;
  bio?: string;
  role: string;
  createdAt: Date;
  updatedAt: Date;
  statistics: {
    totalPosts: number;
    publishedPosts: number;
    draftPosts: number;
    totalViews: number;
    totalLikes: number;
    totalComments: number;
    totalCommentsMade: number;
    totalLikesGiven: number;
  };
}

interface UserPost {
  id: string;
  title: string;
  published: boolean;
  featured: boolean;
  readTime: number;
  createdAt: Date;
  updatedAt: Date;
  publishedAt?: Date;
  tags: string[];
  views: number;
  likes: number;
  comments: number;
}

interface UserComment {
  id: string;
  content: string;
  createdAt: Date;
  post: {
    id: string;
    title: string;
  };
}

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [statistics, setStatistics] = useState<any>(null);
  const [recentPosts, setRecentPosts] = useState<UserPost[]>([]);
  const [recentComments, setRecentComments] = useState<UserComment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: '',
    bio: '',
    image: ''
  });
  const [isSaving, setIsSaving] = useState(false);

  // Fetch profile data
  useEffect(() => {
    console.log('Profile page useEffect - Status:', status);
    console.log('Profile page useEffect - Session:', session);
    
    const fetchProfile = async () => {
      if (status === 'authenticated' && session?.user?.id) {
        try {
          setIsLoading(true);
          setError(null);
          
          console.log('Fetching profile for user:', session.user.id);

          const response = await fetch('/api/users/profile');
          
          console.log('Response status:', response.status);
          
          if (!response.ok) {
            const errorText = await response.text();
            console.error('Response error:', errorText);
            throw new Error(`خطا در دریافت پروفایل: ${response.status}`);
          }

          const data = await response.json();
          console.log('Profile API response:', data);
          
          if (data.user) {
            setProfile(data.user);
            setStatistics(data.statistics);
            setRecentPosts(data.recentPosts || []);
            setRecentComments(data.recentComments || []);
            
            // Initialize edit data
            setEditData({
              name: data.user.name || '',
              bio: data.user.bio || '',
              image: data.user.image || ''
            });
          } else {
            throw new Error('داده‌های پروفایل ناقص است');
          }

        } catch (err) {
          console.error('Profile fetch error:', err);
          setError(err instanceof Error ? err.message : 'خطا در دریافت پروفایل');
        } finally {
          setIsLoading(false);
        }
      } else {
        console.log('Not authenticated or no user ID');
        console.log('Status:', status);
        console.log('Session:', session);
        console.log('User ID:', session?.user?.id);
      }
    };

    if (status === 'unauthenticated') {
      console.log('Redirecting to signin');
      router.push('/auth/signin');
      return;
    }
    
    if (status === 'authenticated' && session?.user?.id) {
      console.log('Calling fetchProfile');
      fetchProfile();
    } else if (status === 'loading') {
      console.log('Still loading...');
    } else {
      console.log('Unexpected state:', { status, session: !!session, userId: session?.user?.id });
    }
  }, [status, session, router]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setEditData({
      name: profile?.name || '',
      bio: profile?.bio || '',
      image: profile?.image || ''
    });
    setIsEditing(false);
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      
      const response = await fetch('/api/users/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editData),
      });

      if (response.ok) {
        const result = await response.json();
        setProfile(prev => prev ? { ...prev, ...result.user } : null);
        setIsEditing(false);
      } else {
        const error = await response.json();
        setError(error.error || 'خطا در به‌روزرسانی پروفایل');
      }
    } catch (error) {
      setError('خطا در ارتباط با سرور');
    } finally {
      setIsSaving(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setEditData(prev => ({ ...prev, [field]: value }));
  };

  // Loading state
  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-secondary-900 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <Loader2 className="h-12 w-12 animate-spin text-primary-600 mx-auto mb-4" />
              <p className="text-secondary-600 dark:text-secondary-400">
                در حال بررسی وضعیت ورود...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-secondary-900 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <Loader2 className="h-12 w-12 animate-spin text-primary-600 mx-auto mb-4" />
              <p className="text-secondary-600 dark:text-secondary-400">
                در حال بارگذاری پروفایل...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-secondary-900 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center py-12">
            <CardContent>
              <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
                خطا در بارگذاری پروفایل
              </h2>
              <p className="text-secondary-600 dark:text-secondary-400 mb-6">
                {error}
              </p>
              <div className="space-y-3">
                <Button onClick={() => window.location.reload()}>
                  تلاش مجدد
                </Button>
                <Button variant="outline" onClick={() => router.push('/auth/signin')}>
                  ورود به سیستم
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // No profile data
  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-secondary-900 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center py-12">
            <CardContent>
              <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
                پروفایل یافت نشد
              </h2>
              <p className="text-secondary-600 dark:text-secondary-400 mb-6">
                لطفاً ابتدا وارد حساب کاربری خود شوید
              </p>
              <Button onClick={() => router.push('/auth/signin')}>
                ورود به سیستم
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-secondary-900 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-2">
            پروفایل کاربری
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            مدیریت پروفایل و مشاهده آمار فعالیت‌های شما
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Section */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <Avatar 
                    src={profile.image} 
                    alt={profile.name}
                    size="xl"
                    fallback={profile.name}
                  />
                </div>
                <CardTitle className="text-xl">{profile.name}</CardTitle>
                <p className="text-sm text-secondary-500 dark:text-secondary-400">
                  {profile.email}
                </p>
                <Badge variant="secondary" className="mt-2">
                  {profile.role === 'ADMIN' ? 'مدیر' : 
                   profile.role === 'MODERATOR' ? 'ناظر' : 'کاربر'}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                {profile.bio && (
                  <div>
                    <h4 className="font-semibold text-secondary-900 dark:text-white mb-2">
                      بیوگرافی
                    </h4>
                    <p className="text-sm text-secondary-600 dark:text-secondary-400">
                      {profile.bio}
                    </p>
                  </div>
                )}
                
                <div className="pt-4 border-t border-secondary-200 dark:border-secondary-700">
                  <div className="text-sm text-secondary-500 dark:text-secondary-400 space-y-1">
                    <p>عضو از: {new Date(profile.createdAt).toLocaleDateString('fa-IR')}</p>
                    <p>آخرین به‌روزرسانی: {new Date(profile.updatedAt).toLocaleDateString('fa-IR')}</p>
                  </div>
                </div>

                {!isEditing ? (
                  <Button onClick={handleEdit} className="w-full">
                    <Edit3 className="h-4 w-4 mr-2" />
                    ویرایش پروفایل
                  </Button>
                ) : (
                  <div className="space-y-3">
                    <Input
                      placeholder="نام"
                      value={editData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                    />
                    <Input
                      placeholder="بیوگرافی"
                      value={editData.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                    />
                    <Input
                      placeholder="آدرس تصویر"
                      value={editData.image}
                      onChange={(e) => handleInputChange('image', e.target.value)}
                    />
                    <div className="flex gap-2">
                      <Button onClick={handleSave} disabled={isSaving} className="flex-1">
                        {isSaving ? (
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <Save className="h-4 w-4 mr-2" />
                        )}
                        ذخیره
                      </Button>
                      <Button variant="outline" onClick={handleCancel}>
                        <X className="h-4 w-4 mr-2" />
                        لغو
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Statistics Section */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  آمار فعالیت‌ها
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                    <BookOpen className="h-8 w-8 text-primary-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-primary-600">
                      {statistics?.totalPosts || 0}
                    </div>
                    <div className="text-sm text-secondary-600 dark:text-secondary-400">
                      کل پست‌ها
                    </div>
                  </div>
                  
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <FileText className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-green-600">
                      {statistics?.publishedPosts || 0}
                    </div>
                    <div className="text-sm text-secondary-600 dark:text-secondary-400">
                      منتشر شده
                    </div>
                  </div>
                  
                  <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                    <Clock className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-yellow-600">
                      {statistics?.draftPosts || 0}
                    </div>
                    <div className="text-sm text-secondary-600 dark:text-secondary-400">
                      پیش‌نویس
                    </div>
                  </div>
                  
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <Eye className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-blue-600">
                      {statistics?.totalViews?.toLocaleString() || 0}
                    </div>
                    <div className="text-sm text-secondary-600 dark:text-secondary-400">
                      کل بازدید
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
                  <div className="text-center p-3 bg-secondary-50 dark:bg-secondary-800 rounded-lg">
                    <Heart className="h-6 w-6 text-red-500 mx-auto mb-1" />
                    <div className="text-lg font-semibold text-secondary-900 dark:text-white">
                      {statistics?.totalLikes?.toLocaleString() || 0}
                    </div>
                    <div className="text-xs text-secondary-500 dark:text-secondary-400">
                      لایک دریافت شده
                    </div>
                  </div>
                  
                  <div className="text-center p-4 bg-secondary-50 dark:bg-secondary-800 rounded-lg">
                    <MessageCircle className="h-6 w-6 text-blue-500 mx-auto mb-1" />
                    <div className="text-lg font-semibold text-secondary-900 dark:text-white">
                      {statistics?.totalComments?.toLocaleString() || 0}
                    </div>
                    <div className="text-xs text-secondary-500 dark:text-secondary-400">
                      کامنت دریافت شده
                    </div>
                  </div>
                  
                  <div className="text-center p-3 bg-secondary-50 dark:bg-secondary-800 rounded-lg">
                    <Star className="h-6 w-6 text-yellow-500 mx-auto mb-1" />
                    <div className="text-lg font-semibold text-secondary-900 dark:text-white">
                      {statistics?.totalLikesGiven?.toLocaleString() || 0}
                    </div>
                    <div className="text-xs text-secondary-500 dark:text-secondary-400">
                      لایک داده شده
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Posts Section */}
        {recentPosts.length > 0 && (
          <div className="mt-8">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    آخرین پست‌ها
                  </CardTitle>
                  <Link href="/dashboard">
                    <Button variant="outline" size="sm">
                      مشاهده همه
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentPosts.map((post) => (
                    <div key={post.id} className="flex items-center justify-between p-4 bg-secondary-50 dark:bg-secondary-800 rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-semibold text-secondary-900 dark:text-white mb-1">
                          {post.title}
                        </h3>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline" className="text-xs">
                            {post.published ? 'منتشر شده' : 'پیش‌نویس'}
                          </Badge>
                          {post.featured && (
                            <Badge variant="default" className="text-xs">
                              ویژه
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-xs text-secondary-500 dark:text-secondary-400">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(post.createdAt).toLocaleDateString('fa-IR')}
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {post.views} بازدید
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart className="h-3 w-3" />
                            {post.likes} لایک
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageCircle className="h-3 w-3" />
                            {post.comments} کامنت
                          </span>
                        </div>
                      </div>
                      <Badge variant={post.published ? "default" : "secondary"}>
                        {post.published ? 'منتشر شده' : 'پیش‌نویس'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Recent Comments Section */}
        {recentComments.length > 0 && (
          <div className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  آخرین کامنت‌ها
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentComments.map((comment) => (
                    <div key={comment.id} className="p-4 bg-secondary-50 dark:bg-secondary-800 rounded-lg">
                      <p className="text-secondary-700 dark:text-secondary-300 mb-2">
                        {comment.content}
                      </p>
                      <div className="flex items-center justify-between text-sm text-secondary-500 dark:text-secondary-400">
                        <span>در پست: {comment.post.title}</span>
                        <span>{new Date(comment.createdAt).toLocaleDateString('fa-IR')}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
