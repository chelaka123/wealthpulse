'use client';

import React, { useEffect, useState } from 'react';
import {
  Plus,
  Trash2,
  Building,
  Zap,
  ShoppingBag,
  X,
} from 'lucide-react';

export default function ExpensesManagerPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('RENT_HOUSING');
  const [amount, setAmount] = useState('');
  const [frequency] = useState('MONTHLY');
  const [dueDateDay, setDueDateDay] = useState('');
  const [isEssential] = useState(true);

  const fetchExpensesData = async () => {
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
    }
  };

  useEffect(() => {
    fetchExpensesData();
  }, []);

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount) return;
    setSubmitting(true);

    try {
      const res = await fetch('/api/financials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'ADD_EXPENSE',
          payload: {
            title,
            category,
            amount,
            frequency,
            dueDateDay: dueDateDay || null,
            isEssential,
          },
        }),
      });

      if (res.ok) {
        setShowAddModal(false);
        setTitle('');
        setAmount('');
        setDueDateDay('');
        await fetchExpensesData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteExpense = async (id: string) => {
    if (!confirm('Are you sure you want to remove this expense?')) return;
    try {
      const res = await fetch('/api/financials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'DELETE_EXPENSE',
          payload: { id },
        }),
      });
      if (res.ok) {
        await fetchExpensesData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-cyan-500/20 border-t-cyan-400 rounded-full animate-spin" />
      </div>
    );
  }

  const { user, expenses = [], metrics = {} } = data || {};
  const currency = user?.currency || 'Rs.';

  const rentExpenses = expenses.filter((e: any) => e.category === 'RENT_HOUSING');
  const utilityExpenses = expenses.filter(
    (e: any) => e.category === 'UTILITIES' || e.category === 'SUBSCRIPTIONS'
  );
  const otherExpenses = expenses.filter(
    (e: any) => e.category !== 'RENT_HOUSING' && e.category !== 'UTILITIES' && e.category !== 'SUBSCRIPTIONS'
  );

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Bills, Rent &amp; Living Costs
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shrink-0">
              {expenses.length} Recurring Items
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Maintain fixed housing costs, utilities, and daily essentials
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="w-full sm:w-auto justify-center flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-bold text-xs shadow-md shadow-cyan-500/20 transition-all cool-button shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Bill or Rent</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/60 border border-slate-800 interactive-card min-w-0">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Total Monthly Living Outflow
          </span>
          <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-white font-mono break-words">
            {currency}{(metrics.totalMonthlyExpenses || 0).toLocaleString()}
          </div>
          <p className="text-xs text-slate-500 mt-1">Rent + Utilities + Essentials</p>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/60 border border-slate-800 interactive-card min-w-0">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Housing &amp; Rent
          </span>
          <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-indigo-400 font-mono break-words">
            {currency}{(metrics.rentAndHousing || 0).toLocaleString()}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {metrics.totalMonthlyIncome > 0
              ? `${Math.round(((metrics.rentAndHousing || 0) / metrics.totalMonthlyIncome) * 100)}% of monthly income`
              : '0%'}
          </p>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/60 border border-slate-800 interactive-card min-w-0">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Utilities &amp; Subscriptions
          </span>
          <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-cyan-400 font-mono break-words">
            {currency}{(metrics.billsAndUtilities || 0).toLocaleString()}
          </div>
          <p className="text-xs text-slate-500 mt-1">Power, gas, mobile &amp; internet</p>
        </div>
      </div>

      {/* Main Expense Groups */}
      <div className="space-y-6">
        {/* Housing & Rent Section */}
        <div className="rounded-3xl bg-slate-900/60 border border-slate-800 overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-950/40">
            <div className="flex items-center space-x-2">
              <Building className="w-5 h-5 text-indigo-400 shrink-0" />
              <h2 className="text-base font-bold text-white">Rent &amp; Housing</h2>
            </div>
            <span className="text-xs font-mono text-indigo-400 font-semibold">
              {currency}{(metrics.rentAndHousing || 0).toLocaleString()} / mo
            </span>
          </div>

          <div className="divide-y divide-slate-800/80">
            {rentExpenses.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-400">No rent or housing logged.</div>
            ) : (
              rentExpenses.map((exp: any) => (
                <div key={exp.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 hover:bg-slate-800/20">
                  <div className="min-w-0 flex-1">
                    <span className="font-semibold text-white text-sm break-words block">{exp.title}</span>
                    <div className="text-[11px] text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
                      {exp.dueDateDay && <span>Due on day {exp.dueDateDay} of each month</span>}
                      <span className="text-emerald-400">Essential Fixed Cost</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end space-x-4 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800/60">
                    <span className="text-base font-bold font-mono text-white">
                      {currency}{exp.amount.toLocaleString()} / mo
                    </span>
                    <button
                      onClick={() => handleDeleteExpense(exp.id)}
                      className="p-1.5 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Utilities & Bills Section */}
        <div className="rounded-3xl bg-slate-900/60 border border-slate-800 overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-950/40">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-cyan-400 shrink-0" />
              <h2 className="text-base font-bold text-white">Utilities &amp; Recurring Bills</h2>
            </div>
            <span className="text-xs font-mono text-cyan-400 font-semibold">
              {currency}{(metrics.billsAndUtilities || 0).toLocaleString()} / mo
            </span>
          </div>

          <div className="divide-y divide-slate-800/80">
            {utilityExpenses.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-400">No utility bills logged.</div>
            ) : (
              utilityExpenses.map((exp: any) => (
                <div key={exp.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 hover:bg-slate-800/20">
                  <div className="min-w-0 flex-1">
                    <span className="font-semibold text-white text-sm break-words block">{exp.title}</span>
                    <div className="text-[11px] text-slate-400 flex flex-wrap items-center gap-2 mt-0.5">
                      <span className="px-1.5 py-0.5 bg-slate-800 rounded text-[10px] text-slate-300">
                        {exp.category}
                      </span>
                      {exp.dueDateDay && <span>Due day: {exp.dueDateDay}</span>}
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end space-x-4 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800/60">
                    <span className="text-base font-bold font-mono text-white">
                      {currency}{exp.amount.toLocaleString()} / mo
                    </span>
                    <button
                      onClick={() => handleDeleteExpense(exp.id)}
                      className="p-1.5 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Other Living Expenses */}
        {otherExpenses.length > 0 && (
          <div className="rounded-3xl bg-slate-900/60 border border-slate-800 overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-950/40">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-5 h-5 text-amber-400 shrink-0" />
                <h2 className="text-base font-bold text-white">Lifestyle &amp; Living Essentials</h2>
              </div>
              <span className="text-xs font-mono text-amber-400 font-semibold">
                {currency}{(metrics.otherLivingExpenses || 0).toLocaleString()} / mo
              </span>
            </div>

            <div className="divide-y divide-slate-800/80">
              {otherExpenses.map((exp: any) => (
                <div key={exp.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 hover:bg-slate-800/20">
                  <div className="min-w-0 flex-1 flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-white text-sm break-words">{exp.title}</span>
                    <span className="px-1.5 py-0.5 bg-slate-800 rounded text-[10px] text-slate-300 shrink-0">
                      {exp.category}
                    </span>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end space-x-4 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800/60">
                    <span className="text-base font-bold font-mono text-white">
                      {currency}{exp.amount.toLocaleString()} / mo
                    </span>
                    <button
                      onClick={() => handleDeleteExpense(exp.id)}
                      className="p-1.5 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-md max-h-[90vh] overflow-y-auto p-5 sm:p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">Add Bill, Rent or Expense</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddExpense} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Expense Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Apartment Rent, Electric Bill, Fiber"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-600 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white outline-none"
                  >
                    <option value="RENT_HOUSING">Rent / Housing</option>
                    <option value="UTILITIES">Utilities (Power, Water, Gas)</option>
                    <option value="SUBSCRIPTIONS">Subscriptions &amp; Internet</option>
                    <option value="GROCERIES">Groceries &amp; Food</option>
                    <option value="TRANSPORT">Transport &amp; Gas</option>
                    <option value="HEALTHCARE">Healthcare &amp; Insurance</option>
                    <option value="OTHER">Other Discretionary</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Monthly Amount ({currency})
                  </label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="e.g. 25000"
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white font-mono outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Due Day of Month (Optional, 1-31)
                </label>
                <input
                  type="number"
                  min="1"
                  max="31"
                  value={dueDateDay}
                  onChange={(e) => setDueDateDay(e.target.value)}
                  placeholder="e.g. 1 or 15"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white font-mono outline-none"
                />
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
                  className="px-5 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400"
                >
                  {submitting ? 'Saving...' : 'Add Expense'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
