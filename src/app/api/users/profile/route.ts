import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// GET /api/users/profile - دریافت پروفایل کاربر
export async function GET() {
  try {
    console.log('Profile API called');
    
    const session = await getServerSession(authOptions);
    console.log('Session in API:', session);
    console.log('Session user:', session?.user);
    
    if (!session?.user?.id) {
      console.log('No session or user ID');
      return NextResponse.json(
        { error: 'برای مشاهده پروفایل باید وارد حساب کاربری خود شوید' },
        { status: 401 }
      );
    }

    // Get user profile
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        bio: true,
        role: true,
        createdAt: true,
        updatedAt: true
      }
    });

    if (!user) {
      return NextResponse.json(
        { error: 'کاربر یافت نشد' },
        { status: 404 }
      );
    }

    // Get user's posts statistics
    const totalPosts = await prisma.post.count({
      where: { authorId: session.user.id }
    });

    const publishedPosts = await prisma.post.count({
      where: { 
        authorId: session.user.id,
        published: true
      }
    });

    const draftPosts = await prisma.post.count({
      where: { 
        authorId: session.user.id,
        published: false
      }
    });

    // Get total views from views table
    const totalViews = await prisma.view.count({
      where: {
        post: {
          authorId: session.user.id
        }
      }
    });

    // Get total likes received
    const totalLikes = await prisma.like.count({
      where: {
        post: {
          authorId: session.user.id
        }
      }
    });

    // Get total comments received
    const totalComments = await prisma.comment.count({
      where: {
        post: {
          authorId: session.user.id
        }
      }
    });

    // Get total comments made by user
    const totalCommentsMade = await prisma.comment.count({
      where: { userId: session.user.id }
    });

    // Get total likes given by user
    const totalLikesGiven = await prisma.like.count({
      where: { userId: session.user.id }
    });

    // Get recent posts
    const recentPosts = await prisma.post.findMany({
      where: { authorId: session.user.id },
      select: {
        id: true,
        title: true,
        published: true,
        createdAt: true,
        updatedAt: true,
        _count: {
          select: {
            views: true,
            likes: true,
            comments: true
          }
        }
      },
      orderBy: { updatedAt: 'desc' },
      take: 5
    });

    // Get recent comments
    const recentComments = await prisma.comment.findMany({
      where: { userId: session.user.id },
      select: {
        id: true,
        content: true,
        createdAt: true,
        post: {
          select: {
            id: true,
            title: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: 5
    });

    // Transform recent posts
    const transformedPosts = recentPosts.map(post => ({
      id: post.id,
      title: post.title,
      published: post.published,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
      views: post._count.views || 0,
      likes: post._count.likes || 0,
      comments: post._count.comments || 0
    }));

    // Transform recent comments
    const transformedComments = recentComments.map(comment => ({
      id: comment.id,
      content: comment.content,
      createdAt: comment.createdAt,
      post: comment.post
    }));

    return NextResponse.json({
      user,
      statistics: {
        totalPosts,
        publishedPosts,
        draftPosts,
        totalViews,
        totalLikes,
        totalComments,
        totalCommentsMade,
        totalLikesGiven
      },
      recentPosts: transformedPosts,
      recentComments: transformedComments
    });

  } catch (error) {
    console.error('Error fetching user profile:', error);
    return NextResponse.json(
      { error: 'خطا در دریافت پروفایل کاربر' },
      { status: 500 }
    );
  }
}

// PUT /api/users/profile - به‌روزرسانی پروفایل کاربر
export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'برای به‌روزرسانی پروفایل باید وارد حساب کاربری خود شوید' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { name, bio, image } = body;

    // Validation
    if (name && (name.length < 2 || name.length > 50)) {
      return NextResponse.json(
        { error: 'نام باید بین 2 تا 50 کاراکتر باشد' },
        { status: 400 }
      );
    }

    if (bio && bio.length > 500) {
      return NextResponse.json(
        { error: 'بیوگرافی نمی‌تواند بیشتر از 500 کاراکتر باشد' },
        { status: 400 }
      );
    }

    // Update user profile
    const updatedUser = await prisma.user.update({
      where: { id: session.user.id },
      data: {
        name: name || undefined,
        bio: bio || undefined,
        image: image || undefined
      },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        bio: true,
        role: true,
        createdAt: true,
        updatedAt: true
      }
    });

    return NextResponse.json({
      message: 'پروفایل با موفقیت به‌روزرسانی شد',
      user: updatedUser
    });

  } catch (error) {
    console.error('Error updating user profile:', error);
    return NextResponse.json(
      { error: 'خطا در به‌روزرسانی پروفایل' },
      { status: 500 }
    );
  }
}
