import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function createTestUser() {
  try {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: 'test@example.com' }
    });

    if (existingUser) {
      console.log('کاربر تست قبلاً وجود دارد');
      return;
    }

    // Create test user
    const hashedPassword = await bcrypt.hash('password123', 12);
    
    const user = await prisma.user.create({
      data: {
        name: 'کاربر تست',
        email: 'test@example.com',
        password: hashedPassword,
        bio: 'این یک کاربر تست برای توسعه است',
        role: 'USER'
      }
    });

    console.log('کاربر تست با موفقیت ایجاد شد:', {
      id: user.id,
      name: user.name,
      email: user.email
    });

  } catch (error) {
    console.error('خطا در ایجاد کاربر تست:', error);
  } finally {
    await prisma.$disconnect();
  }
}

createTestUser();
