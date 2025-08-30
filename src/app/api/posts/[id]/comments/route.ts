import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// GET /api/posts/[id]/comments - دریافت کامنت‌های یک پست
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const postId = id;

    // Check if post exists and is published
    const post = await prisma.post.findUnique({
      where: { id: postId },
      select: { published: true, authorId: true }
    });

    if (!post) {
      return NextResponse.json(
        { error: 'پست یافت نشد' },
        { status: 404 }
      );
    }

    // Get session for author check
    const session = await getServerSession(authOptions);
    const isAuthor = session?.user?.id === post.authorId;

    // If post is not published, only author can see comments
    if (!post.published && !isAuthor) {
      return NextResponse.json(
        { error: 'دسترسی غیرمجاز' },
        { status: 403 }
      );
    }

    // Get comments with nested replies
    const comments = await prisma.comment.findMany({
      where: {
        postId,
        parentId: null // Only top-level comments
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true
          }
        },
        replies: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                image: true
              }
            }
          },
          orderBy: { createdAt: 'asc' }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({ comments });

  } catch (error) {
    console.error('Error fetching comments:', error);
    return NextResponse.json(
      { error: 'خطا در دریافت کامنت‌ها' },
      { status: 500 }
    );
  }
}

// POST /api/posts/[id]/comments - ایجاد کامنت جدید
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'برای کامنت گذاری باید وارد حساب کاربری خود شوید' },
        { status: 401 }
      );
    }

    const postId = id;
    const body = await request.json();
    const { content, parentId } = body;

    // Validation
    if (!content || content.trim().length < 3) {
      return NextResponse.json(
        { error: 'محتوی کامنت باید حداقل 3 کاراکتر باشد' },
        { status: 400 }
      );
    }

    if (content.length > 1000) {
      return NextResponse.json(
        { error: 'محتوی کامنت نمی‌تواند بیشتر از 1000 کاراکتر باشد' },
        { status: 400 }
      );
    }

    // Check if post exists and is published
    const post = await prisma.post.findUnique({
      where: { id: postId },
      select: { published: true, authorId: true }
    });

    if (!post) {
      return NextResponse.json(
        { error: 'پست یافت نشد' },
        { status: 404 }
      );
    }

    // If post is not published, only author can comment
    if (!post.published && session.user.id !== post.authorId) {
      return NextResponse.json(
        { error: 'نمی‌توانید روی پیش‌نویس کامنت بگذارید' },
        { status: 403 }
      );
    }

    // If this is a reply, check if parent comment exists
    if (parentId) {
      const parentComment = await prisma.comment.findUnique({
        where: { id: parentId },
        select: { postId: true }
      });

      if (!parentComment || parentComment.postId !== postId) {
        return NextResponse.json(
          { error: 'کامنت والد یافت نشد' },
          { status: 404 }
        );
      }
    }

    // Create comment
    const comment = await prisma.comment.create({
      data: {
        content: content.trim(),
        postId,
        userId: session.user.id,
        parentId: parentId || null
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true
          }
        }
      }
    });

    return NextResponse.json({
      message: 'کامنت با موفقیت اضافه شد',
      comment
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating comment:', error);
    return NextResponse.json(
      { error: 'خطا در ایجاد کامنت' },
      { status: 500 }
    );
  }
}


