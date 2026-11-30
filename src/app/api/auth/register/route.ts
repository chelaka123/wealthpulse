import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { hashPassword, signToken, COOKIE_NAME } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const { name, email, password, currency } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'Name, email, and password are required' }, { status: 400 });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      return NextResponse.json({ error: 'An account with this email already exists' }, { status: 409 });
    }

    const hashedPassword = await hashPassword(password);

    // Create user with default starter structure
    const user = await prisma.user.create({
      data: {
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
        currency: currency || 'Rs.',
        currentSavings: 3000,
        targetEmergencyFund: 12000,
        // Starter sample income so they have a clean base to edit
        incomes: {
          create: [
            {
              name: 'Primary Job Salary',
              type: 'JOB_SALARY',
              amount: 5500,
              frequency: 'MONTHLY',
              isTaxDeducted: true,
            },
          ],
        },
        // Starter expenses
        expenses: {
          create: [
            {
              category: 'RENT_HOUSING',
              title: 'Apartment Rent',
              amount: 1600,
              frequency: 'MONTHLY',
              dueDateDay: 1,
            },
            {
              category: 'UTILITIES',
              title: 'Electricity & Internet',
              amount: 180,
              frequency: 'MONTHLY',
              dueDateDay: 15,
            },
          ],
        },
        // Starter investment goal
        investments: {
          create: [
            {
              title: 'Wealth Growth & Financial Freedom',
              targetWealth: 500000,
              initialInvestment: 5000,
              monthlyContribution: 1000,
              expectedAnnualReturn: 9.0,
              riskProfile: 'BALANCED',
            },
          ],
        },
      },
    });

    const token = await signToken({
      userId: user.id,
      email: user.email,
      name: user.name,
    });

    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        currency: user.currency,
      },
    });

    response.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error: any) {
    console.error('Registration error:', error);
    return NextResponse.json({ error: error.message || 'Registration failed' }, { status: 500 });
  }
}
