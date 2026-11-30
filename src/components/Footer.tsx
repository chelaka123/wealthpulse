'use client';

import React from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  Github,
  Mail,
  Linkedin,
  Twitter,
  Heart,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
  ExternalLink,
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/90 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-800/80">
          {/* Col 1: About WealthPulse */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-cyan-500 p-0.5 shadow-md shadow-emerald-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                </div>
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Wealth<span className="text-emerald-400">Pulse</span>
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
              A comprehensive personal wealth, debt elimination, and compound profit horizon platform
              engineered for working professionals. Track salary & side hustles, conquer loans with
              accelerated payoff simulations, manage fixed bills & rent, and simulate your compound
              investment horizon.
            </p>

            <div className="flex items-center space-x-3 text-xs text-slate-400">
              <span className="inline-flex items-center space-x-1 text-emerald-400 font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Next.js 14 • PostgreSQL • Vercel Ready</span>
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              Platform Features
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/dashboard" className="hover:text-emerald-400 transition-colors">
                  Financial Overview
                </Link>
              </li>
              <li>
                <Link href="/dashboard/income" className="hover:text-emerald-400 transition-colors">
                  Income & Streams
                </Link>
              </li>
              <li>
                <Link href="/dashboard/loans" className="hover:text-rose-400 transition-colors">
                  Loan & Debt Payoff Accelerator
                </Link>
              </li>
              <li>
                <Link href="/dashboard/expenses" className="hover:text-cyan-400 transition-colors">
                  Bills, Rent & Living Costs
                </Link>
              </li>
              <li>
                <Link href="/dashboard/wealth-engine" className="hover:text-emerald-400 transition-colors font-semibold flex items-center">
                  <span>Wealth & Profit Simulator</span>
                  <ArrowUpRight className="w-3 h-3 ml-0.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Creator & Social Links */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              Creator & Developer
            </span>
            <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
              <div className="text-xs font-bold text-white">Chelaka Sanahas</div>
              <div className="text-[11px] text-slate-400">
                Full-Stack Developer & WealthPulse Creator
              </div>

              {/* Email Link */}
              <a
                href="mailto:chelaka2009@gmail.com"
                className="flex items-center space-x-1.5 text-xs text-emerald-400 hover:underline pt-1"
              >
                <Mail className="w-3.5 h-3.5" />
                <span className="truncate">chelaka2009@gmail.com</span>
              </a>

              {/* Social Media Icons */}
              <div className="flex items-center space-x-2 pt-2 border-t border-slate-800">
                <a
                  href="https://github.com/chelaka123"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub Profile"
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="mailto:chelaka2009@gmail.com"
                  title="Direct Email"
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-emerald-400 transition-all"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href="https://github.com/chelaka123/wealthpulse"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Project Repository"
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-cyan-400 transition-all flex items-center space-x-1 text-[11px]"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Repo</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & attribution */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center space-x-2">
            <span>© 2026 WealthPulse. Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>by <strong className="text-slate-300">Chelaka Sanahas</strong>.</span>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href="mailto:chelaka2009@gmail.com"
              className="text-slate-400 hover:text-emerald-400 transition-colors"
            >
              Contact: chelaka2009@gmail.com
            </a>
            <span>•</span>
            <a
              href="https://github.com/chelaka123/wealthpulse"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
            >
              GitHub Project
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
