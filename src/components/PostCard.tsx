import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { 
  Calendar, 
  Clock, 
  Eye, 
  Heart, 
  MessageCircle, 
  User, 
  Tag,
  ArrowLeft,
  BookOpen
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { faIR } from 'date-fns/locale';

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
}

interface PostCardProps {
  post: Post;
  variant?: 'default' | 'featured' | 'compact';
  showActions?: boolean;
  onLike?: (postId: string) => void;
  onView?: (postId: string) => void;
  isLiked?: boolean;
}

export function PostCard({ 
  post, 
  variant = 'default', 
  showActions = true,
  onLike,
  onView,
  isLiked = false
}: PostCardProps) {
  const handleLike = () => {
    if (onLike) {
      onLike(post.id);
    }
  };

  const handleView = () => {
    if (onView) {
      onView(post.id);
    }
  };

  const formatDate = (date: Date) => {
    return formatDistanceToNow(date, { 
      addSuffix: true, 
      locale: faIR 
    });
  };

  const formatReadTime = (minutes: number) => {
    if (minutes < 1) return 'کمتر از 1 دقیقه';
    if (minutes === 1) return '1 دقیقه';
    return `${minutes} دقیقه`;
  };

  if (variant === 'compact') {
    return (
      <Card className="group hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <Avatar 
                src={post.author.image} 
                fallback={post.author.name}
                size="sm"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-secondary-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
                <Link href={`/posts/${post.id}`}>
                  {post.title}
                </Link>
              </h3>
              <div className="flex items-center gap-2 mt-1 text-xs text-secondary-500 dark:text-secondary-400">
                <span>{post.author.name}</span>
                <span>•</span>
                <span>{formatDate(post.publishedAt)}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (variant === 'featured') {
    return (
      <Card className="group hover:shadow-large transition-all duration-300 hover:-translate-y-2 overflow-hidden">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
          <div className="h-48 bg-gradient-to-br from-primary-600 to-accent-600"></div>
          <div className="absolute bottom-4 left-4 right-4 z-20">
            <div className="flex items-center gap-2 mb-2">
              {post.tags.slice(0, 2).map((tag) => (
                <Badge key={tag} variant="secondary" size="sm">
                  {tag}
                </Badge>
              ))}
            </div>
            <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
              {post.title}
            </h3>
            <p className="text-white/90 text-sm line-clamp-2 mb-3">
              {post.excerpt}
            </p>
            <div className="flex items-center gap-4 text-white/80 text-xs">
              <div className="flex items-center gap-1">
                <User className="h-3 w-3" />
                <span>{post.author.name}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{formatReadTime(post.readTime)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Eye className="h-3 w-3" />
                <span>{post.views.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar 
                src={post.author.image} 
                fallback={post.author.name}
                size="sm"
              />
              <div>
                <p className="text-sm font-medium text-secondary-900 dark:text-white">
                  {post.author.name}
                </p>
                <p className="text-xs text-secondary-500 dark:text-secondary-400">
                  {formatDate(post.publishedAt)}
                </p>
              </div>
            </div>
            <Link href={`/posts/${post.id}`}>
              <Button variant="outline" size="sm">
                ادامه مطلب
                <ArrowLeft className="h-4 w-4 mr-2" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="group hover:shadow-medium transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar 
              src={post.author.image} 
              fallback={post.author.name}
              size="md"
            />
            <div>
              <p className="font-semibold text-secondary-900 dark:text-white">
                {post.author.name}
              </p>
              <div className="flex items-center gap-2 text-sm text-secondary-500 dark:text-secondary-400">
                <Calendar className="h-3 w-3" />
                <span>{formatDate(post.publishedAt)}</span>
              </div>
            </div>
          </div>
          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {post.tags.slice(0, 2).map((tag) => (
                <Badge key={tag} variant="outline" size="sm">
                  <Tag className="h-3 w-3 mr-1" />
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-secondary-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors mb-2 line-clamp-2">
            <Link href={`/posts/${post.id}`}>
              {post.title}
            </Link>
          </h3>
          <p className="text-secondary-600 dark:text-secondary-400 line-clamp-3 text-sm leading-relaxed">
            {post.excerpt}
          </p>
        </div>

        <div className="mt-auto">
          <div className="flex items-center justify-between text-sm text-secondary-500 dark:text-secondary-400 mb-4">
            <div className="flex items-center gap-1">
              <BookOpen className="h-4 w-4" />
              <span>{formatReadTime(post.readTime)}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                <span>{post.views.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1">
                <Heart className="h-4 w-4" />
                <span>{post.likes.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageCircle className="h-4 w-4" />
                <span>{post.comments.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {showActions && (
            <div className="flex items-center gap-2">
              <Link href={`/posts/${post.id}`} className="flex-1">
                <Button variant="default" size="sm" className="w-full">
                  ادامه مطلب
                  <ArrowLeft className="h-4 w-4 mr-2" />
                </Button>
              </Link>
              {onLike && (
                <Button
                  variant={isLiked ? "default" : "outline"}
                  size="sm"
                  onClick={handleLike}
                  className={isLiked ? "bg-red-500 hover:bg-red-600" : ""}
                >
                  <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
                </Button>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
