export interface IncomeItem {
  id: string;
  name: string;
  type: string; // 'JOB_SALARY' | 'SIDE_BUSINESS' | 'FREELANCE' | 'DIVIDENDS' | 'OTHER'
  amount: number;
  frequency: string; // 'MONTHLY' | 'ANNUAL' | 'BI_WEEKLY'
  isTaxDeducted: boolean;
  notes?: string | null;
}

export interface ExpenseItem {
  id: string;
  category: string;
  title: string;
  amount: number;
  frequency: string;
  dueDateDay?: number | null;
  isEssential: boolean;
}

export interface LoanItem {
  id: string;
  name: string;
  totalPrincipal: number;
  remainingBalance: number;
  interestRate: number; // Annual % e.g. 6.5
  monthlyEMI: number;
  termMonthsTotal: number;
  monthsRemaining: number;
  extraMonthlyPayment: number;
  startDate?: Date | null;
}

export interface InvestmentPlanItem {
  id: string;
  title: string;
  targetWealth: number;
  initialInvestment: number;
  monthlyContribution: number;
  expectedAnnualReturn: number; // e.g. 9.5
  riskProfile: string;
}

// Normalize all frequencies to monthly values
export function toMonthlyAmount(amount: number, frequency: string): number {
  switch (frequency) {
    case 'ANNUAL':
      return amount / 12;
    case 'BI_WEEKLY':
      return (amount * 26) / 12;
    case 'WEEKLY':
      return (amount * 52) / 12;
    case 'MONTHLY':
    default:
      return amount;
  }
}

// Calculate comprehensive monthly cash flow metrics
export function calculateCashFlowMetrics(
  incomes: IncomeItem[],
  expenses: ExpenseItem[],
  loans: LoanItem[]
) {
  let primaryJobIncome = 0;
  let secondaryIncome = 0;

  incomes.forEach((inc) => {
    const monthly = toMonthlyAmount(inc.amount, inc.frequency);
    if (inc.type === 'JOB_SALARY') {
      primaryJobIncome += monthly;
    } else {
      secondaryIncome += monthly;
    }
  });

  const totalMonthlyIncome = primaryJobIncome + secondaryIncome;

  let rentAndHousing = 0;
  let billsAndUtilities = 0;
  let otherLivingExpenses = 0;

  expenses.forEach((exp) => {
    const monthly = toMonthlyAmount(exp.amount, exp.frequency);
    if (exp.category === 'RENT_HOUSING') {
      rentAndHousing += monthly;
    } else if (exp.category === 'UTILITIES' || exp.category === 'SUBSCRIPTIONS') {
      billsAndUtilities += monthly;
    } else {
      otherLivingExpenses += monthly;
    }
  });

  const totalMonthlyExpenses = rentAndHousing + billsAndUtilities + otherLivingExpenses;

  const totalMonthlyDebtEMI = loans.reduce((acc, loan) => {
    return acc + (loan.monthlyEMI + (loan.extraMonthlyPayment || 0));
  }, 0);

  const totalMonthlyOutflow = totalMonthlyExpenses + totalMonthlyDebtEMI;
  const netMonthlySurplus = Math.max(0, totalMonthlyIncome - totalMonthlyOutflow);

  const savingsRate =
    totalMonthlyIncome > 0 ? (netMonthlySurplus / totalMonthlyIncome) * 100 : 0;

  const debtToIncomeRatio =
    totalMonthlyIncome > 0 ? (totalMonthlyDebtEMI / totalMonthlyIncome) * 100 : 0;

  return {
    primaryJobIncome,
    secondaryIncome,
    totalMonthlyIncome,
    rentAndHousing,
    billsAndUtilities,
    otherLivingExpenses,
    totalMonthlyExpenses,
    totalMonthlyDebtEMI,
    totalMonthlyOutflow,
    netMonthlySurplus,
    savingsRate: Number(savingsRate.toFixed(1)),
    debtToIncomeRatio: Number(debtToIncomeRatio.toFixed(1)),
  };
}

// Calculate precise loan payoff with and without extra payments
export function calculateLoanPayoff(loan: LoanItem) {
  const monthlyRate = loan.interestRate / 100 / 12;
  const regularPayment = loan.monthlyEMI;
  const totalPayment = regularPayment + (loan.extraMonthlyPayment || 0);

  // Standard payoff without extra payment
  let balStandard = loan.remainingBalance;
  let monthsStandard = 0;
  let totalInterestStandard = 0;

  while (balStandard > 0.5 && monthsStandard < 600) {
    monthsStandard++;
    const interest = balStandard * monthlyRate;
    totalInterestStandard += interest;
    const principal = regularPayment - interest;
    if (principal <= 0) break; // edge case: negative amortization
    balStandard -= principal;
  }

  // Accelerated payoff with extra payment
  let balAccelerated = loan.remainingBalance;
  let monthsAccelerated = 0;
  let totalInterestAccelerated = 0;
  const schedule: { month: number; balance: number; principalPaid: number; interestPaid: number }[] = [];

  while (balAccelerated > 0.5 && monthsAccelerated < 600) {
    monthsAccelerated++;
    const interest = balAccelerated * monthlyRate;
    totalInterestAccelerated += interest;
    const payment = Math.min(balAccelerated + interest, totalPayment);
    const principal = payment - interest;
    balAccelerated -= principal;

    if (monthsAccelerated % 3 === 0 || balAccelerated <= 0.5 || monthsAccelerated <= 12) {
      schedule.push({
        month: monthsAccelerated,
        balance: Math.max(0, Math.round(balAccelerated)),
        principalPaid: Math.round(principal),
        interestPaid: Math.round(interest),
      });
    }
  }

  const monthsSaved = Math.max(0, monthsStandard - monthsAccelerated);
  const interestSaved = Math.max(0, totalInterestStandard - totalInterestAccelerated);

  return {
    monthsStandard,
    yearsStandard: Number((monthsStandard / 12).toFixed(1)),
    monthsAccelerated,
    yearsAccelerated: Number((monthsAccelerated / 12).toFixed(1)),
    monthsSaved,
    interestSaved: Math.round(interestSaved),
    totalInterestPaid: Math.round(totalInterestAccelerated),
    schedule,
  };
}

// Compound growth & investment profit horizon simulation
export interface WealthProjectionPoint {
  year: number;
  totalInvested: number;
  totalProfit: number; // Pure compound interest / capital gains
  portfolioValue: number;
  inflationAdjustedValue: number;
}

export function simulateInvestmentHorizon({
  initialInvestment,
  monthlyContribution,
  annualReturnRate,
  targetWealth,
  inflationRate = 2.5,
  maxYears = 35,
}: {
  initialInvestment: number;
  monthlyContribution: number;
  annualReturnRate: number;
  targetWealth: number;
  inflationRate?: number;
  maxYears?: number;
}) {
  const monthlyRate = annualReturnRate / 100 / 12;
  const monthlyInflation = inflationRate / 100 / 12;

  let currentBalance = initialInvestment;
  let totalInvested = initialInvestment;
  let targetAchievedMonth: number | null = null;

  const trajectory: WealthProjectionPoint[] = [
    {
      year: 0,
      totalInvested: Math.round(totalInvested),
      totalProfit: 0,
      portfolioValue: Math.round(currentBalance),
      inflationAdjustedValue: Math.round(currentBalance),
    },
  ];

  const totalMonths = maxYears * 12;

  for (let m = 1; m <= totalMonths; m++) {
    // Investment grows by monthly return
    currentBalance = currentBalance * (1 + monthlyRate) + monthlyContribution;
    totalInvested += monthlyContribution;

    // Check if target goal reached
    if (targetAchievedMonth === null && currentBalance >= targetWealth) {
      targetAchievedMonth = m;
    }

    // Record yearly checkpoints
    if (m % 12 === 0) {
      const year = m / 12;
      const profit = Math.max(0, currentBalance - totalInvested);
      const inflationFactor = Math.pow(1 + monthlyInflation, m);
      const realValue = currentBalance / inflationFactor;

      trajectory.push({
        year,
        totalInvested: Math.round(totalInvested),
        totalProfit: Math.round(profit),
        portfolioValue: Math.round(currentBalance),
        inflationAdjustedValue: Math.round(realValue),
      });
    }
  }

  // Calculate exact time to reach target
  let yearsToTarget = 0;
  let monthsRemaining = 0;
  if (targetAchievedMonth !== null) {
    yearsToTarget = Math.floor(targetAchievedMonth / 12);
    monthsRemaining = targetAchievedMonth % 12;
  } else {
    // If not reached in maxYears, approximate
    yearsToTarget = maxYears;
    monthsRemaining = 0;
  }

  // Profit breakdown at target
  const targetProfit = Math.max(
    0,
    targetWealth - (initialInvestment + (targetAchievedMonth || totalMonths) * monthlyContribution)
  );

  return {
    targetAchieved: targetAchievedMonth !== null,
    totalMonthsToTarget: targetAchievedMonth,
    yearsToTarget,
    monthsRemaining,
    formattedTimeToTarget:
      targetAchievedMonth !== null
        ? `${yearsToTarget} year${yearsToTarget === 1 ? '' : 's'} and ${monthsRemaining} month${monthsRemaining === 1 ? '' : 's'}`
        : `> ${maxYears} years (increase monthly contribution to reach faster)`,
    targetProfit: Math.round(targetProfit),
    projectedEndBalance: Math.round(currentBalance),
    projectedTotalInvested: Math.round(totalInvested),
    projectedTotalProfit: Math.round(currentBalance - totalInvested),
    trajectory,
  };
}
