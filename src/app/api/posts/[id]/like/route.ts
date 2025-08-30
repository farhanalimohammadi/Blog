import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// POST /api/posts/[id]/like - لایک/آنلایک کردن پست
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: postId } = await params;
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'برای لایک کردن باید وارد حساب کاربری خود شوید' },
        { status: 401 }
      );
    }

    // Check if post exists and is published
    const post = await prisma.post.findUnique({
      where: { id: postId },
      select: { published: true }
    });

    if (!post) {
      return NextResponse.json(
        { error: 'پست یافت نشد' },
        { status: 404 }
      );
    }

    if (!post.published) {
      return NextResponse.json(
        { error: 'نمی‌توان پست منتشر نشده را لایک کرد' },
        { status: 400 }
      );
    }

    // Use session user ID directly
    const userId = session.user.id;

    // Check if user already liked the post
    const existingLike = await prisma.like.findUnique({
      where: {
        postId_userId: {
          postId,
          userId: userId
        }
      }
    });

    if (existingLike) {
      // Unlike the post
      await prisma.like.delete({
        where: {
          postId_userId: {
            postId,
            userId: userId
          }
        }
      });

      return NextResponse.json({
        message: 'لایک حذف شد',
        liked: false
      });
    } else {
      // Like the post
      await prisma.like.create({
        data: {
          postId,
          userId: userId
        }
      });

      return NextResponse.json({
        message: 'پست لایک شد',
        liked: true
      });
    }

  } catch (error) {
    console.error('Error toggling like:', error);
    return NextResponse.json(
      { error: 'خطا در لایک کردن' },
      { status: 500 }
    );
  }
}

// GET /api/posts/[id]/like - بررسی وضعیت لایک کاربر
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: postId } = await params;
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json({ liked: false });
    }

    const userId = session.user.id;

    // Check if user liked the post
    const like = await prisma.like.findUnique({
      where: {
        postId_userId: {
          postId,
          userId: userId
        }
      }
    });

    return NextResponse.json({
      liked: !!like
    });

  } catch (error) {
    console.error('Error checking like status:', error);
    return NextResponse.json({ liked: false });
  }
}
