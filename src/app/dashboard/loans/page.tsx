'use client';

import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Plus,
  Trash2,
  X,
  Sparkles,
  Flame,
} from 'lucide-react';
import { calculateLoanPayoff } from '@/lib/finance-calculations';

export default function LoansManagerPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [selectedLoanId, setSelectedLoanId] = useState<string | null>(null);
  const [extraPaymentInput, setExtraPaymentInput] = useState<number>(100);

  const [name, setName] = useState('');
  const [totalPrincipal, setTotalPrincipal] = useState('');
  const [remainingBalance, setRemainingBalance] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [monthlyEMI, setMonthlyEMI] = useState('');
  const [termMonthsTotal, setTermMonthsTotal] = useState('');
  const [monthsRemaining, setMonthsRemaining] = useState('');

  const fetchLoanData = async () => {
    try {
      const res = await fetch('/api/financials');
      if (res.ok) {
        const json = await res.json();
        setData(json);
        if (json.loans?.length > 0 && !selectedLoanId) {
          setSelectedLoanId(json.loans[0].id);
          setExtraPaymentInput(json.loans[0].extraMonthlyPayment || 100);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLoanData();
  }, []);

  const handleAddLoan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !totalPrincipal || !interestRate || !monthlyEMI) return;
    setSubmitting(true);

    try {
      const res = await fetch('/api/financials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'ADD_LOAN',
          payload: {
            name,
            totalPrincipal,
            remainingBalance: remainingBalance || totalPrincipal,
            interestRate,
            monthlyEMI,
            termMonthsTotal: termMonthsTotal || 60,
            monthsRemaining: monthsRemaining || termMonthsTotal || 60,
          },
        }),
      });

      if (res.ok) {
        setShowAddModal(false);
        setName('');
        setTotalPrincipal('');
        setRemainingBalance('');
        setInterestRate('');
        setMonthlyEMI('');
        setTermMonthsTotal('');
        setMonthsRemaining('');
        await fetchLoanData();
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.7 } });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveExtraPayment = async (loanId: string, extraVal: number) => {
    try {
      const res = await fetch('/api/financials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'UPDATE_LOAN_EXTRA',
          payload: { id: loanId, extraMonthlyPayment: extraVal },
        }),
      });
      if (res.ok) {
        confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
        await fetchLoanData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteLoan = async (id: string) => {
    if (!confirm('Are you sure you want to remove this loan record?')) return;
    try {
      const res = await fetch('/api/financials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'DELETE_LOAN',
          payload: { id },
        }),
      });
      if (res.ok) {
        await fetchLoanData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-rose-500/20 border-t-rose-400 rounded-full animate-spin" />
      </div>
    );
  }

  const { user, loans = [], metrics = {} } = data || {};
  const currency = user?.currency || 'Rs.';

  const totalDebtBalance = loans.reduce((acc: number, l: any) => acc + l.remainingBalance, 0);
  const totalMonthlyEMI = metrics.totalMonthlyDebtEMI || 0;

  const activeLoan = loans.find((l: any) => l.id === selectedLoanId) || loans[0];
  const payoffSim = activeLoan
    ? calculateLoanPayoff({
        ...activeLoan,
        extraMonthlyPayment: extraPaymentInput,
      })
    : null;

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Debt &amp; Loan Payoff Accelerator
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20 shrink-0">
              {loans.length} Debts
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Simulate accelerated payments, save thousands in interest, and eliminate loans faster
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="w-full sm:w-auto justify-center flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-400 hover:to-pink-500 text-white font-bold text-xs shadow-md shadow-rose-500/20 transition-all cool-button shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Loan</span>
        </button>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/60 border border-slate-800 interactive-card min-w-0">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Total Outstanding Debt
          </span>
          <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-white font-mono break-words">
            {currency}{totalDebtBalance.toLocaleString()}
          </div>
          <p className="text-xs text-slate-500 mt-1">Across all active auto, student, and mortgage loans</p>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/60 border border-slate-800 interactive-card min-w-0">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Monthly Debt Obligations (EMI)
          </span>
          <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-rose-400 font-mono break-words">
            {currency}{totalMonthlyEMI.toLocaleString()} / mo
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Debt-to-Income: {metrics.debtToIncomeRatio || 0}%
          </p>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-500/20 interactive-card min-w-0">
          <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
            Freedom Accelerator
          </span>
          <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono break-words">
            {payoffSim ? `${payoffSim.monthsSaved} Mos Saved` : '0 Mos'}
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Interest saved:{' '}
            <strong className="text-emerald-600 dark:text-emerald-400 font-mono">
              +{currency}{payoffSim?.interestSaved.toLocaleString() || 0}
            </strong>
          </p>
        </div>
      </div>

      {/* Interactive Payoff Simulator Cockpit */}
      {activeLoan && payoffSim && (
        <div className="p-5 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="min-w-0">
              <div className="inline-flex items-center space-x-2 text-xs font-semibold text-rose-400 uppercase tracking-wider mb-1">
                <Flame className="w-3.5 h-3.5 shrink-0" />
                <span>Accelerated Payoff Simulator</span>
              </div>
              <h2 className="text-lg sm:text-2xl font-bold text-white tracking-tight break-words">
                Simulating: <span className="text-rose-400">{activeLoan.name}</span>
              </h2>
            </div>

            {loans.length > 1 && (
              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                <span className="text-xs text-slate-400">Select Loan:</span>
                <select
                  value={selectedLoanId || ''}
                  onChange={(e) => {
                    setSelectedLoanId(e.target.value);
                    const l = loans.find((x: any) => x.id === e.target.value);
                    if (l) setExtraPaymentInput(l.extraMonthlyPayment || 100);
                  }}
                  className="flex-1 md:flex-none px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none"
                >
                  {loans.map((l: any) => (
                    <option key={l.id} value={l.id}>
                      {l.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mt-6">
            {/* Left: Extra Payment Sliders */}
            <div className="space-y-5 min-w-0">
              <div>
                <div className="flex flex-wrap justify-between items-baseline gap-1 mb-2">
                  <span className="text-xs font-semibold text-slate-300">
                    Extra Monthly Principal Payment:
                  </span>
                  <span className="text-base sm:text-lg font-bold text-emerald-400 font-mono">
                    +{currency}{extraPaymentInput.toLocaleString()} / mo
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  step="25"
                  value={extraPaymentInput}
                  onChange={(e) => setExtraPaymentInput(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>+$0</span>
                  <span>+$250</span>
                  <span>+$500</span>
                  <span>+$1,000/mo</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-3">
                <div className="flex flex-wrap justify-between gap-1 text-xs">
                  <span className="text-slate-400">Regular Monthly EMI:</span>
                  <span className="text-white font-mono font-semibold">
                    {currency}{activeLoan.monthlyEMI.toLocaleString()} / mo
                  </span>
                </div>
                <div className="flex flex-wrap justify-between gap-1 text-xs">
                  <span className="text-slate-400">Total Payment with Extra:</span>
                  <span className="text-emerald-400 font-mono font-bold">
                    {currency}{(activeLoan.monthlyEMI + extraPaymentInput).toLocaleString()} / mo
                  </span>
                </div>
                <div className="flex flex-wrap justify-between gap-1 text-xs">
                  <span className="text-slate-400">Annual Interest Rate (APR):</span>
                  <span className="text-slate-200 font-mono font-semibold">{activeLoan.interestRate}%</span>
                </div>
              </div>

              <button
                onClick={() => handleSaveExtraPayment(activeLoan.id, extraPaymentInput)}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold transition-all flex items-center justify-center space-x-1.5 cool-button"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Save This Extra Payment Strategy</span>
              </button>
            </div>

            {/* Right: Savings & Comparison Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col justify-between min-w-0">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Standard Payoff
                  </span>
                  <div className="text-2xl font-black text-white font-mono mt-1">
                    {payoffSim.yearsStandard} <span className="text-xs font-normal text-slate-400">years</span>
                  </div>
                </div>
                <div className="text-[11px] text-slate-500 mt-2">
                  Duration: {payoffSim.monthsStandard} months
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/20 border border-emerald-500/30 flex flex-col justify-between min-w-0">
                <div>
                  <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                    Accelerated Payoff
                  </span>
                  <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono mt-1">
                    {payoffSim.yearsAccelerated} <span className="text-xs font-normal text-slate-600 dark:text-slate-300">years</span>
                  </div>
                </div>
                <div className="text-[11px] text-emerald-700 dark:text-emerald-400/90 font-medium mt-2">
                  🎉 {payoffSim.monthsSaved} months faster!
                </div>
              </div>

              <div className="sm:col-span-2 p-5 rounded-2xl bg-slate-950 border border-emerald-500/30 flex items-center justify-between gap-3 min-w-0">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    Total Hard-Cash Interest Saved
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-white font-mono mt-0.5 break-words">
                    +{currency}{payoffSim.interestSaved.toLocaleString()}
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold shrink-0">
                  💰
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Loan Cards List */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white">All Logged Loans</h2>
        {loans.length === 0 ? (
          <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 text-center text-xs text-slate-400">
            No loans logged yet! Click &quot;Add New Loan&quot; to simulate debt payoff.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {loans.map((loan: any) => {
              const paidOffAmount = loan.totalPrincipal - loan.remainingBalance;
              const progress = Math.min(100, Math.round((paidOffAmount / loan.totalPrincipal) * 100));

              return (
                <div
                  key={loan.id}
                  className="p-5 sm:p-6 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all space-y-4 interactive-card min-w-0"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-base font-bold text-white break-words">{loan.name}</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-400 shrink-0">
                          {loan.interestRate}% APR
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 mt-1">
                        EMI: {currency}{loan.monthlyEMI}/mo
                        {loan.extraMonthlyPayment > 0 && (
                          <span className="text-emerald-400 ml-2 font-medium">
                            (+{currency}{loan.extraMonthlyPayment} extra)
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      <button
                        onClick={() => {
                          setSelectedLoanId(loan.id);
                          setExtraPaymentInput(loan.extraMonthlyPayment || 100);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-400 font-semibold"
                      >
                        Simulate
                      </button>
                      <button
                        onClick={() => handleDeleteLoan(loan.id)}
                        className="p-1.5 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-rose-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div>
                    <div className="flex flex-wrap justify-between gap-1 text-xs mb-1.5">
                      <span className="text-slate-400">Remaining Balance</span>
                      <span className="font-mono font-bold text-rose-400">
                        {currency}{loan.remainingBalance.toLocaleString()} / {currency}{loan.totalPrincipal.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                      <span>{progress}% Paid Off</span>
                      <span>{loan.monthsRemaining} months left</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add Loan Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-md max-h-[90vh] overflow-y-auto p-5 sm:p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">Add Loan / Debt</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddLoan} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Loan Title</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Auto Loan, Student Debt, Mortgage"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-600 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Original Amount ({currency})
                  </label>
                  <input
                    type="number"
                    required
                    value={totalPrincipal}
                    onChange={(e) => setTotalPrincipal(e.target.value)}
                    placeholder="e.g. 250000"
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white font-mono outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Remaining Balance ({currency})
                  </label>
                  <input
                    type="number"
                    value={remainingBalance}
                    onChange={(e) => setRemainingBalance(e.target.value)}
                    placeholder="e.g. 150000"
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white font-mono outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Interest Rate (% APR)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={interestRate}
                    onChange={(e) => setInterestRate(e.target.value)}
                    placeholder="e.g. 5.5"
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white font-mono outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Monthly EMI ({currency})</label>
                  <input
                    type="number"
                    required
                    value={monthlyEMI}
                    onChange={(e) => setMonthlyEMI(e.target.value)}
                    placeholder="e.g. 4500"
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white font-mono outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Total Tenure (Months)</label>
                  <input
                    type="number"
                    value={termMonthsTotal}
                    onChange={(e) => setTermMonthsTotal(e.target.value)}
                    placeholder="e.g. 60"
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white font-mono outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Months Remaining</label>
                  <input
                    type="number"
                    value={monthsRemaining}
                    onChange={(e) => setMonthsRemaining(e.target.value)}
                    placeholder="e.g. 36"
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white font-mono outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end space-x-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 rounded-xl bg-rose-500 text-white font-bold text-xs hover:bg-rose-400"
                >
                  {submitting ? 'Saving...' : 'Add Loan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
