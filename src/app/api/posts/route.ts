import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// GET /api/posts - دریافت لیست پست‌ها
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const search = searchParams.get('search') || '';
    const category = searchParams.get('category') || '';
    const tags = searchParams.get('tags') || '';
    const sort = searchParams.get('sort') || 'latest';
    const published = searchParams.get('published') !== 'false'; // default true

    const skip = (page - 1) * limit;

    // Build where clause
    const where: {
      published: boolean;
      OR?: Array<{
        title?: { contains: string; mode: 'insensitive' };
        excerpt?: { contains: string; mode: 'insensitive' };
        content?: { contains: string; mode: 'insensitive' };
        author?: { name: { contains: string; mode: 'insensitive' } };
      }>;
      tags?: { has?: string; hasSome?: string[] };
    } = {
      published: published
    };

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { excerpt: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } },
        { author: { name: { contains: search, mode: 'insensitive' } } }
      ];
    }

    if (category && category !== 'all') {
      where.tags = { has: category };
    }

    if (tags) {
      const tagArray = tags.split(',').map(tag => tag.trim());
      where.tags = { hasSome: tagArray };
    }

    // Build orderBy clause
    let orderBy: Record<string, unknown> = {};
    switch (sort) {
      case 'latest':
        orderBy = { publishedAt: 'desc' };
        break;
      case 'oldest':
        orderBy = { publishedAt: 'asc' };
        break;
      case 'popular':
        orderBy = { likes: { _count: 'desc' } };
        break;
      case 'most-viewed':
        orderBy = { views: { _count: 'desc' } };
        break;
      case 'most-commented':
        orderBy = { comments: { _count: 'desc' } };
        break;
      default:
        orderBy = { publishedAt: 'desc' };
    }

    // Get posts with counts
    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where,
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
        },
        orderBy,
        skip,
        take: limit
      }),
      prisma.post.count({ where })
    ]);

    // Transform posts to match frontend interface
    const transformedPosts = posts.map(post => ({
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
      featured: post.featured
    }));

    return NextResponse.json({
      posts: transformedPosts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Error fetching posts:', error);
    return NextResponse.json(
      { error: 'خطا در دریافت پست‌ها' },
      { status: 500 }
    );
  }
}

// POST /api/posts - ایجاد پست جدید
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'برای ایجاد پست باید وارد حساب کاربری خود شوید' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { title, excerpt, content, tags, published } = body;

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

    // Calculate read time (average 200 words per minute)
    const wordCount = content.trim().split(/\s+/).length;
    const readTime = Math.ceil(wordCount / 200);

    // Create post
    const post = await prisma.post.create({
      data: {
        title,
        excerpt,
        content,
        tags: tags || [],
        published,
        readTime,
        publishedAt: published ? new Date() : null,
        authorId: session.user.id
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
      message: published ? 'پست با موفقیت منتشر شد' : 'پیش‌نویس ذخیره شد',
      post: {
        id: post.id,
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        author: post.author,
        publishedAt: post.publishedAt || post.createdAt,
        readTime: post.readTime,
        views: 0,
        likes: 0,
        comments: 0,
        tags: post.tags,
        published: post.published,
        featured: post.featured
      }
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating post:', error);
    return NextResponse.json(
      { error: 'خطا در ایجاد پست' },
      { status: 500 }
    );
  }
}
