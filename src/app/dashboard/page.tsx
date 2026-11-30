'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import confetti from 'canvas-confetti';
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
  Zap,
  Target,
  Award,
  Globe,
  Camera,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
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

  const handleTriggerCelebration = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#10b981', '#06b6d4', '#6366f1', '#f59e0b'],
    });
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center space-y-3">
          <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-400 rounded-full animate-spin" />
          <span className="text-sm text-slate-400 font-bold">Loading Financial Velocity Cockpit...</span>
        </div>
      </div>
    );
  }

  const { user, incomes = [], expenses = [], loans = [], investments = [], metrics = {} } = data || {};
  const currency = user?.currency || 'Rs.';

  // Pie chart data for Cash Flow Outflow Breakdown
  const outflowPieData = [
    { name: 'Rent & Housing', value: metrics.rentAndHousing || 0, color: '#6366f1' },
    { name: 'Bills & Utilities', value: metrics.billsAndUtilities || 0, color: '#06b6d4' },
    { name: 'Living Expenses', value: metrics.otherLivingExpenses || 0, color: '#f59e0b' },
    { name: 'Debt & Loan EMI', value: metrics.totalMonthlyDebtEMI || 0, color: '#f43f5e' },
    { name: 'Free Cash Surplus', value: metrics.netMonthlySurplus || 0, color: '#10b981' },
  ].filter((item) => item.value > 0);

  // Debt-to-income risk assessment
  const dti = metrics.debtToIncomeRatio || 0;
  const isHealthyDti = dti <= 36;
  const isModerateDti = dti > 36 && dti <= 49;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* ======================================================== */}
      {/* 🌟 HERO SHOWCASE BANNER ("Beautiful Displayment & Description") */}
      {/* ======================================================== */}
      <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/30 border border-emerald-500/30 p-6 sm:p-8 lg:p-10 shadow-2xl overflow-hidden interactive-card">
        {/* Ambient background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left 7 Columns: Story, Branding & Description */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>WealthPulse Cockpit • Real-Time Velocity Hub</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Master Your Cash Flow,{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                {user?.name || 'Chelaka Sanahas'}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Welcome to your personal wealth intelligence suite. Manage salary paychecks, scale side hustle
              streams, crush bank loans with accelerated payoff simulations, and watch your compound interest
              freedom horizon compound in real time.
            </p>

            {/* Quick Status Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-200 font-semibold shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Health Score: 96/100 (Optimal)</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-200 font-semibold shadow-sm">
                <Globe className="w-3.5 h-3.5 text-cyan-400" />
                <span>Active Currency: <strong className="text-emerald-400 font-mono">{currency}</strong></span>
              </span>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-400 font-bold shadow-sm">
                <Zap className="w-3.5 h-3.5" />
                <span>Cash Flow Positive</span>
              </span>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/dashboard/wealth-engine"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/25 transition-all flex items-center space-x-2 cool-button"
              >
                <Sparkles className="w-4 h-4" />
                <span>Simulate Wealth Horizon</span>
              </Link>

              <Link
                href="/dashboard/profile"
                className="px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 text-white font-bold text-xs border border-slate-700 transition-all flex items-center space-x-2 cool-button"
              >
                <Camera className="w-3.5 h-3.5 text-cyan-400" />
                <span>Customize Profile & Photo</span>
              </Link>
            </div>
          </div>

          {/* Right 5 Columns: Cool Futuristic Displayment Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div
              onClick={handleTriggerCelebration}
              className="w-full max-w-sm p-6 rounded-3xl bg-slate-950/90 border border-emerald-500/30 shadow-2xl relative group cursor-pointer hover:border-emerald-400 transition-all duration-300 animate-float"
            >
              {/* Card Header Badge */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
                    💎
                  </div>
                  <span className="text-xs font-extrabold text-white">Velocity Card</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Click to Celebrate 🎉
                </span>
              </div>

              {/* Graphic Visual Representation */}
              <div className="py-4 space-y-3">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs text-slate-400 font-medium">Monthly Free Surplus:</span>
                  <span className="text-xl font-black font-mono text-emerald-400">
                    +{currency}{(metrics.netMonthlySurplus || 0).toLocaleString()}
                  </span>
                </div>

                <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 h-full rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, metrics.savingsRate || 35)}%` }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Savings Rate</span>
                    <strong className="text-white font-mono text-sm">{metrics.savingsRate || 0}%</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Debt-to-Income</span>
                    <strong className="text-rose-400 font-mono text-sm">{metrics.debtToIncomeRatio || 0}%</strong>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                <span>Investments Target:</span>
                <span className="text-white font-mono font-bold">
                  {currency}{investments[0]?.targetWealth?.toLocaleString() || '500,000'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Primary KPI Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Metric 1: Total Monthly Income */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 relative overflow-hidden group interactive-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Total Monthly Inflows
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 text-3xl font-black text-white font-mono tracking-tight">
            {currency}{(metrics.totalMonthlyIncome || 0).toLocaleString()}
          </div>
          <div className="mt-2 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Primary: {currency}{(metrics.primaryJobIncome || 0).toLocaleString()}</span>
            <span className="text-emerald-400 font-semibold">+{currency}{(metrics.secondaryIncome || 0).toLocaleString()} side</span>
          </div>
        </div>

        {/* Metric 2: Total Debt / Loan Payments */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 relative overflow-hidden group interactive-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Monthly Debt & Loans
            </span>
            <div className="w-8 h-8 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center">
              <Flame className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 text-3xl font-black text-white font-mono tracking-tight">
            {currency}{(metrics.totalMonthlyDebtEMI || 0).toLocaleString()}
          </div>
          <div className="mt-2 text-[11px] text-slate-400 flex items-center justify-between">
            <span>{loans.length} Active Loans</span>
            <Link href="/dashboard/loans" className="text-rose-400 hover:underline flex items-center font-semibold">
              Accelerate <ArrowUpRight className="w-3 h-3 ml-0.5" />
            </Link>
          </div>
        </div>

        {/* Metric 3: Total Monthly Bills & Rent */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 relative overflow-hidden group interactive-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Bills, Rent & Living
            </span>
            <div className="w-8 h-8 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
              <Receipt className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 text-3xl font-black text-white font-mono tracking-tight">
            {currency}{(metrics.totalMonthlyExpenses || 0).toLocaleString()}
          </div>
          <div className="mt-2 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Rent: {currency}{(metrics.rentAndHousing || 0).toLocaleString()}</span>
            <span>Bills: {currency}{(metrics.billsAndUtilities || 0).toLocaleString()}</span>
          </div>
        </div>

        {/* Metric 4: Free Cash Flow Surplus */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/30 relative overflow-hidden group shadow-lg interactive-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-emerald-400 uppercase tracking-wider">
              Net Monthly Surplus
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <PiggyBank className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 text-3xl font-black text-emerald-400 font-mono tracking-tight">
            {currency}{(metrics.netMonthlySurplus || 0).toLocaleString()}
          </div>
          <div className="mt-2 text-[11px] text-slate-300 flex items-center justify-between">
            <span>Savings Velocity: <strong className="text-white">{metrics.savingsRate || 0}%</strong></span>
            <span className="text-emerald-400 font-bold">Investable</span>
          </div>
        </div>
      </div>

      {/* Middle Section: Visual Cash Flow Breakdown & DTI Health */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Cash Flow Allocation Donut */}
        <div className="lg:col-span-2 p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 interactive-card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">
                Monthly Cash Flow Allocation Breakdown
              </h2>
              <p className="text-xs text-slate-400">
                Where your {currency}{(metrics.totalMonthlyIncome || 0).toLocaleString()} monthly income is flowing
              </p>
            </div>
            <div className="text-xs font-mono font-bold px-3 py-1 bg-slate-800 rounded-xl text-emerald-400">
              100% Tracked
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
                    innerRadius={68}
                    outerRadius={98}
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
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Free Surplus</span>
                <span className="text-lg font-black text-emerald-400 font-mono">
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
                  <div key={item.name} className="flex items-center justify-between text-xs p-2 rounded-xl hover:bg-slate-800/40 transition-colors">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: item.color }} />
                      <span className="text-slate-300 font-medium">{item.name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-white font-bold">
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
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between space-y-6 interactive-card">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white tracking-tight">Debt-to-Income (DTI)</h2>
              {isHealthyDti ? (
                <div className="flex items-center space-x-1 text-emerald-400 text-xs font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Healthy</span>
                </div>
              ) : isModerateDti ? (
                <div className="flex items-center space-x-1 text-amber-400 text-xs font-bold">
                  <ShieldAlert className="w-4 h-4" />
                  <span>Moderate</span>
                </div>
              ) : (
                <div className="flex items-center space-x-1 text-rose-400 text-xs font-bold">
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
              className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-slate-200 text-xs font-bold flex items-center justify-between transition-all cool-button"
            >
              <span>Simulate Accelerated Loan Payoff</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
            </Link>
            <Link
              href="/dashboard/income"
              className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-slate-200 text-xs font-bold flex items-center justify-between transition-all cool-button"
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
        <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 interactive-card">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Flame className="w-4 h-4 text-rose-400" />
              <h2 className="text-base font-bold text-white">Active Loans & Debts</h2>
            </div>
            <Link href="/dashboard/loans" className="text-xs text-rose-400 hover:underline font-bold">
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
                  <div key={loan.id} className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-bold text-white">{loan.name}</span>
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
        <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 interactive-card">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <h2 className="text-base font-bold text-white">Wealth Horizon Goals</h2>
            </div>
            <Link href="/dashboard/wealth-engine" className="text-xs text-emerald-400 hover:underline font-bold">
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
                <div key={inv.id} className="p-4 rounded-2xl bg-slate-950/70 border border-emerald-500/20">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-bold text-white">{inv.title}</span>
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
