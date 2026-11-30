const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const email = 'chelaka2009@gmail.com';
  const rawPassword = 'Sanahas@2005';
  const hashedPassword = await bcrypt.hash(rawPassword, 10);

  // Upsert user account
  const user = await prisma.user.upsert({
    where: { email },
    update: {
      password: hashedPassword,
    },
    create: {
      name: 'Chelaka',
      email: email,
      password: hashedPassword,
      currency: '$',
      currentSavings: 12500,
      targetEmergencyFund: 20000,
      incomes: {
        create: [
          {
            name: 'Primary Job Salary',
            type: 'JOB_SALARY',
            amount: 6200,
            frequency: 'MONTHLY',
            isTaxDeducted: true,
            notes: 'Primary monthly employment take-home paycheck',
          },
          {
            name: 'Side Business & Freelancing',
            type: 'SIDE_BUSINESS',
            amount: 1400,
            frequency: 'MONTHLY',
            isTaxDeducted: false,
            notes: 'Client retainers and online projects',
          },
          {
            name: 'Passive Investments & Dividends',
            type: 'DIVIDENDS',
            amount: 250,
            frequency: 'MONTHLY',
            isTaxDeducted: true,
            notes: 'Quarterly ETF dividend reinvestment',
          },
        ],
      },
      expenses: {
        create: [
          {
            category: 'RENT_HOUSING',
            title: 'Monthly Rent / Housing',
            amount: 1850,
            frequency: 'MONTHLY',
            dueDateDay: 1,
            isEssential: true,
          },
          {
            category: 'UTILITIES',
            title: 'Electricity, Water & Gas',
            amount: 160,
            frequency: 'MONTHLY',
            dueDateDay: 10,
            isEssential: true,
          },
          {
            category: 'SUBSCRIPTIONS',
            title: 'High-Speed Internet & Mobile Plan',
            amount: 110,
            frequency: 'MONTHLY',
            dueDateDay: 15,
            isEssential: true,
          },
          {
            category: 'GROCERIES',
            title: 'Groceries & Household Essentials',
            amount: 550,
            frequency: 'MONTHLY',
            isEssential: true,
          },
          {
            category: 'SUBSCRIPTIONS',
            title: 'Digital Tools & Cloud Subscriptions',
            amount: 95,
            frequency: 'MONTHLY',
            dueDateDay: 5,
            isEssential: false,
          },
        ],
      },
      loans: {
        create: [
          {
            name: 'Vehicle / Auto Loan',
            totalPrincipal: 24000,
            remainingBalance: 14200,
            interestRate: 5.2,
            monthlyEMI: 480,
            termMonthsTotal: 60,
            monthsRemaining: 32,
            extraMonthlyPayment: 150, // Extra $150 accelerated payment
          },
          {
            name: 'Personal / Education Loan',
            totalPrincipal: 18000,
            remainingBalance: 8600,
            interestRate: 4.8,
            monthlyEMI: 320,
            termMonthsTotal: 60,
            monthsRemaining: 28,
            extraMonthlyPayment: 100, // Extra $100 accelerated payment
          },
        ],
      },
      investments: {
        create: [
          {
            title: 'Financial Independence & Long-Term Freedom Fund',
            targetWealth: 500000,
            initialInvestment: 15000,
            monthlyContribution: 1600,
            expectedAnnualReturn: 9.6, // S&P 500 historical average
            riskProfile: 'BALANCED',
          },
        ],
      },
    },
  });

  console.log(`Account successfully created/updated for ${user.email} (ID: ${user.id})`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
