import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getSessionUser } from '@/lib/auth';
import { calculateCashFlowMetrics } from '@/lib/finance-calculations';

export async function GET() {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const [user, incomes, expenses, loans, investments] = await Promise.all([
      prisma.user.findUnique({
        where: { id: session.id },
        select: {
          id: true,
          name: true,
          email: true,
          currency: true,
          currentSavings: true,
          targetEmergencyFund: true,
          avatarUrl: true,
          bio: true,
          jobTitle: true,
          githubUrl: true,
          linkedinUrl: true,
          twitterUrl: true,
        },
      }),
      prisma.incomeSource.findMany({
        where: { userId: session.id },
        orderBy: { amount: 'desc' },
      }),
      prisma.expense.findMany({
        where: { userId: session.id },
        orderBy: { amount: 'desc' },
      }),
      prisma.loan.findMany({
        where: { userId: session.id },
        orderBy: { remainingBalance: 'desc' },
      }),
      prisma.investmentPlan.findMany({
        where: { userId: session.id },
        orderBy: { targetWealth: 'desc' },
      }),
    ]);

    const metrics = calculateCashFlowMetrics(incomes, expenses, loans);

    return NextResponse.json({
      user,
      incomes,
      expenses,
      loans,
      investments,
      metrics,
    });
  } catch (error: any) {
    console.error('Fetch financials error:', error);
    return NextResponse.json({ error: error.message || 'Failed to fetch financial data' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { action, payload } = body;

    switch (action) {
      case 'ADD_INCOME': {
        const item = await prisma.incomeSource.create({
          data: {
            userId: session.id,
            name: payload.name,
            type: payload.type || 'JOB_SALARY',
            amount: parseFloat(payload.amount),
            frequency: payload.frequency || 'MONTHLY',
            isTaxDeducted: payload.isTaxDeducted ?? true,
            notes: payload.notes || null,
          },
        });
        return NextResponse.json({ success: true, item });
      }

      case 'DELETE_INCOME': {
        await prisma.incomeSource.delete({
          where: { id: payload.id, userId: session.id },
        });
        return NextResponse.json({ success: true });
      }

      case 'ADD_EXPENSE': {
        const item = await prisma.expense.create({
          data: {
            userId: session.id,
            title: payload.title,
            category: payload.category || 'UTILITIES',
            amount: parseFloat(payload.amount),
            frequency: payload.frequency || 'MONTHLY',
            dueDateDay: payload.dueDateDay ? parseInt(payload.dueDateDay) : null,
            isEssential: payload.isEssential ?? true,
          },
        });
        return NextResponse.json({ success: true, item });
      }

      case 'DELETE_EXPENSE': {
        await prisma.expense.delete({
          where: { id: payload.id, userId: session.id },
        });
        return NextResponse.json({ success: true });
      }

      case 'ADD_LOAN': {
        const principal = parseFloat(payload.totalPrincipal);
        const balance = parseFloat(payload.remainingBalance || payload.totalPrincipal);
        const rate = parseFloat(payload.interestRate);
        const emi = parseFloat(payload.monthlyEMI);
        const totalMonths = parseInt(payload.termMonthsTotal);
        const remainingMonths = parseInt(payload.monthsRemaining || payload.termMonthsTotal);
        const extraPayment = payload.extraMonthlyPayment ? parseFloat(payload.extraMonthlyPayment) : 0;

        const item = await prisma.loan.create({
          data: {
            userId: session.id,
            name: payload.name,
            totalPrincipal: principal,
            remainingBalance: balance,
            interestRate: rate,
            monthlyEMI: emi,
            termMonthsTotal: totalMonths,
            monthsRemaining: remainingMonths,
            extraMonthlyPayment: extraPayment,
          },
        });
        return NextResponse.json({ success: true, item });
      }

      case 'UPDATE_LOAN_EXTRA': {
        const item = await prisma.loan.update({
          where: { id: payload.id, userId: session.id },
          data: {
            extraMonthlyPayment: parseFloat(payload.extraMonthlyPayment),
          },
        });
        return NextResponse.json({ success: true, item });
      }

      case 'DELETE_LOAN': {
        await prisma.loan.delete({
          where: { id: payload.id, userId: session.id },
        });
        return NextResponse.json({ success: true });
      }

      case 'ADD_INVESTMENT': {
        const item = await prisma.investmentPlan.create({
          data: {
            userId: session.id,
            title: payload.title,
            targetWealth: parseFloat(payload.targetWealth),
            initialInvestment: parseFloat(payload.initialInvestment || 0),
            monthlyContribution: parseFloat(payload.monthlyContribution),
            expectedAnnualReturn: parseFloat(payload.expectedAnnualReturn),
            riskProfile: payload.riskProfile || 'BALANCED',
          },
        });
        return NextResponse.json({ success: true, item });
      }

      case 'UPDATE_INVESTMENT': {
        const item = await prisma.investmentPlan.update({
          where: { id: payload.id, userId: session.id },
          data: {
            title: payload.title,
            targetWealth: parseFloat(payload.targetWealth),
            initialInvestment: parseFloat(payload.initialInvestment || 0),
            monthlyContribution: parseFloat(payload.monthlyContribution),
            expectedAnnualReturn: parseFloat(payload.expectedAnnualReturn),
            riskProfile: payload.riskProfile || 'BALANCED',
          },
        });
        return NextResponse.json({ success: true, item });
      }

      case 'DELETE_INVESTMENT': {
        await prisma.investmentPlan.delete({
          where: { id: payload.id, userId: session.id },
        });
        return NextResponse.json({ success: true });
      }

      case 'UPDATE_PROFILE_SETTINGS': {
        const user = await prisma.user.update({
          where: { id: session.id },
          data: {
            currentSavings: payload.currentSavings !== undefined ? parseFloat(payload.currentSavings) : undefined,
            targetEmergencyFund: payload.targetEmergencyFund !== undefined ? parseFloat(payload.targetEmergencyFund) : undefined,
            currency: payload.currency || undefined,
          },
        });
        return NextResponse.json({ success: true, user });
      }

      default:
        return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
    }
  } catch (error: any) {
    console.error('Financials action error:', error);
    return NextResponse.json({ error: error.message || 'Operation failed' }, { status: 500 });
  }
}
