import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/stats - دریافت آمار کلی بلاگ
export async function GET() {
  try {
    // Get total users
    const totalUsers = await prisma.user.count();

    // Get total posts
    const totalPosts = await prisma.post.count();

    // Get published posts
    const publishedPosts = await prisma.post.count({
      where: { published: true }
    });

    // Get draft posts
    const draftPosts = await prisma.post.count({
      where: { published: false }
    });

    // Get total comments
    const totalComments = await prisma.comment.count();

    // Get total likes
    const totalLikes = await prisma.like.count();

    // Get total views
    const totalViews = await prisma.view.count();

    // Get featured posts count
    const featuredPosts = await prisma.post.count({
      where: { featured: true, published: true }
    });

    // Get posts by category (tags)
    const postsByCategory = await prisma.post.groupBy({
      by: ['tags'],
      where: { published: true },
      _count: { id: true }
    });

    // Transform category stats
    const categoryStats = postsByCategory
      .flatMap(item => item.tags)
      .reduce((acc, tag) => {
        acc[tag] = (acc[tag] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

    // Get recent activity (last 7 days)
    const lastWeek = new Date();
    lastWeek.setDate(lastWeek.getDate() - 7);

    const recentPosts = await prisma.post.count({
      where: {
        createdAt: { gte: lastWeek },
        published: true
      }
    });

    const recentComments = await prisma.comment.count({
      where: {
        createdAt: { gte: lastWeek }
      }
    });

    const recentUsers = await prisma.user.count({
      where: {
        createdAt: { gte: lastWeek }
      }
    });

    return NextResponse.json({
      overview: {
        totalUsers,
        totalPosts,
        publishedPosts,
        draftPosts,
        totalComments,
        totalLikes,
        totalViews,
        featuredPosts
      },
      categories: categoryStats,
      recentActivity: {
        posts: recentPosts,
        comments: recentComments,
        users: recentUsers,
        period: '7 روز گذشته'
      }
    });

  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json(
      { error: 'خطا در دریافت آمار' },
      { status: 500 }
    );
  }
}
