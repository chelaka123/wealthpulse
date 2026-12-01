'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  DollarSign,
  Flame,
  Sparkles,
  ArrowUpRight,
  Github,
  Mail,
} from 'lucide-react';

export default function LandingPage() {
  const router = useRouter();
  const [demoLoading, setDemoLoading] = useState(false);

  // Interactive Live Calculator state on landing page
  const [monthlyInvest, setMonthlyInvest] = useState(1200);
  const [expectedRoi, setExpectedRoi] = useState(9.5);
  const [targetGoal, setTargetGoal] = useState(500000);

  const r = expectedRoi / 100 / 12;
  const calculateMonths = () => {
    let balance = 10000;
    let months = 0;
    while (balance < targetGoal && months < 480) {
      months++;
      balance = balance * (1 + r) + monthlyInvest;
    }
    return months;
  };
  const totalMonths = calculateMonths();
  const years = Math.floor(totalMonths / 12);
  const remMonths = totalMonths % 12;
  const totalDeposited = 10000 + totalMonths * monthlyInvest;
  const totalProfit = Math.max(0, targetGoal - totalDeposited);

  const handleLaunchDemo = async () => {
    setDemoLoading(true);
    try {
      const res = await fetch('/api/auth/demo', { method: 'POST' });
      if (res.ok) {
        router.push('/dashboard');
        router.refresh();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setDemoLoading(false);
    }
  };

  return (
    <div className="relative overflow-x-clip w-full">
      {/* Background radial gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-gradient-to-b from-emerald-500/15 via-teal-500/10 to-transparent blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-1/3 -right-40 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-indigo-500/10 blur-[120px] -z-10 pointer-events-none" />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-14 sm:pb-20 text-center">
        {/* Release / Tech Badge (wraps cleanly on narrow mobile screens) */}
        <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-3.5 py-1.5 rounded-2xl sm:rounded-full bg-slate-900 border border-slate-800 text-[11px] sm:text-xs text-slate-300 mb-6 sm:mb-8 shadow-sm max-w-full">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <span className="font-semibold text-emerald-400">WealthPulse 2026</span>
          <span className="text-slate-600 hidden sm:inline">|</span>
          <span className="text-slate-300">
            By <strong className="text-white">Chelaka Sanahas</strong>
          </span>
          <span className="text-slate-600 hidden sm:inline">|</span>
          <span className="text-cyan-400">LKR &amp; Global Currencies</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.15] break-words">
          Turn Your Monthly Paycheck Into{' '}
          <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 bg-clip-text text-transparent">
            Compound Wealth
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-5 sm:mt-6 text-base sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed px-1">
          The financial command center for working professionals. Track salary &amp; side hustles, conquer loans
          faster, master bills &amp; rent, and accurately simulate your investment profit horizon.
        </p>

        {/* Call-to-actions */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <button
            onClick={handleLaunchDemo}
            disabled={demoLoading}
            className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm sm:text-base shadow-xl shadow-emerald-500/25 transition-all flex items-center justify-center space-x-2 group cool-button"
          >
            <span>{demoLoading ? 'Preparing Demo...' : 'Launch Instant Live Demo'}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <Link
            href="/register"
            className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold text-sm sm:text-base border border-slate-800 hover:border-slate-700 transition-all flex items-center justify-center space-x-2 cool-button"
          >
            <span>Create Free Account</span>
          </Link>
        </div>

        {/* Creator direct badge */}
        <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400">
          <span>
            Engineered by <strong className="text-white">Chelaka Sanahas</strong>:
          </span>
          <a
            href="https://github.com/chelaka123/wealthpulse"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:text-white transition-all"
          >
            <Github className="w-3.5 h-3.5 text-white" />
            <span>GitHub (@chelaka123)</span>
          </a>
          <a
            href="mailto:chelaka2009@gmail.com"
            className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:text-emerald-400 transition-all"
          >
            <Mail className="w-3.5 h-3.5 text-emerald-400" />
            <span className="break-all">chelaka2009@gmail.com</span>
          </a>
        </div>

        {/* Proof metrics row */}
        <div className="mt-10 sm:mt-14 pt-8 border-t border-slate-800/60 max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 text-left">
          <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900/40 border border-slate-800/40 min-w-0">
            <div className="text-lg sm:text-2xl font-bold text-white tracking-tight">$0 Cloud Cost</div>
            <div className="text-[11px] sm:text-xs text-slate-400 mt-1">Free Tier DB + Vercel Hosting</div>
          </div>
          <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900/40 border border-slate-800/40 min-w-0">
            <div className="text-lg sm:text-2xl font-bold text-emerald-400 tracking-tight">Multi-Income</div>
            <div className="text-[11px] sm:text-xs text-slate-400 mt-1">Salary + Side Business + Passive</div>
          </div>
          <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900/40 border border-slate-800/40 min-w-0">
            <div className="text-lg sm:text-2xl font-bold text-cyan-400 tracking-tight">Debt Payoff</div>
            <div className="text-[11px] sm:text-xs text-slate-400 mt-1">Amortization &amp; Interest Saver</div>
          </div>
          <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900/40 border border-slate-800/40 min-w-0">
            <div className="text-lg sm:text-2xl font-bold text-indigo-400 tracking-tight">AI Horizon</div>
            <div className="text-[11px] sm:text-xs text-slate-400 mt-1">Exact Years &amp; Profit Simulation</div>
          </div>
        </div>
      </section>

      {/* Interactive Simulation Teaser Widget */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <div className="p-5 sm:p-8 lg:p-10 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-2xl relative">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="min-w-0">
              <div className="inline-flex items-center space-x-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>Live Interactive Simulation</span>
              </div>
              <h2 className="text-xl sm:text-3xl font-bold text-white tracking-tight">
                &quot;If I invest this much, how many years to reach profit?&quot;
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <span className="text-xs text-slate-400">Target Freedom Goal:</span>
              <span className="px-3 py-1 bg-slate-800 rounded-lg text-emerald-400 font-mono font-bold text-sm">
                ${targetGoal.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-6 sm:mt-8">
            {/* Sliders Controls */}
            <div className="space-y-6 min-w-0">
              <div>
                <div className="flex flex-wrap justify-between gap-1 text-sm mb-2 font-medium">
                  <span className="text-slate-300">Monthly Contribution:</span>
                  <span className="text-emerald-400 font-mono font-bold">${monthlyInvest.toLocaleString()} / mo</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="5000"
                  step="100"
                  value={monthlyInvest}
                  onChange={(e) => setMonthlyInvest(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>$200/mo</span>
                  <span>$2,500/mo</span>
                  <span>$5,000/mo</span>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap justify-between gap-1 text-sm mb-2 font-medium">
                  <span className="text-slate-300">Expected Annual ROI:</span>
                  <span className="text-cyan-400 font-mono font-bold">{expectedRoi}% (S&amp;P 500)</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="15"
                  step="0.5"
                  value={expectedRoi}
                  onChange={(e) => setExpectedRoi(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>4% (Bonds)</span>
                  <span>9.5% (Index)</span>
                  <span>15% (Growth)</span>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap justify-between gap-1 text-sm mb-2 font-medium">
                  <span className="text-slate-300">Target Wealth Goal:</span>
                  <span className="text-indigo-400 font-mono font-bold">${targetGoal.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="100000"
                  max="2000000"
                  step="50000"
                  value={targetGoal}
                  onChange={(e) => setTargetGoal(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>
            </div>

            {/* Simulation Results Card */}
            <div className="rounded-2xl bg-slate-950 p-5 sm:p-6 border border-slate-800/80 flex flex-col justify-between min-w-0">
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Calculated Horizon
                </span>
                <div className="mt-2 text-3xl sm:text-5xl font-black text-white tracking-tight flex flex-wrap items-baseline gap-2">
                  <span className="text-emerald-400">{years}</span>
                  <span className="text-lg sm:text-xl font-medium text-slate-400">years</span>
                  {remMonths > 0 && (
                    <>
                      <span className="text-teal-400">{remMonths}</span>
                      <span className="text-lg sm:text-xl font-medium text-slate-400">mos</span>
                    </>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  At this investment rate, you reach your financial goal of ${targetGoal.toLocaleString()} in {years} years.
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-800 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-4">
                <div className="min-w-0">
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 font-medium block">
                    Your Total Deposits
                  </span>
                  <div className="text-base sm:text-lg font-bold text-slate-200 font-mono mt-0.5 break-words">
                    ${totalDeposited.toLocaleString()}
                  </div>
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] uppercase tracking-wider text-emerald-400 font-medium block">
                    Compound Profit
                  </span>
                  <div className="text-base sm:text-lg font-bold text-emerald-400 font-mono mt-0.5 break-words">
                    +${totalProfit.toLocaleString()}
                  </div>
                </div>
              </div>

              <button
                onClick={handleLaunchDemo}
                className="mt-6 w-full py-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold text-sm border border-emerald-500/30 transition-all flex items-center justify-center space-x-1.5 cool-button"
              >
                <span>Open Full Engine in Dashboard</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t border-slate-800/60">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">
            Built For Employees &amp; Creators
          </h3>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Complete Command Over Every Dollar
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Everything a working professional needs to break free of financial anxiety and build long-term independence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500/30 transition-all group interactive-card">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-110 transition-transform">
              <DollarSign className="w-6 h-6" />
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-white mb-2">Income &amp; Side Hustles</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Track primary day-job salary alongside side businesses, freelancing, and passive dividend streams.
              Monitor gross vs net take-home cash flow.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/30 transition-all group interactive-card">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-5 group-hover:scale-110 transition-transform">
              <Flame className="w-6 h-6" />
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-white mb-2">Loan &amp; Debt Crusher</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Amortization engine for auto loans, student loans, mortgages, and personal loans. Simulate extra
              monthly payments to calculate exact interest and years saved.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-indigo-500/30 transition-all group interactive-card">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-5 group-hover:scale-110 transition-transform">
              <Sparkles className="w-6 h-6" />
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-white mb-2">Wealth Horizon Simulator</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Plan target savings and investment amounts. Dynamic compound growth curves show you exactly how many
              years until you reach financial freedom.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
