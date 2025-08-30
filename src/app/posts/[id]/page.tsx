'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { 
  ArrowLeft, 
  Heart, 
  MessageCircle, 
  Eye, 
  Calendar, 
  User, 
  Tag, 
  BookOpen,
  Edit,
  Trash2,
  Send,
  Loader2,
  AlertCircle
} from 'lucide-react';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { faIR } from 'date-fns/locale';

interface Comment {
  id: string;
  content: string;
  createdAt: Date;
  user: {
    id: string;
    name: string;
    image?: string;
  };
  replies?: Comment[];
}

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

export default function PostPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLiked, setIsLiked] = useState(false);
  const [commentContent, setCommentContent] = useState('');
  const [replyContent, setReplyContent] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const postId = params.id as string;

  // Fetch post data
  useEffect(() => {
    const fetchPost = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const [postResponse, commentsResponse, likeResponse] = await Promise.all([
          fetch(`/api/posts/${postId}`),
          fetch(`/api/posts/${postId}/comments`),
          fetch(`/api/posts/${postId}/like`)
        ]);

        if (!postResponse.ok) {
          throw new Error('پست یافت نشد');
        }

        const postData = await postResponse.json();
        const commentsData = await commentsResponse.json();
        const likeData = await likeResponse.json();
        
        // Ensure comments have replies array
        const commentsWithReplies = commentsData.comments?.map((comment: any) => ({
          ...comment,
          replies: comment.replies || []
        })) || [];

        setPost(postData);
        setComments(commentsWithReplies);
        setIsLiked(likeData.liked || false);

      } catch (err) {
        setError(err instanceof Error ? err.message : 'خطا در دریافت پست');
        if (err instanceof Error && err.message === 'پست یافت نشد') {
          router.push('/404');
        }
      } finally {
        setIsLoading(false);
      }
    };

    if (postId) {
      fetchPost();
    }
  }, [postId, router]);

  // Handle like/unlike
  const handleLike = async () => {
    if (!session) {
      router.push('/auth/signin');
      return;
    }

    try {
      const response = await fetch(`/api/posts/${postId}/like`, {
        method: 'POST'
      });

      if (response.ok) {
        const result = await response.json();
        setIsLiked(result.liked);
        
        if (post) {
          setPost({
            ...post,
            likes: result.liked ? post.likes + 1 : post.likes - 1
          });
        }
      }
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  // Handle comment submission
  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!session) {
      router.push('/auth/signin');
      return;
    }

    if (!commentContent.trim()) return;

    try {
      setIsSubmitting(true);

      const response = await fetch(`/api/posts/${postId}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content: commentContent.trim() }),
      });

      if (response.ok) {
        const result = await response.json();
        const newComment = {
          ...result.comment,
          replies: []
        };
        setComments(prev => [newComment, ...prev]);
        setCommentContent('');
        
        if (post) {
          setPost({ ...post, comments: post.comments + 1 });
        }
      } else {
        const errorData = await response.json();
        console.error('Comment error:', errorData);
        alert(errorData.error || 'خطا در ارسال کامنت');
      }
    } catch (error) {
      console.error('Error creating comment:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle reply submission
  const handleReplySubmit = async (parentId: string) => {
    if (!session || !replyContent.trim()) return;

    try {
      setIsSubmitting(true);

      const response = await fetch(`/api/posts/${postId}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          content: replyContent.trim(),
          parentId 
        }),
      });

      if (response.ok) {
        const result = await response.json();
        
        // Add reply to the correct parent comment
        setComments(prev => 
          prev.map(comment => 
            comment.id === parentId
              ? { 
                  ...comment, 
                  replies: [...(comment.replies || []), result.comment] 
                }
              : comment
          )
        );
        
        setReplyContent('');
        setReplyingTo(null);
        
    if (post) {
          setPost({ ...post, comments: post.comments + 1 });
        }
      } else {
        const errorData = await response.json();
        console.error('Reply error:', errorData);
        alert(errorData.error || 'خطا در ارسال پاسخ');
      }
    } catch (error) {
      console.error('Error creating reply:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle post deletion
  const handleDelete = async () => {
    if (!confirm('آیا مطمئن هستید که می‌خواهید این پست را حذف کنید؟')) {
      return;
    }

    try {
      const response = await fetch(`/api/posts/${postId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        router.push('/posts');
      }
    } catch (error) {
      console.error('Error deleting post:', error);
    }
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

  const isAuthor = session?.user?.id && 
                   post.author.id === session.user.id;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-secondary-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/posts">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
            بازگشت به لیست پست‌ها
            </Button>
          </Link>
        </div>

        {/* Post Header */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold text-secondary-900 dark:text-white mb-4">
                  {post.title}
                </h1>
                <p className="text-lg text-secondary-600 dark:text-secondary-400 mb-6">
                  {post.excerpt}
                </p>
                
                {/* Post Meta */}
                <div className="flex items-center gap-6 text-sm text-secondary-500 dark:text-secondary-400 mb-4">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>{post.author.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{formatDistanceToNow(new Date(post.publishedAt), { 
                      addSuffix: true, 
                      locale: faIR 
                    })}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    <span>{post.readTime} دقیقه</span>
                </div>
                </div>

                {/* Tags */}
                {post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        <Tag className="h-3 w-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              {/* Author Actions */}
              {isAuthor && (
                <div className="flex gap-2">
                  <Link href={`/posts/${postId}/edit`}>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4 mr-2" />
                      ویرایش
                    </Button>
                  </Link>
                  <Button 
                    variant="destructive" 
                    size="sm"
                    onClick={handleDelete}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    حذف
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
        </Card>

        {/* Post Content */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="prose prose-lg max-w-none dark:prose-invert">
              <div className="whitespace-pre-wrap leading-relaxed">
                {post.content}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Post Stats */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-secondary-600 dark:text-secondary-400">
                  <Eye className="h-5 w-5" />
                  <span>{post.views.toLocaleString()} بازدید</span>
                </div>
                <div className="flex items-center gap-2 text-secondary-600 dark:text-secondary-400">
                  <MessageCircle className="h-5 w-5" />
                  <span>{post.comments.toLocaleString()} کامنت</span>
              </div>
            </div>

              <Button
                variant={isLiked ? "default" : "outline"}
                onClick={handleLike}
                className={isLiked ? "bg-red-500 hover:bg-red-600" : ""}
              >
                <Heart className={`h-5 w-5 mr-2 ${isLiked ? "fill-current" : ""}`} />
                {post.likes.toLocaleString()} لایک
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Comments Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              کامنت‌ها ({post.comments})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {/* Comment Form */}
            {session ? (
              <form onSubmit={handleCommentSubmit} className="mb-8">
                <div className="flex gap-4">
                  <Avatar 
                    src={session.user?.image} 
                    fallback={session.user?.name || 'کاربر'}
                    size="md"
                  />
                  <div className="flex-1">
                    <Input
                      placeholder="نظر خود را بنویسید..."
                      value={commentContent}
                      onChange={(e) => setCommentContent(e.target.value)}
                      disabled={isSubmitting}
                      className="mb-3"
                    />
                    <Button 
                      type="submit" 
                      disabled={isSubmitting || !commentContent.trim()}
                      size="sm"
                    >
                      {isSubmitting ? (
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4 mr-2" />
                      )}
                      ارسال کامنت
                    </Button>
                  </div>
                </div>
              </form>
            ) : (
              <div className="text-center py-6 mb-8">
                <p className="text-secondary-600 dark:text-secondary-400 mb-4">
                  برای کامنت گذاری باید وارد حساب کاربری خود شوید
                </p>
                <Link href="/auth/signin">
                  <Button>ورود</Button>
                </Link>
              </div>
            )}

            {/* Comments List */}
            <div className="space-y-6">
              {comments.length === 0 ? (
                <div className="text-center py-8 text-secondary-500 dark:text-secondary-400">
                  هنوز کامنتی برای این پست نوشته نشده است.
                  اولین کامنت را شما بنویسید!
                </div>
              ) : (
                comments.map((comment) => (
                  <div key={comment.id} className="border-b border-secondary-200 dark:border-secondary-700 pb-6 last:border-b-0">
                    <div className="flex gap-4">
                      <Avatar 
                        src={comment.user.image} 
                        fallback={comment.user.name}
                        size="md"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-semibold text-secondary-900 dark:text-white">
                            {comment.user.name}
                          </span>
                          <span className="text-sm text-secondary-500 dark:text-secondary-400">
                            {formatDistanceToNow(new Date(comment.createdAt), { 
                              addSuffix: true, 
                              locale: faIR 
                            })}
                          </span>
                        </div>
                        <p className="text-secondary-700 dark:text-secondary-300 mb-3">
                          {comment.content}
                        </p>
                        
                        {/* Reply Button */}
                        {session && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                          >
                            پاسخ
                          </Button>
                        )}

                        {/* Reply Form */}
                        {replyingTo === comment.id && (
                          <div className="mt-4 p-4 bg-secondary-50 dark:bg-secondary-800 rounded-lg">
                            <div className="flex gap-3">
                              <Avatar 
                                src={session?.user?.image} 
                                fallback={session?.user?.name || 'کاربر'}
                                size="sm"
                              />
                        <div className="flex-1">
                                <Input
                                  placeholder="پاسخ خود را بنویسید..."
                                  value={replyContent}
                                  onChange={(e) => setReplyContent(e.target.value)}
                                  disabled={isSubmitting}
                                  className="mb-3"
                                />
                                <div className="flex gap-2">
                                  <Button
                                    size="sm"
                                    onClick={() => handleReplySubmit(comment.id)}
                                    disabled={isSubmitting || !replyContent.trim()}
                                  >
                                    {isSubmitting ? (
                                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                    ) : (
                                      <Send className="h-4 w-4 mr-2" />
                                    )}
                                    ارسال پاسخ
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                      setReplyingTo(null);
                                      setReplyContent('');
                                    }}
                                  >
                                    لغو
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Replies */}
                        {comment.replies && comment.replies.length > 0 && (
                          <div className="mt-4 space-y-4">
                            {comment.replies.map((reply) => (
                              <div key={reply.id} className="flex gap-3 pl-8 border-l-2 border-secondary-200 dark:border-secondary-700">
                                <Avatar 
                                  src={reply.user.image} 
                                  fallback={reply.user.name}
                                  size="sm"
                                />
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-2">
                                    <span className="font-semibold text-secondary-900 dark:text-white">
                                      {reply.user.name}
                                    </span>
                                    <span className="text-sm text-secondary-500 dark:text-secondary-400">
                                      {formatDistanceToNow(new Date(reply.createdAt), { 
                                        addSuffix: true, 
                                        locale: faIR 
                                      })}
                                    </span>
                                  </div>
                                  <p className="text-secondary-700 dark:text-secondary-300">
                            {reply.content}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
                    </div>
                  </div>
                ))
              )}
          </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
