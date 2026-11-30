import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { hashPassword, signToken, COOKIE_NAME } from '@/lib/auth';

const DEMO_EMAIL = 'demo@wealthpulse.io';

export async function POST() {
  try {
    let demoUser = await prisma.user.findUnique({
      where: { email: DEMO_EMAIL },
      include: {
        incomes: true,
        expenses: true,
        loans: true,
        investments: true,
      },
    });

    const hashedPassword = await hashPassword('wealthpulse2026');

    if (!demoUser) {
      demoUser = await prisma.user.create({
        data: {
          name: 'Alex Rivera',
          email: DEMO_EMAIL,
          password: hashedPassword,
          currency: '$',
          currentSavings: 18500,
          targetEmergencyFund: 25000,
          incomes: {
            create: [
              {
                name: 'Lead Software Engineer (Day Job)',
                type: 'JOB_SALARY',
                amount: 7200,
                frequency: 'MONTHLY',
                isTaxDeducted: true,
                notes: 'Net take-home pay after health insurance & 401k match',
              },
              {
                name: 'UI/UX Design Consulting (Side Business)',
                type: 'SIDE_BUSINESS',
                amount: 1650,
                frequency: 'MONTHLY',
                isTaxDeducted: false,
                notes: 'Client retainer and weekend design sprints',
              },
              {
                name: 'Dividend & ETF Income',
                type: 'DIVIDENDS',
                amount: 280,
                frequency: 'MONTHLY',
                isTaxDeducted: true,
                notes: 'Quarterly dividend reinvestment payout',
              },
            ],
          },
          expenses: {
            create: [
              {
                category: 'RENT_HOUSING',
                title: 'Modern 2BR Apartment Rent',
                amount: 2150,
                frequency: 'MONTHLY',
                dueDateDay: 1,
                isEssential: true,
              },
              {
                category: 'UTILITIES',
                title: 'Power, Water & Heating',
                amount: 175,
                frequency: 'MONTHLY',
                dueDateDay: 12,
                isEssential: true,
              },
              {
                category: 'SUBSCRIPTIONS',
                title: 'Fiber Gigabit Internet & Mobile',
                amount: 135,
                frequency: 'MONTHLY',
                dueDateDay: 18,
                isEssential: true,
              },
              {
                category: 'GROCERIES',
                title: 'Groceries & Meal Preps',
                amount: 680,
                frequency: 'MONTHLY',
                isEssential: true,
              },
              {
                category: 'SUBSCRIPTIONS',
                title: 'SaaS, Streaming & Gym Membership',
                amount: 145,
                frequency: 'MONTHLY',
                dueDateDay: 5,
                isEssential: false,
              },
              {
                category: 'TRANSPORT',
                title: 'Car Insurance & Maintenance',
                amount: 190,
                frequency: 'MONTHLY',
                dueDateDay: 20,
                isEssential: true,
              },
            ],
          },
          loans: {
            create: [
              {
                name: 'EV Car Auto Loan',
                totalPrincipal: 32000,
                remainingBalance: 17400,
                interestRate: 4.9,
                monthlyEMI: 560,
                termMonthsTotal: 60,
                monthsRemaining: 34,
                extraMonthlyPayment: 150, // Extra $150 accelerated payment
              },
              {
                name: 'University Student Loan',
                totalPrincipal: 38000,
                remainingBalance: 12800,
                interestRate: 4.2,
                monthlyEMI: 390,
                termMonthsTotal: 120,
                monthsRemaining: 36,
                extraMonthlyPayment: 100, // Extra $100 accelerated payment
              },
            ],
          },
          investments: {
            create: [
              {
                title: 'Financial Independence & Early Retirement (FIRE)',
                targetWealth: 750000,
                initialInvestment: 35000,
                monthlyContribution: 2200,
                expectedAnnualReturn: 9.6, // S&P 500 historical average
                riskProfile: 'BALANCED',
              },
            ],
          },
        },
        include: {
          incomes: true,
          expenses: true,
          loans: true,
          investments: true,
        },
      });
    }

    const token = await signToken({
      userId: demoUser.id,
      email: demoUser.email,
      name: demoUser.name,
    });

    const response = NextResponse.json({
      success: true,
      user: {
        id: demoUser.id,
        email: demoUser.email,
        name: demoUser.name,
        currency: demoUser.currency,
      },
    });

    response.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error: any) {
    console.error('Demo login error:', error);
    return NextResponse.json({ error: error.message || 'Demo initialization failed' }, { status: 500 });
  }
}
