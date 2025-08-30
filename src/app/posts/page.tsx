'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { PostCard } from '@/components/PostCard';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { 
  Search, 
  Filter, 
  Grid3X3, 
  List, 
  TrendingUp,
  Clock,
  Eye,
  Heart,
  MessageCircle,
  Tag,
  Calendar,
  User,
  ArrowRight,
  Loader2
} from 'lucide-react';

export interface Post {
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
}

const categories = [
  { id: 'all', name: 'همه', count: 0 },
  { id: 'technology', name: 'تکنولوژی', count: 0 },
  { id: 'design', name: 'طراحی', count: 0 },
  { id: 'development', name: 'برنامه‌نویسی', count: 0 },
  { id: 'business', name: 'کسب و کار', count: 0 },
  { id: 'lifestyle', name: 'سبک زندگی', count: 0 }
];

const sortOptions = [
  { id: 'latest', name: 'جدیدترین', icon: <Clock className="h-4 w-4" /> },
  { id: 'oldest', name: 'قدیمی‌ترین', icon: <Clock className="h-4 w-4" /> },
  { id: 'popular', name: 'محبوب‌ترین', icon: <TrendingUp className="h-4 w-4" /> },
  { id: 'most-viewed', name: 'پربازدیدترین', icon: <Eye className="h-4 w-4" /> },
  { id: 'most-liked', name: 'پرلایک‌ترین', icon: <Heart className="h-4 w-4" /> },
  { id: 'most-commented', name: 'پرکامنت‌ترین', icon: <MessageCircle className="h-4 w-4" /> }
];

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSort, setSelectedSort] = useState('latest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  });

  // Get all unique tags from posts
  const allTags = Array.from(new Set(posts.flatMap(post => post.tags)));

  // Fetch posts from API
  const fetchPosts = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const params = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
        search: searchQuery,
        category: selectedCategory,
        tags: selectedTags.join(','),
        sort: selectedSort
      });

      const response = await fetch(`/api/posts?${params}`);
      
      if (!response.ok) {
        throw new Error('خطا در دریافت پست‌ها');
      }

      const data = await response.json();
      setPosts(data.posts);
      setFilteredPosts(data.posts);
      setPagination(data.pagination);

      // Update category counts
      if (data.posts.length > 0) {
        updateCategoryCounts(data.posts);
      }

    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطا در دریافت پست‌ها');
      setPosts([]);
      setFilteredPosts([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Update category counts based on actual posts
  const updateCategoryCounts = (posts: Post[]) => {
    const counts = categories.map(cat => ({ ...cat }));
    posts.forEach(post => {
      post.tags.forEach(tag => {
        const category = counts.find(cat => 
          cat.id.toLowerCase() === tag.toLowerCase()
        );
        if (category) {
          category.count++;
        }
      });
    });
    // Update "all" count
    counts[0].count = posts.length;
  };

  // Handle search and filtering
  useEffect(() => {
    let filtered = [...posts];

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.author.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(post =>
        post.tags.some(tag => tag.toLowerCase().includes(selectedCategory.toLowerCase()))
      );
    }

    // Filter by selected tags
    if (selectedTags.length > 0) {
      filtered = filtered.filter(post =>
        selectedTags.some(tag => post.tags.includes(tag))
      );
    }

    setFilteredPosts(filtered);
  }, [posts, searchQuery, selectedCategory, selectedTags]);

  // Fetch posts when filters change
  useEffect(() => {
    fetchPosts();
  }, [selectedSort, pagination.page]);

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => tag !== tag)
        : [...prev, tag]
    );
  };

  const handleLike = async (postId: string) => {
    try {
      const response = await fetch(`/api/posts/${postId}/like`, {
        method: 'POST'
      });

      if (response.ok) {
        const result = await response.json();
        
        // Update post like count
        setPosts(prev =>
          prev.map(post =>
            post.id === postId
              ? { 
                  ...post, 
                  likes: result.liked ? post.likes + 1 : post.likes - 1 
                }
              : post
          )
        );
      }
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  const handleView = (postId: string) => {
    // View is automatically recorded when visiting the post page
    setPosts(prev =>
      prev.map(post =>
        post.id === postId
          ? { ...post, views: post.views + 1 }
          : post
      )
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedTags([]);
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  if (isLoading && posts.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-secondary-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <Loader2 className="h-12 w-12 animate-spin text-primary-600 mx-auto mb-4" />
              <p className="text-secondary-600 dark:text-secondary-400">
                در حال بارگذاری پست‌ها...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-secondary-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 dark:text-white mb-6">
            پست‌های بلاگ
          </h1>
          <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-3xl mx-auto">
            {posts.length > 0 
              ? 'مجموعه‌ای از بهترین مقالات و محتوای آموزشی در حوزه‌های مختلف'
              : 'هنوز پستی منتشر نشده است. اولین پست خود را بنویسید!'
            }
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                {/* Search */}
                <div className="lg:col-span-2">
              <Input
                    placeholder="جستجو در پست‌ها، نویسندگان و تگ‌ها..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                    leftIcon={<Search className="h-4 w-4" />}
                    variant="search"
                  />
          </div>

                {/* Category Filter */}
                <div>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-800 text-secondary-900 dark:text-secondary-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                  >
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name} ({category.count})
                      </option>
                    ))}
                  </select>
        </div>

                {/* Sort */}
                <div>
                  <select
                    value={selectedSort}
                    onChange={(e) => setSelectedSort(e.target.value)}
                    className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-800 text-secondary-900 dark:text-secondary-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.name}
                      </option>
                    ))}
                  </select>
                    </div>
                  </div>

              {/* Tags Filter */}
              {allTags.length > 0 && (
                <div className="mt-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Tag className="h-4 w-4 text-secondary-500" />
                    <span className="text-sm font-medium text-secondary-700 dark:text-secondary-300">
                      فیلتر بر اساس تگ:
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {allTags.map((tag) => (
                      <Badge
                        key={tag}
                        variant={selectedTags.includes(tag) ? "default" : "outline"}
                        className="cursor-pointer hover:scale-105 transition-transform"
                        onClick={() => handleTagToggle(tag)}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-sm text-secondary-600 dark:text-secondary-400">
              {filteredPosts.length} پست یافت شد
            </span>
            {(searchQuery || selectedCategory !== 'all' || selectedTags.length > 0) && (
              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
              >
                پاک کردن فیلترها
              </Button>
            )}
          </div>
          
          <div className="flex items-center gap-2">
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

        {/* Error Display */}
        {error && (
          <Card className="mb-6 border-red-200 dark:border-red-800">
            <CardContent className="p-6 text-center">
              <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
              <Button onClick={fetchPosts} variant="outline">
                تلاش مجدد
              </Button>
            </CardContent>
              </Card>
        )}

        {/* Posts Grid/List */}
        {filteredPosts.length > 0 ? (
          <div className={
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
          }>
            {filteredPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                variant={viewMode === 'list' ? 'compact' : 'default'}
                showActions={true}
                onLike={handleLike}
                onView={handleView}
              />
            ))}
          </div>
        ) : !isLoading && (
          <Card className="text-center py-12">
            <CardContent>
              <div className="w-16 h-16 bg-secondary-100 dark:bg-secondary-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-secondary-400" />
              </div>
              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
                پستی یافت نشد
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400 mb-4">
                {posts.length === 0 
                  ? 'هنوز پستی منتشر نشده است. اولین پست خود را بنویسید!'
                  : 'با تغییر فیلترها یا عبارت جستجو، دوباره امتحان کنید'
                }
              </p>
              {posts.length === 0 ? (
                <Link href="/create">
                  <Button>شروع نوشتن</Button>
                </Link>
              ) : (
                <Button variant="outline" onClick={clearFilters}>
                  پاک کردن فیلترها
                </Button>
              )}
            </CardContent>
          </Card>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            <Button
              variant="outline"
              size="sm"
              disabled={pagination.page === 1}
              onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
            >
              قبلی
            </Button>
            
            <span className="text-sm text-secondary-600 dark:text-secondary-400">
              صفحه {pagination.page} از {pagination.pages}
            </span>
            
            <Button
              variant="outline"
              size="sm"
              disabled={pagination.page === pagination.pages}
              onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
            >
              بعدی
            </Button>
        </div>
        )}
      </div>
    </div>
  );
}
