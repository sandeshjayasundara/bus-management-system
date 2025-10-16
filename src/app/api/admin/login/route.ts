import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { AdminRole } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const { email, password, role } = await request.json();

    // In a real application, passwords should be hashed
    // For demo purposes, we'll use simple comparison
    const adminUser = await prisma.adminUser.findFirst({
      where: {
        email: email,
        role: role as AdminRole
      }
    });

    if (!adminUser || adminUser.password !== password) {
      return NextResponse.json(
        { error: 'Invalid credentials or role' },
        { status: 401 }
      );
    }

    // Return user data (excluding password)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...userWithoutPassword } = adminUser;
    
    return NextResponse.json(userWithoutPassword);
  } catch (error) {
    console.error('Login error:', error);
    
    // Fallback demo login for development
    const { email, password, role } = await request.json();
    
    const demoAccounts = [
      { id: 1, email: 'ctb@admin.lk', password: 'ctb123', name: 'CTB Administrator', role: 'CTB_ADMIN' },
      { id: 2, email: 'private@admin.lk', password: 'private123', name: 'Private Bus Administrator', role: 'PRIVATE_ADMIN' },
      { id: 3, email: 'admin@admin.lk', password: 'admin123', name: 'General Administrator', role: 'GENERAL' }
    ];

    const demoUser = demoAccounts.find(acc => 
      acc.email === email && 
      acc.password === password && 
      acc.role === role
    );

    if (!demoUser) {
      return NextResponse.json(
        { error: 'Invalid credentials or role' },
        { status: 401 }
      );
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...userWithoutPassword } = demoUser;
    return NextResponse.json({
      ...userWithoutPassword,
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }
}