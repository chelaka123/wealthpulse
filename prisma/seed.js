const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('wealthpulse2026', 10);

  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@wealthpulse.io' },
    update: {},
    create: {
      name: 'Alex Rivera',
      email: 'demo@wealthpulse.io',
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
            extraMonthlyPayment: 150,
          },
          {
            name: 'University Student Loan',
            totalPrincipal: 38000,
            remainingBalance: 12800,
            interestRate: 4.2,
            monthlyEMI: 390,
            termMonthsTotal: 120,
            monthsRemaining: 36,
            extraMonthlyPayment: 100,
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
            expectedAnnualReturn: 9.6,
            riskProfile: 'BALANCED',
          },
        ],
      },
    },
  });

  console.log('Seed completed successfully for user:', demoUser.email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
