import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// PUT /api/posts/[id]/comments/[commentId] - ویرایش کامنت
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; commentId: string }> }
) {
  const { commentId } = await params;
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'برای ویرایش کامنت باید وارد حساب کاربری خود شوید' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { content } = body;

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

    // Check if comment exists and user owns it
    const comment = await prisma.comment.findUnique({
      where: { id: commentId },
      select: { userId: true }
    });

    if (!comment) {
      return NextResponse.json(
        { error: 'کامنت یافت نشد' },
        { status: 404 }
      );
    }

    if (comment.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'شما نمی‌توانید این کامنت را ویرایش کنید' },
        { status: 403 }
      );
    }

    // Update comment
    const updatedComment = await prisma.comment.update({
      where: { id: commentId },
      data: { content: content.trim() },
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
      message: 'کامنت با موفقیت به‌روزرسانی شد',
      comment: updatedComment
    });

  } catch (error) {
    console.error('Error updating comment:', error);
    return NextResponse.json(
      { error: 'خطا در به‌روزرسانی کامنت' },
      { status: 500 }
    );
  }
}

// DELETE /api/posts/[id]/comments/[commentId] - حذف کامنت
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; commentId: string }> }
) {
  const { commentId } = await params;
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'برای حذف کامنت باید وارد حساب کاربری خود شوید' },
        { status: 401 }
      );
    }

    // Check if comment exists
    const comment = await prisma.comment.findUnique({
      where: { id: commentId },
      include: {
        post: {
          select: { authorId: true }
        }
      }
    });

    if (!comment) {
      return NextResponse.json(
        { error: 'کامنت یافت نشد' },
        { status: 404 }
      );
    }

    // Check if user owns the comment or is the post author
    if (comment.userId !== session.user.id && comment.post.authorId !== session.user.id) {
      return NextResponse.json(
        { error: 'شما نمی‌توانید این کامنت را حذف کنید' },
        { status: 403 }
      );
    }

    // Delete comment (cascade will handle replies)
    await prisma.comment.delete({
      where: { id: commentId }
    });

    return NextResponse.json({
      message: 'کامنت با موفقیت حذف شد'
    });

  } catch (error) {
    console.error('Error deleting comment:', error);
    return NextResponse.json(
      { error: 'خطا در حذف کامنت' },
      { status: 500 }
    );
  }
}
