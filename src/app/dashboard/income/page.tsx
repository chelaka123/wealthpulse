'use client';

import React, { useEffect, useState } from 'react';
import {
  Wallet,
  Plus,
  Trash2,
  DollarSign,
  Briefcase,
  TrendingUp,
  Building,
  CheckCircle2,
  X,
  PieChart as PieIcon,
  HelpCircle,
} from 'lucide-react';

export default function IncomeManagerPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // New income form state
  const [name, setName] = useState('');
  const [type, setType] = useState('JOB_SALARY');
  const [amount, setAmount] = useState('');
  const [frequency, setFrequency] = useState('MONTHLY');
  const [isTaxDeducted, setIsTaxDeducted] = useState(true);
  const [notes, setNotes] = useState('');

  const fetchIncomeData = async () => {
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
    fetchIncomeData();
  }, []);

  const handleAddIncome = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !amount) return;
    setSubmitting(true);

    try {
      const res = await fetch('/api/financials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'ADD_INCOME',
          payload: {
            name,
            type,
            amount,
            frequency,
            isTaxDeducted,
            notes,
          },
        }),
      });

      if (res.ok) {
        setShowAddModal(false);
        setName('');
        setAmount('');
        setNotes('');
        await fetchIncomeData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to remove this income source?')) return;
    try {
      const res = await fetch('/api/financials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'DELETE_INCOME',
          payload: { id },
        }),
      });
      if (res.ok) {
        await fetchIncomeData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-emerald-500/20 border-t-emerald-400 rounded-full animate-spin" />
      </div>
    );
  }

  const { user, incomes = [], metrics = {} } = data || {};
  const currency = user?.currency || '$';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Income & Revenue Streams
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              {incomes.length} Streams
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Track your day-job salary, side businesses, freelancing, and passive investments
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Income Stream</span>
        </button>
      </div>

      {/* Income Summary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Total Monthly Inflow
          </span>
          <div className="mt-2 text-3xl font-extrabold text-white font-mono">
            {currency}{(metrics.totalMonthlyIncome || 0).toLocaleString()}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Annualized: {currency}{((metrics.totalMonthlyIncome || 0) * 12).toLocaleString()} / year
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Primary Job Salary
          </span>
          <div className="mt-2 text-3xl font-extrabold text-emerald-400 font-mono">
            {currency}{(metrics.primaryJobIncome || 0).toLocaleString()}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {metrics.totalMonthlyIncome > 0
              ? `${Math.round(((metrics.primaryJobIncome || 0) / metrics.totalMonthlyIncome) * 100)}% of total income`
              : '0%'}
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Side Business & Passive
          </span>
          <div className="mt-2 text-3xl font-extrabold text-cyan-400 font-mono">
            {currency}{(metrics.secondaryIncome || 0).toLocaleString()}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {metrics.totalMonthlyIncome > 0
              ? `${Math.round(((metrics.secondaryIncome || 0) / metrics.totalMonthlyIncome) * 100)}% diversification`
              : '0%'}
          </p>
        </div>
      </div>

      {/* Incomes Table / List */}
      <div className="rounded-3xl bg-slate-900/60 border border-slate-800 overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Active Income Streams</h2>
          <span className="text-xs text-slate-400">All recurring paychecks & revenue sources</span>
        </div>

        <div className="divide-y divide-slate-800/80">
          {incomes.map((inc: any) => {
            const isSalary = inc.type === 'JOB_SALARY';
            const isBusiness = inc.type === 'SIDE_BUSINESS';
            return (
              <div
                key={inc.id}
                className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-800/20 transition-all"
              >
                <div className="flex items-start space-x-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isSalary
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : isBusiness
                        ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                        : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                    }`}
                  >
                    {isSalary ? <Briefcase className="w-5 h-5" /> : <Building className="w-5 h-5" />}
                  </div>

                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-white text-base">{inc.name}</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-300">
                        {inc.type.replace('_', ' ')}
                      </span>
                      {inc.isTaxDeducted && (
                        <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                          Tax Deducted (Net)
                        </span>
                      )}
                    </div>
                    {inc.notes && <p className="text-xs text-slate-400 mt-1">{inc.notes}</p>}
                  </div>
                </div>

                <div className="flex items-center space-x-6 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="text-right">
                    <div className="text-xl font-bold font-mono text-white">
                      {currency}{inc.amount.toLocaleString()}
                    </div>
                    <div className="text-[11px] text-slate-400 uppercase font-medium">
                      per {inc.frequency.toLowerCase()}
                    </div>
                  </div>

                  <button
                    onClick={() => handleDelete(inc.id)}
                    title="Delete source"
                    className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Income Stream Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-md p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">Add Income Stream</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddIncome} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Stream Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Senior Backend Role, Freelance Design, Airbnb"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 text-sm text-white placeholder-slate-600 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Category Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white outline-none"
                  >
                    <option value="JOB_SALARY">Day Job Salary</option>
                    <option value="SIDE_BUSINESS">Side Business</option>
                    <option value="FREELANCE">Freelancing</option>
                    <option value="DIVIDENDS">Dividends / Passive</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Pay Frequency</label>
                  <select
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white outline-none"
                  >
                    <option value="MONTHLY">Monthly</option>
                    <option value="BI_WEEKLY">Bi-Weekly (Every 2 weeks)</option>
                    <option value="WEEKLY">Weekly</option>
                    <option value="ANNUAL">Annual Salary</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Amount ({currency})</label>
                <input
                  type="number"
                  required
                  step="any"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="e.g. 6500"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 text-sm text-white placeholder-slate-600 outline-none font-mono"
                />
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="taxDeducted"
                  checked={isTaxDeducted}
                  onChange={(e) => setIsTaxDeducted(e.target.checked)}
                  className="w-4 h-4 rounded text-emerald-500 bg-slate-950 border-slate-800 focus:ring-0"
                />
                <label htmlFor="taxDeducted" className="text-xs text-slate-300">
                  This amount is net take-home pay (after tax)
                </label>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Notes (Optional)</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Includes quarterly bonus, remote stipend"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-600 outline-none"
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
                  className="px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400"
                >
                  {submitting ? 'Saving...' : 'Save Stream'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
