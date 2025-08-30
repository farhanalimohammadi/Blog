import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create test user
  const hashedPassword = await bcrypt.hash('password123', 12);
  
  const user = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      name: 'کاربر تست',
      password: hashedPassword,
      bio: 'این یک کاربر تست است',
      role: 'USER'
    }
  });

  console.log('✅ User created:', user.email);

  // Create test posts
  const post1 = await prisma.post.upsert({
    where: { id: 'post-1' },
    update: {},
    create: {
      id: 'post-1',
      title: 'پست تست اول',
      excerpt: 'این یک پست تست است برای بررسی عملکرد سیستم',
      content: 'این محتوای کامل پست تست اول است. در این پست ما قصد داریم عملکرد سیستم کامنت‌گذاری و لایک را بررسی کنیم.',
      tags: ['تست', 'پست', 'نمونه'],
      published: true,
      featured: false,
      readTime: 3,
      publishedAt: new Date(),
      authorId: user.id
    }
  });

  const post2 = await prisma.post.upsert({
    where: { id: 'post-2' },
    update: {},
    create: {
      id: 'post-2',
      title: 'پست تست دوم',
      excerpt: 'پست تست دوم برای بررسی آمار',
      content: 'این محتوای کامل پست تست دوم است. این پست برای بررسی آمار و ارقام در پروفایل کاربر ایجاد شده است.',
      tags: ['تست', 'آمار', 'پروفایل'],
      published: true,
      featured: true,
      readTime: 5,
      publishedAt: new Date(),
      authorId: user.id
    }
  });

  console.log('✅ Posts created:', post1.title, post2.title);

  // Create test comments
  const comment1 = await prisma.comment.create({
    data: {
      content: 'این یک کامنت تست است',
      postId: post1.id,
      userId: user.id
    }
  });

  const comment2 = await prisma.comment.create({
    data: {
      content: 'کامنت تست دوم',
      postId: post1.id,
      userId: user.id
    }
  });

  const reply1 = await prisma.comment.create({
    data: {
      content: 'این یک پاسخ به کامنت است',
      postId: post1.id,
      userId: user.id,
      parentId: comment1.id
    }
  });

  console.log('✅ Comments created');

  // Create test likes
  await prisma.like.create({
    data: {
      postId: post1.id,
      userId: user.id
    }
  });

  await prisma.like.create({
    data: {
      postId: post2.id,
      userId: user.id
    }
  });

  console.log('✅ Likes created');

  // Create test views
  await prisma.view.create({
    data: {
      postId: post1.id,
      userIp: '127.0.0.1',
      userId: user.id
    }
  });

  await prisma.view.create({
    data: {
      postId: post1.id,
      userIp: '127.0.0.2',
      userId: user.id
    }
  });

  await prisma.view.create({
    data: {
      postId: post2.id,
      userIp: '127.0.0.3',
      userId: user.id
    }
  });

  console.log('✅ Views created');

  console.log('🎉 Database seeded successfully!');
  console.log('📊 Test data summary:');
  console.log(`   - User: ${user.name} (${user.email})`);
  console.log(`   - Posts: ${post1.title}, ${post2.title}`);
  console.log(`   - Comments: ${comment1.content}, ${comment2.content}`);
  console.log(`   - Replies: ${reply1.content}`);
  console.log(`   - Likes: 2`);
  console.log(`   - Views: 3`);
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
