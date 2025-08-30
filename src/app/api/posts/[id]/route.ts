import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// GET /api/posts/[id] - دریافت پست خاص
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const userIp = request.headers.get('x-forwarded-for') || 
                   request.headers.get('x-real-ip') || 
                   'unknown';

    // Get post with author and counts
    const post = await prisma.post.findUnique({
      where: { id },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            image: true
          }
        },
        _count: {
          select: {
            likes: true,
            comments: true,
            views: true
          }
        }
      }
    });

    if (!post) {
      return NextResponse.json(
        { error: 'پست یافت نشد' },
        { status: 404 }
      );
    }

    // Only show published posts to non-authors
    const session = await getServerSession(authOptions);
    const isAuthor = session?.user?.id === post.author.id;

    if (!post.published && !isAuthor) {
      return NextResponse.json(
        { error: 'پست یافت نشد' },
        { status: 404 }
      );
    }

    // Record view
    try {
      await prisma.view.upsert({
        where: {
          postId_userIp: {
            postId: id,
            userIp
          }
        },
        update: {
          viewedAt: new Date()
        },
        create: {
          postId: id,
          userIp,
          userId: session?.user?.id || undefined
        }
      });
    } catch (error) {
      console.error('Error recording view:', error);
    }

    // Transform post to match frontend interface
    const transformedPost = {
      id: post.id,
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      author: post.author,
      publishedAt: post.publishedAt || post.createdAt,
      readTime: post.readTime,
      views: post._count.views || 0,
      likes: post._count.likes || 0,
      comments: post._count.comments || 0,
      tags: post.tags,
      published: post.published,
      featured: post.featured,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt
    };

    return NextResponse.json(transformedPost);

  } catch (error) {
    console.error('Error fetching post:', error);
    return NextResponse.json(
      { error: 'خطا در دریافت پست' },
      { status: 500 }
    );
  }
}

// PUT /api/posts/[id] - ویرایش پست
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'برای ویرایش پست باید وارد حساب کاربری خود شوید' },
        { status: 401 }
      );
    }
    const body = await request.json();
    const { title, excerpt, content, tags, published, featured } = body;

    // Check if post exists and user owns it
    const existingPost = await prisma.post.findUnique({
      where: { id },
      select: { authorId: true }
    });

    if (!existingPost) {
      return NextResponse.json(
        { error: 'پست یافت نشد' },
        { status: 404 }
      );
    }

    if (existingPost.authorId !== session.user.id) {
      return NextResponse.json(
        { error: 'شما نمی‌توانید این پست را ویرایش کنید' },
        { status: 403 }
      );
    }

    // Validation
    if (!title || !excerpt || !content) {
      return NextResponse.json(
        { error: 'عنوان، خلاصه و محتوا الزامی هستند' },
        { status: 400 }
      );
    }

    if (title.length < 10) {
      return NextResponse.json(
        { error: 'عنوان باید حداقل 10 کاراکتر باشد' },
        { status: 400 }
      );
    }

    if (excerpt.length < 50) {
      return NextResponse.json(
        { error: 'خلاصه باید حداقل 50 کاراکتر باشد' },
        { status: 400 }
      );
    }

    if (content.length < 100) {
      return NextResponse.json(
        { error: 'محتوا باید حداقل 100 کاراکتر باشد' },
        { status: 400 }
      );
    }

    // Calculate read time
    const wordCount = content.trim().split(/\s+/).length;
    const readTime = Math.ceil(wordCount / 200);

    // Update post
    const updatedPost = await prisma.post.update({
      where: { id },
      data: {
        title,
        excerpt,
        content,
        tags: tags || [],
        published,
        featured: featured || false,
        readTime,
        publishedAt: published ? new Date() : null
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            image: true
          }
        }
      }
    });

    return NextResponse.json({
      message: 'پست با موفقیت به‌روزرسانی شد',
      post: {
        id: updatedPost.id,
        title: updatedPost.title,
        excerpt: updatedPost.excerpt,
        content: updatedPost.content,
        author: updatedPost.author,
        publishedAt: updatedPost.publishedAt || updatedPost.createdAt,
        readTime: updatedPost.readTime,
        views: 0,
        likes: 0,
        comments: 0,
        tags: updatedPost.tags,
        published: updatedPost.published,
        featured: updatedPost.featured
      }
    });

  } catch (error) {
    console.error('Error updating post:', error);
    return NextResponse.json(
      { error: 'خطا در به‌روزرسانی پست' },
      { status: 500 }
    );
  }
}

// DELETE /api/posts/[id] - حذف پست
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'برای حذف پست باید وارد حساب کاربری خود شوید' },
        { status: 401 }
      );
    }

    // Check if post exists and user owns it
    const post = await prisma.post.findUnique({
      where: { id },
      select: { authorId: true }
    });

    if (!post) {
      return NextResponse.json(
        { error: 'پست یافت نشد' },
        { status: 404 }
      );
    }

    if (post.authorId !== session.user.id) {
      return NextResponse.json(
        { error: 'شما نمی‌توانید این پست را حذف کنید' },
        { status: 403 }
      );
    }

    // Delete post (cascade will handle related records)
    await prisma.post.delete({
      where: { id }
    });

    return NextResponse.json({
      message: 'پست با موفقیت حذف شد'
    });

  } catch (error) {
    console.error('Error deleting post:', error);
    return NextResponse.json(
      { error: 'خطا در حذف پست' },
      { status: 500 }
    );
  }
}
