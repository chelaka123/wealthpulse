'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  Wallet,
  CreditCard,
  Receipt,
  Sparkles,
  ArrowUpRight,
  ShieldAlert,
  ShieldCheck,
  CheckCircle,
  Plus,
  DollarSign,
  ArrowDownRight,
  PiggyBank,
  RefreshCw,
  Flame,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';

export default function DashboardOverviewPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const res = await fetch('/api/financials');
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center space-y-3">
          <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-400 rounded-full animate-spin" />
          <span className="text-sm text-slate-400 font-medium">Loading Financial Command Center...</span>
        </div>
      </div>
    );
  }

  const { user, incomes = [], expenses = [], loans = [], investments = [], metrics = {} } = data || {};
  const currency = user?.currency || '$';

  // Pie chart data for Cash Flow Outflow Breakdown
  const outflowPieData = [
    { name: 'Rent & Housing', value: metrics.rentAndHousing || 0, color: '#6366f1' },
    { name: 'Bills & Utilities', value: metrics.billsAndUtilities || 0, color: '#06b6d4' },
    { name: 'Living Expenses', value: metrics.otherLivingExpenses || 0, color: '#f59e0b' },
    { name: 'Loan & Debt EMI', value: metrics.totalMonthlyDebtEMI || 0, color: '#f43f5e' },
    { name: 'Net Free Surplus', value: metrics.netMonthlySurplus || 0, color: '#10b981' },
  ].filter((item) => item.value > 0);

  // Income sources breakdown
  const incomeBarData = incomes.map((inc: any) => ({
    name: inc.name.length > 15 ? inc.name.substring(0, 15) + '...' : inc.name,
    amount: inc.amount,
    type: inc.type,
  }));

  // Debt-to-income risk assessment
  const dti = metrics.debtToIncomeRatio || 0;
  const isHealthyDti = dti <= 36;
  const isModerateDti = dti > 36 && dti <= 49;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Welcome Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Welcome, {user?.name || 'Investor'}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Live Dashboard
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Financial Health Overview, Cash Flow Velocity & Debt Payoff Tracker
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              setRefreshing(true);
              fetchData();
            }}
            disabled={refreshing}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs text-slate-300 transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <Link
            href="/dashboard/wealth-engine"
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Simulate Wealth Horizon</span>
          </Link>
        </div>
      </div>

      {/* Primary KPI Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Metric 1: Total Monthly Income */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 relative overflow-hidden group hover:border-emerald-500/30 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Total Monthly Income
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 text-3xl font-extrabold text-white font-mono tracking-tight">
            {currency}{(metrics.totalMonthlyIncome || 0).toLocaleString()}
          </div>
          <div className="mt-2 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Primary Salary: {currency}{(metrics.primaryJobIncome || 0).toLocaleString()}</span>
            <span className="text-emerald-400 font-medium">+{currency}{(metrics.secondaryIncome || 0).toLocaleString()} side</span>
          </div>
        </div>

        {/* Metric 2: Total Debt / Loan Payments */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 relative overflow-hidden group hover:border-rose-500/30 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Monthly Debt & Loans
            </span>
            <div className="w-8 h-8 rounded-lg bg-rose-500/10 text-rose-400 flex items-center justify-center">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 text-3xl font-extrabold text-white font-mono tracking-tight">
            {currency}{(metrics.totalMonthlyDebtEMI || 0).toLocaleString()}
          </div>
          <div className="mt-2 text-[11px] text-slate-400 flex items-center justify-between">
            <span>{loans.length} Active Loans</span>
            <Link href="/dashboard/loans" className="text-rose-400 hover:underline flex items-center">
              Payoff Plan <ArrowUpRight className="w-3 h-3 ml-0.5" />
            </Link>
          </div>
        </div>

        {/* Metric 3: Total Monthly Bills & Rent */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 relative overflow-hidden group hover:border-cyan-500/30 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Bills, Rent & Living
            </span>
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
              <Receipt className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 text-3xl font-extrabold text-white font-mono tracking-tight">
            {currency}{(metrics.totalMonthlyExpenses || 0).toLocaleString()}
          </div>
          <div className="mt-2 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Rent: {currency}{(metrics.rentAndHousing || 0).toLocaleString()}</span>
            <span>Utilities: {currency}{(metrics.billsAndUtilities || 0).toLocaleString()}</span>
          </div>
        </div>

        {/* Metric 4: Free Cash Flow Surplus */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-950/40 via-slate-900/80 to-slate-900 border border-emerald-500/30 relative overflow-hidden group shadow-lg shadow-emerald-950/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              Net Monthly Surplus
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <PiggyBank className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 text-3xl font-black text-emerald-400 font-mono tracking-tight">
            {currency}{(metrics.netMonthlySurplus || 0).toLocaleString()}
          </div>
          <div className="mt-2 text-[11px] text-slate-300 flex items-center justify-between">
            <span>Savings Rate: <strong className="text-white">{metrics.savingsRate || 0}%</strong></span>
            <span className="text-emerald-400">Available to Invest</span>
          </div>
        </div>
      </div>

      {/* Middle Section: Visual Cash Flow Breakdown & DTI Health */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Cash Flow Allocation Donut */}
        <div className="lg:col-span-2 p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">
                Monthly Cash Flow Allocation
              </h2>
              <p className="text-xs text-slate-400">
                How every dollar of your {currency}{(metrics.totalMonthlyIncome || 0).toLocaleString()} income is distributed
              </p>
            </div>
            <div className="text-xs font-mono px-2.5 py-1 bg-slate-800 rounded-lg text-slate-300">
              100% Accounted
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6">
            <div className="h-64 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={outflowPieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {outflowPieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="#0f172a" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val: number) => [`${currency}${val.toLocaleString()}`, 'Amount']}
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', fontSize: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Free Cash Flow</span>
                <span className="text-lg font-bold text-emerald-400 font-mono">
                  {currency}{(metrics.netMonthlySurplus || 0).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Legend / Breakdown List */}
            <div className="space-y-3">
              {outflowPieData.map((item) => {
                const percent =
                  metrics.totalMonthlyIncome > 0
                    ? ((item.value / metrics.totalMonthlyIncome) * 100).toFixed(1)
                    : 0;
                return (
                  <div key={item.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-slate-300 font-medium">{item.name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-white font-semibold">
                        {currency}{item.value.toLocaleString()}
                      </span>
                      <span className="text-slate-500 font-mono text-[11px] w-12 text-right">
                        ({percent}%)
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 1 Col: Financial Health & DTI Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white tracking-tight">Debt-to-Income (DTI)</h2>
              {isHealthyDti ? (
                <div className="flex items-center space-x-1 text-emerald-400 text-xs font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Healthy</span>
                </div>
              ) : isModerateDti ? (
                <div className="flex items-center space-x-1 text-amber-400 text-xs font-semibold">
                  <ShieldAlert className="w-4 h-4" />
                  <span>Moderate</span>
                </div>
              ) : (
                <div className="flex items-center space-x-1 text-rose-400 text-xs font-semibold">
                  <ShieldAlert className="w-4 h-4" />
                  <span>High Risk</span>
                </div>
              )}
            </div>

            <div className="mt-2">
              <div className="flex justify-between items-baseline mb-2">
                <span className="text-3xl font-black text-white font-mono">{dti}%</span>
                <span className="text-xs text-slate-400">Target: &lt; 36%</span>
              </div>
              <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    isHealthyDti
                      ? 'bg-emerald-500'
                      : isModerateDti
                      ? 'bg-amber-500'
                      : 'bg-rose-500'
                  }`}
                  style={{ width: `${Math.min(100, dti)}%` }}
                />
              </div>
              <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                {isHealthyDti
                  ? 'Your debt load is well under control. You retain strong borrowing power and high investment capacity.'
                  : 'Consider allocating extra payments to eliminate higher-interest loans faster.'}
              </p>
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div className="pt-4 border-t border-slate-800 space-y-2">
            <Link
              href="/dashboard/loans"
              className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-slate-200 text-xs font-medium flex items-center justify-between transition-all"
            >
              <span>Simulate Accelerated Loan Payoff</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
            </Link>
            <Link
              href="/dashboard/income"
              className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-slate-200 text-xs font-medium flex items-center justify-between transition-all"
            >
              <span>Manage Job & Side Hustle Incomes</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Section: Active Loans & Wealth Goals Quick Snapshot */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Active Debt / Loans */}
        <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <CreditCard className="w-4 h-4 text-rose-400" />
              <h2 className="text-base font-bold text-white">Active Loans & Debts</h2>
            </div>
            <Link href="/dashboard/loans" className="text-xs text-rose-400 hover:underline">
              View All ({loans.length})
            </Link>
          </div>

          {loans.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-400">
              No debts logged! You are debt free! 🎉
            </div>
          ) : (
            <div className="space-y-3">
              {loans.slice(0, 3).map((loan: any) => {
                const payoffPercent = Math.round(
                  ((loan.totalPrincipal - loan.remainingBalance) / loan.totalPrincipal) * 100
                );
                return (
                  <div key={loan.id} className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-semibold text-white">{loan.name}</span>
                      <span className="font-mono text-rose-400 font-bold">
                        {currency}{loan.remainingBalance.toLocaleString()} left
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                      <span>EMI: {currency}{loan.monthlyEMI}/mo ({loan.interestRate}% APR)</span>
                      <span>{payoffPercent}% paid off</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full"
                        style={{ width: `${payoffPercent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Wealth Horizon Goals */}
        <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <h2 className="text-base font-bold text-white">Wealth Horizon Goals</h2>
            </div>
            <Link href="/dashboard/wealth-engine" className="text-xs text-emerald-400 hover:underline">
              Open Simulator
            </Link>
          </div>

          {investments.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-400">
              No active wealth goals set yet.
            </div>
          ) : (
            <div className="space-y-3">
              {investments.map((inv: any) => (
                <div key={inv.id} className="p-4 rounded-xl bg-slate-950/70 border border-emerald-500/20">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-white">{inv.title}</span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">
                      {inv.riskProfile}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center pt-2 border-t border-slate-800/80">
                    <div>
                      <div className="text-[10px] text-slate-400">Target</div>
                      <div className="text-xs font-mono font-bold text-white">
                        {currency}{inv.targetWealth.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Monthly</div>
                      <div className="text-xs font-mono font-bold text-emerald-400">
                        {currency}{inv.monthlyContribution.toLocaleString()}/mo
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Expected ROI</div>
                      <div className="text-xs font-mono font-bold text-cyan-400">
                        {inv.expectedAnnualReturn}%
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
