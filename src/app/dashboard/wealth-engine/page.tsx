'use client';

import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  TrendingUp,
  Target,
  DollarSign,
  Calendar,
  Zap,
  ShieldCheck,
  Percent,
  Layers,
  ArrowRight,
  Save,
  CheckCircle2,
  Info,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { simulateInvestmentHorizon } from '@/lib/finance-calculations';

export default function WealthEnginePage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [savingPlan, setSavingPlan] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Core Simulator State
  const [targetWealth, setTargetWealth] = useState<number>(500000);
  const [initialInvestment, setInitialInvestment] = useState<number>(10000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(1500);
  const [annualReturnRate, setAnnualReturnRate] = useState<number>(9.6); // S&P 500 benchmark
  const [adjustForInflation, setAdjustForInflation] = useState<boolean>(false);
  const [riskProfile, setRiskProfile] = useState<string>('BALANCED');

  useEffect(() => {
    const fetchExisting = async () => {
      try {
        const res = await fetch('/api/financials');
        if (res.ok) {
          const json = await res.json();
          setData(json);

          // If user has saved investment plan, load it
          if (json.investments && json.investments.length > 0) {
            const plan = json.investments[0];
            setTargetWealth(plan.targetWealth);
            setInitialInvestment(plan.initialInvestment || 10000);
            setMonthlyContribution(plan.monthlyContribution);
            setAnnualReturnRate(plan.expectedAnnualReturn);
            setRiskProfile(plan.riskProfile);
          } else if (json.metrics?.netMonthlySurplus > 0) {
            // Preload with their actual monthly surplus!
            setMonthlyContribution(Math.round(json.metrics.netMonthlySurplus * 0.75));
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchExisting();
  }, []);

  const { user, metrics = {} } = data || {};
  const currency = user?.currency || '$';

  // Run the dynamic simulation
  const simulation = simulateInvestmentHorizon({
    initialInvestment,
    monthlyContribution,
    annualReturnRate,
    targetWealth,
    inflationRate: adjustForInflation ? 2.5 : 0,
    maxYears: 35,
  });

  const ruleOf72DoublingYears = (72 / (annualReturnRate || 1)).toFixed(1);

  // Target date calculation
  const currentDate = new Date();
  const targetDate = new Date();
  if (simulation.totalMonthsToTarget) {
    targetDate.setMonth(currentDate.getMonth() + simulation.totalMonthsToTarget);
  }
  const formattedTargetDate = targetDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const handleSavePlan = async () => {
    setSavingPlan(true);
    try {
      const existingId = data?.investments?.[0]?.id;
      const res = await fetch('/api/financials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: existingId ? 'UPDATE_INVESTMENT' : 'ADD_INVESTMENT',
          payload: {
            id: existingId,
            title: 'Financial Independence & Wealth Horizon',
            targetWealth,
            initialInvestment,
            monthlyContribution,
            expectedAnnualReturn: annualReturnRate,
            riskProfile,
          },
        }),
      });

      if (res.ok) {
        setSavedSuccess(true);
        confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
        setTimeout(() => setSavedSuccess(false), 4000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSavingPlan(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-emerald-500/20 border-t-emerald-400 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Wealth Horizon & Profit Engine
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center space-x-1">
              <Sparkles className="w-3 h-3" />
              <span>Compound Simulator</span>
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            "How much do I need to invest, and in how many years will compound growth generate my profit goal?"
          </p>
        </div>

        <button
          onClick={handleSavePlan}
          disabled={savingPlan}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all"
        >
          {savedSuccess ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-slate-950" />
              <span>Plan Saved to Dashboard!</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>{savingPlan ? 'Saving...' : 'Save Plan to Profile'}</span>
            </>
          )}
        </button>
      </div>

      {/* Primary Freedom Horizon Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-950 border border-emerald-500/30 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
              <Zap className="w-4 h-4" />
              <span>Calculated Horizon to Freedom Target</span>
            </div>
            <div className="text-4xl sm:text-6xl font-black text-white tracking-tight flex items-baseline gap-3">
              <span className="text-emerald-400 font-mono">{simulation.yearsToTarget}</span>
              <span className="text-2xl font-semibold text-slate-300">Years</span>
              {simulation.monthsRemaining > 0 && (
                <>
                  <span className="text-teal-400 font-mono">{simulation.monthsRemaining}</span>
                  <span className="text-2xl font-semibold text-slate-300">Months</span>
                </>
              )}
            </div>
            <p className="text-sm text-slate-300 mt-3 flex items-center space-x-2">
              <span>Target Wealth of</span>
              <strong className="text-white font-mono">{currency}{targetWealth.toLocaleString()}</strong>
              <span>reached by</span>
              <strong className="text-emerald-400">{formattedTargetDate}</strong>
            </p>
          </div>

          {/* Compound Profit Summary Box */}
          <div className="w-full lg:w-auto p-5 rounded-2xl bg-slate-950/80 border border-emerald-500/30 flex items-center justify-between lg:justify-start space-x-6">
            <div>
              <div className="text-[11px] uppercase font-semibold text-slate-400">Total Deposits</div>
              <div className="text-xl font-bold font-mono text-slate-200 mt-0.5">
                {currency}{(simulation.projectedTotalInvested || 0).toLocaleString()}
              </div>
            </div>
            <div className="text-2xl text-emerald-500 font-bold">+</div>
            <div>
              <div className="text-[11px] uppercase font-bold text-emerald-400">Pure Compound Profit</div>
              <div className="text-2xl font-black font-mono text-emerald-400 mt-0.5">
                +{currency}{(simulation.projectedTotalProfit || 0).toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Controls & Settings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Sliders & Variables */}
        <div className="lg:col-span-1 p-6 sm:p-7 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-6">
          <h2 className="text-base font-bold text-white flex items-center space-x-2">
            <Target className="w-4 h-4 text-emerald-400" />
            <span>Investment Parameters</span>
          </h2>

          {/* 1. Target Wealth Goal */}
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-xs font-semibold text-slate-300">Target Wealth Goal:</span>
              <span className="text-base font-bold text-emerald-400 font-mono">
                {currency}{targetWealth.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="50000"
              max="2000000"
              step="25000"
              value={targetWealth}
              onChange={(e) => setTargetWealth(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>{currency}50k</span>
              <span>{currency}500k</span>
              <span>{currency}1M</span>
              <span>{currency}2M</span>
            </div>
          </div>

          {/* 2. Monthly Contribution */}
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-xs font-semibold text-slate-300">Monthly Contribution:</span>
              <span className="text-base font-bold text-cyan-400 font-mono">
                {currency}{monthlyContribution.toLocaleString()} / mo
              </span>
            </div>
            <input
              type="range"
              min="100"
              max="6000"
              step="50"
              value={monthlyContribution}
              onChange={(e) => setMonthlyContribution(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>{currency}100/mo</span>
              <span>{currency}2,500/mo</span>
              <span>{currency}6,000/mo</span>
            </div>

            {/* Quick Presets from Surplus */}
            {metrics.netMonthlySurplus > 0 && (
              <div className="mt-3 flex items-center space-x-2 text-[11px]">
                <span className="text-slate-400">From Surplus ({currency}{metrics.netMonthlySurplus}):</span>
                <button
                  type="button"
                  onClick={() => setMonthlyContribution(Math.round(metrics.netMonthlySurplus * 0.5))}
                  className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                >
                  50%
                </button>
                <button
                  type="button"
                  onClick={() => setMonthlyContribution(Math.round(metrics.netMonthlySurplus * 0.8))}
                  className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                >
                  80%
                </button>
                <button
                  type="button"
                  onClick={() => setMonthlyContribution(Math.round(metrics.netMonthlySurplus))}
                  className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-semibold"
                >
                  100%
                </button>
              </div>
            )}
          </div>

          {/* 3. Starting Capital */}
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-xs font-semibold text-slate-300">Starting Capital:</span>
              <span className="text-base font-bold text-white font-mono">
                {currency}{initialInvestment.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100000"
              step="2500"
              value={initialInvestment}
              onChange={(e) => setInitialInvestment(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-slate-400"
            />
          </div>

          {/* 4. Expected Return % Presets */}
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-xs font-semibold text-slate-300">Expected Annual ROI:</span>
              <span className="text-base font-bold text-indigo-400 font-mono">
                {annualReturnRate}%
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  setAnnualReturnRate(6.5);
                  setRiskProfile('CONSERVATIVE');
                }}
                className={`p-2 rounded-xl text-xs font-medium border text-center transition-all ${
                  annualReturnRate === 6.5
                    ? 'bg-indigo-500/20 text-indigo-400 border-indigo-500/40'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                <div className="font-bold">6.5%</div>
                <div className="text-[10px] text-slate-500">Bonds & Div</div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAnnualReturnRate(9.6);
                  setRiskProfile('BALANCED');
                }}
                className={`p-2 rounded-xl text-xs font-medium border text-center transition-all ${
                  annualReturnRate === 9.6
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                <div className="font-bold">9.6%</div>
                <div className="text-[10px] text-slate-500">S&P 500</div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAnnualReturnRate(12.0);
                  setRiskProfile('AGGRESSIVE');
                }}
                className={`p-2 rounded-xl text-xs font-medium border text-center transition-all ${
                  annualReturnRate === 12.0
                    ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                <div className="font-bold">12.0%</div>
                <div className="text-[10px] text-slate-500">Tech / Growth</div>
              </button>
            </div>
          </div>

          {/* Inflation Toggle */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-300 font-medium">Adjust for 2.5% Inflation:</span>
            <button
              type="button"
              onClick={() => setAdjustForInflation(!adjustForInflation)}
              className={`w-11 h-6 flex items-center rounded-full p-1 transition-all ${
                adjustForInflation ? 'bg-emerald-500' : 'bg-slate-800'
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                  adjustForInflation ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Right 2 Columns: Growth Chart & Compounding Curve */}
        <div className="lg:col-span-2 p-6 sm:p-7 rounded-3xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-6">
              <div>
                <h2 className="text-base font-bold text-white">
                  Exponential Compound Growth Trajectory
                </h2>
                <p className="text-xs text-slate-400">
                  Principal Deposited (Navy) vs Pure Compound Interest Profit (Green Area)
                </p>
              </div>

              <div className="flex items-center space-x-3 text-xs">
                <span className="px-2.5 py-1 bg-slate-800 rounded-lg text-slate-300">
                  Doubles every <strong>{ruleOf72DoublingYears} years</strong>
                </span>
              </div>
            </div>

            {/* Recharts Compound Area Chart */}
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={simulation.trajectory}
                  margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id="investedGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.7} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis
                    dataKey="year"
                    stroke="#64748b"
                    fontSize={11}
                    tickFormatter={(yr) => `Yr ${yr}`}
                  />
                  <YAxis
                    stroke="#64748b"
                    fontSize={11}
                    tickFormatter={(val) => `${currency}${(val / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    formatter={(val: number, name: string) => [
                      `${currency}${val.toLocaleString()}`,
                      name === 'totalProfit' ? 'Compound Profit' : 'Principal Invested',
                    ]}
                    labelFormatter={(yr) => `Year ${yr}`}
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#1e293b',
                      borderRadius: '12px',
                      fontSize: '12px',
                    }}
                  />
                  <Legend
                    verticalAlign="top"
                    height={36}
                    formatter={(value) => (
                      <span className="text-xs text-slate-300">
                        {value === 'totalProfit' ? 'Compound Profit (Capital Gains)' : 'Principal Invested'}
                      </span>
                    )}
                  />
                  <Area
                    type="monotone"
                    dataKey="totalInvested"
                    stackId="1"
                    stroke="#6366f1"
                    fill="url(#investedGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="totalProfit"
                    stackId="1"
                    stroke="#10b981"
                    fill="url(#profitGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Insights Footer */}
          <div className="pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <span className="text-slate-400">At Year 5:</span>
              <div className="font-bold text-white font-mono mt-0.5">
                {currency}{simulation.trajectory[5]?.portfolioValue.toLocaleString() || 'N/A'}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <span className="text-slate-400">At Year 10:</span>
              <div className="font-bold text-white font-mono mt-0.5">
                {currency}{simulation.trajectory[10]?.portfolioValue.toLocaleString() || 'N/A'}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <span className="text-slate-400">At Year 20:</span>
              <div className="font-bold text-emerald-400 font-mono mt-0.5">
                {currency}{simulation.trajectory[20]?.portfolioValue.toLocaleString() || 'N/A'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Milestone Checkpoints Table */}
      <div className="rounded-3xl bg-slate-900/60 border border-slate-800 overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Year-by-Year Wealth Horizon Table</h2>
          <span className="text-xs text-slate-400">
            Simulated portfolio milestones at {annualReturnRate}% annual return
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/50 text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-3.5 px-6">Milestone</th>
                <th className="py-3.5 px-6">Total Principal Deposited</th>
                <th className="py-3.5 px-6 text-emerald-400">Compound Profit Earned</th>
                <th className="py-3.5 px-6">Total Portfolio Balance</th>
                <th className="py-3.5 px-6">Real Value (Inflation-Adjusted)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 font-mono">
              {simulation.trajectory
                .filter((p) => p.year === 1 || p.year % 2 === 0 || p.year === simulation.yearsToTarget)
                .slice(0, 10)
                .map((point) => (
                  <tr
                    key={point.year}
                    className={`hover:bg-slate-800/20 transition-colors ${
                      point.year === simulation.yearsToTarget ? 'bg-emerald-950/20' : ''
                    }`}
                  >
                    <td className="py-3.5 px-6 font-sans font-bold text-white flex items-center space-x-2">
                      <span>Year {point.year}</span>
                      {point.year === simulation.yearsToTarget && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500 text-slate-950">
                          GOAL REACHED! 🎉
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-6 text-slate-300">
                      {currency}{point.totalInvested.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-6 text-emerald-400 font-bold">
                      +{currency}{point.totalProfit.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-6 font-bold text-white text-sm">
                      {currency}{point.portfolioValue.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-6 text-slate-400">
                      {currency}{point.inflationAdjustedValue.toLocaleString()}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
