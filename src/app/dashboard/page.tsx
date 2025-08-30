'use client';

import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { 
  BookOpen, 
  Plus, 
  Edit3, 
  Trash2, 
  Eye, 
  Heart, 
  MessageCircle, 
  Calendar,
  Clock,
  Star,
  Search,
  Filter,
  Grid3X3,
  List,
  Loader2,
  AlertCircle,
  TrendingUp,
  FileText,
  Users,
  BarChart3
} from 'lucide-react';
import Link from 'next/link';

interface UserPost {
  id: string;
  title: string;
  excerpt: string;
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

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [posts, setPosts] = useState<UserPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [sortBy, setSortBy] = useState<'updated' | 'created' | 'title'>('updated');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Redirect if not authenticated
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    }
  }, [status, router]);

  // Fetch posts
  useEffect(() => {
    const fetchPosts = async () => {
      if (status === 'authenticated' && session?.user?.id) {
        try {
          setIsLoading(true);
          setError(null);

          const params = new URLSearchParams({
            page: currentPage.toString(),
            limit: '12',
            status: statusFilter,
            search: searchQuery,
            sort: sortBy
          });

          const response = await fetch(`/api/users/posts?${params}`);
          
          if (!response.ok) {
            throw new Error('خطا در دریافت پست‌ها');
          }

          const data = await response.json();
          setPosts(data.posts);
          setTotalPages(data.pagination.pages);

        } catch (err) {
          setError(err instanceof Error ? err.message : 'خطا در دریافت پست‌ها');
        } finally {
          setIsLoading(false);
        }
      }
    };

    fetchPosts();
  }, [status, session, currentPage, statusFilter, searchQuery, sortBy]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const handleStatusFilter = (status: 'all' | 'published' | 'draft') => {
    setStatusFilter(status);
    setCurrentPage(1);
  };

  const handleSort = (sort: 'updated' | 'created' | 'title') => {
    setSortBy(sort);
    setCurrentPage(1);
  };

  const handleDelete = async (postId: string) => {
    if (!confirm('آیا مطمئن هستید که می‌خواهید این پست را حذف کنید؟')) {
      return;
    }

      try {
        const response = await fetch(`/api/posts/${postId}`, {
        method: 'DELETE',
      });

        if (response.ok) {
        setPosts(prev => prev.filter(post => post.id !== postId));
      } else {
        const error = await response.json();
        alert(error.error || 'خطا در حذف پست');
        }
      } catch (error) {
      alert('خطا در ارتباط با سرور');
    }
  };

  const handleToggleFeatured = async (postId: string, currentFeatured: boolean) => {
    try {
      const response = await fetch(`/api/posts/${postId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          featured: !currentFeatured
        }),
      });

      if (response.ok) {
        setPosts(prev => prev.map(post => 
          post.id === postId 
            ? { ...post, featured: !currentFeatured }
            : post
        ));
      } else {
        const error = await response.json();
        alert(error.error || 'خطا در به‌روزرسانی پست');
      }
    } catch (error) {
      alert('خطا در ارتباط با سرور');
    }
  };

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-secondary-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <Loader2 className="h-12 w-12 animate-spin text-primary-600 mx-auto mb-4" />
              <p className="text-secondary-600 dark:text-secondary-400">
                در حال بارگذاری داشبورد...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-secondary-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center py-12">
            <CardContent>
              <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
                خطا در بارگذاری داشبورد
              </h2>
              <p className="text-secondary-600 dark:text-secondary-400 mb-6">
                {error}
              </p>
              <Button onClick={() => window.location.reload()}>
                تلاش مجدد
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-secondary-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-2">
                داشبورد کاربری
          </h1>
              <p className="text-secondary-600 dark:text-secondary-400">
                مدیریت پست‌ها و مشاهده آمار فعالیت‌های شما
              </p>
            </div>
            <Link href="/create">
              <Button size="lg">
                <Plus className="h-4 w-4 mr-2" />
                پست جدید
              </Button>
            </Link>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
                  <BookOpen className="h-6 w-6 text-primary-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">
                    کل پست‌ها
                  </p>
                  <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                    {posts.length}
                  </p>
              </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                  <FileText className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">
                    منتشر شده
                  </p>
                  <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                    {posts.filter(p => p.published).length}
                  </p>
              </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">
                    پیش‌نویس
                  </p>
                  <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                    {posts.filter(p => !p.published).length}
                  </p>
              </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                  <Eye className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">
                    کل بازدید
                  </p>
                  <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                    {posts.reduce((sum, p) => sum + p.views, 0).toLocaleString()}
                  </p>
              </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <form onSubmit={handleSearch} className="flex-1 max-w-md">
                <Input
                  placeholder="جستجو در پست‌ها..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  leftIcon={<Search className="h-4 w-4" />}
                  className="w-full"
                />
              </form>

              {/* Status Filter */}
              <div className="flex gap-2">
                <Button
                  variant={statusFilter === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleStatusFilter('all')}
                >
                  همه
                </Button>
                <Button
                  variant={statusFilter === 'published' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleStatusFilter('published')}
                >
                  منتشر شده
                </Button>
                <Button
                  variant={statusFilter === 'draft' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleStatusFilter('draft')}
                >
                  پیش‌نویس
                </Button>
              </div>

              {/* Sort */}
              <div className="flex gap-2">
                <Button
                  variant={sortBy === 'updated' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleSort('updated')}
                >
                  آخرین ویرایش
                </Button>
                <Button
                  variant={sortBy === 'created' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleSort('created')}
                >
                  تاریخ ایجاد
                </Button>
                <Button
                  variant={sortBy === 'title' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleSort('title')}
                >
                  عنوان
                  </Button>
              </div>

              {/* View Mode */}
              <div className="flex gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Posts Grid/List */}
        {posts.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <BookOpen className="h-16 w-16 text-secondary-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
                هیچ پستی یافت نشد
              </h2>
              <p className="text-secondary-600 dark:text-secondary-400 mb-6">
                {searchQuery || statusFilter !== 'all' 
                  ? 'هیچ پستی با فیلترهای انتخاب شده مطابقت ندارد'
                  : 'هنوز هیچ پستی ایجاد نکرده‌اید'
                }
              </p>
              <Link href="/create">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  ایجاد اولین پست
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className={viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
            : 'space-y-4'
          }>
                {posts.map((post) => (
              <Card key={post.id} className={viewMode === 'list' ? 'flex' : ''}>
                <CardContent className={viewMode === 'list' ? 'flex-1 p-6' : 'p-6'}>
                  <div className={viewMode === 'list' ? 'flex items-center justify-between' : ''}>
                    <div className={viewMode === 'list' ? 'flex-1' : ''}>
                      {/* Post Header */}
                      <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                          <h3 className="font-semibold text-secondary-900 dark:text-white mb-2 line-clamp-2">
                          {post.title}
                        </h3>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant={post.published ? "success" : "warning"}>
                          {post.published ? 'منتشر شده' : 'پیش‌نویس'}
                            </Badge>
                            {post.featured && (
                              <Badge variant="default">
                                <Star className="h-3 w-3 mr-1" />
                                ویژه
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Post Content */}
                      <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>

                      {/* Post Stats */}
                      <div className="flex items-center gap-4 text-xs text-secondary-500 dark:text-secondary-400 mb-4">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(post.updatedAt).toLocaleDateString('fa-IR')}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {post.readTime} دقیقه
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {post.views.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="h-3 w-3" />
                          {post.likes.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageCircle className="h-3 w-3" />
                          {post.comments.toLocaleString()}
                        </span>
                      </div>

                      {/* Tags */}
                      {post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-4">
                          {post.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                          {post.tags.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{post.tags.length - 3}
                            </Badge>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className={viewMode === 'list' 
                      ? 'flex flex-col gap-2 ml-4' 
                      : 'flex gap-2'
                    }>
                      <Link href={`/posts/${post.id}`}>
                        <Button variant="outline" size="sm" className="w-full">
                          <Eye className="h-4 w-4 mr-1" />
                          مشاهده
                        </Button>
                      </Link>
                      <Link href={`/posts/${post.id}/edit`}>
                        <Button variant="outline" size="sm" className="w-full">
                          <Edit3 className="h-4 w-4 mr-1" />
                          ویرایش
                        </Button>
                      </Link>
                      <Button 
                        variant="outline"
                        size="sm"
                        onClick={() => handleToggleFeatured(post.id, post.featured)}
                        className="w-full"
                      >
                        <Star className={`h-4 w-4 mr-1 ${post.featured ? 'text-yellow-500' : ''}`} />
                        {post.featured ? 'حذف ویژه' : 'ویژه'}
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(post.id)}
                        className="w-full"
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        حذف
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
                ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex justify-center">
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                قبلی
              </Button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </Button>
              ))}
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
              >
                بعدی
              </Button>
              </div>
          </div>
        )}
      </div>
    </div>
  );
}
