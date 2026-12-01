'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  TrendingUp,
  Wallet,
  Sparkles,
  LogOut,
  Menu,
  X,
  PlayCircle,
  Github,
  Mail,
  Flame,
  Building,
  Zap,
  User as UserIcon,
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';

interface NavbarProps {
  user?: {
    name: string;
    email: string;
    currency?: string;
    avatarUrl?: string | null;
  } | null;
}

export default function Navbar({ user }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const navLinks = [
    { href: '/dashboard', label: 'Cockpit', shortLabel: 'Cockpit', icon: Zap },
    { href: '/dashboard/income', label: 'Cash Flow', shortLabel: 'Income', icon: Wallet },
    { href: '/dashboard/loans', label: 'Debt Crusher', shortLabel: 'Loans', icon: Flame, color: 'text-rose-500 dark:text-rose-400' },
    { href: '/dashboard/expenses', label: 'Living Runway', shortLabel: 'Bills', icon: Building },
    { href: '/dashboard/wealth-engine', label: 'Wealth Horizon', shortLabel: 'Wealth', icon: Sparkles, highlight: true },
  ];

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setMobileMenuOpen(false);
      router.push('/');
      router.refresh();
    } catch (err) {
      console.error(err);
    } finally {
      setLoggingOut(false);
    }
  };

  const handleLaunchDemo = async () => {
    try {
      const res = await fetch('/api/auth/demo', { method: 'POST' });
      if (res.ok) {
        setMobileMenuOpen(false);
        router.push('/dashboard');
        router.refresh();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800/80 bg-white/95 dark:bg-slate-950/85 backdrop-blur-xl transition-colors">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-2">
            {/* Logo & Brand — Crisp dark text in light mode, crisp white in dark mode */}
            <div className="flex items-center min-w-0 shrink-0">
              <Link href={user ? '/dashboard' : '/'} className="flex items-center space-x-2 sm:space-x-2.5 group cool-button">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-500 p-0.5 shadow-lg shadow-emerald-500/20 group-hover:shadow-emerald-500/40 group-hover:scale-105 transition-all shrink-0">
                  <div className="w-full h-full bg-white dark:bg-slate-950 rounded-[14px] flex items-center justify-center transition-colors">
                    <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 dark:text-emerald-400 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight transition-colors leading-none">
                    Wealth<span className="text-emerald-600 dark:text-emerald-400">Pulse</span>
                  </span>
                  <span className="text-[9px] uppercase tracking-widest text-slate-500 dark:text-slate-400 font-bold mt-0.5 flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                    <span>Velocity Hub</span>
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            {user && (
              <div className="hidden lg:flex items-center space-x-1 p-1 rounded-2xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/60 shadow-inner">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cool-button ${
                        isActive
                          ? 'bg-emerald-500/15 dark:bg-gradient-to-r dark:from-emerald-500/20 dark:to-teal-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 shadow-sm'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <Icon
                        className={`w-3.5 h-3.5 ${
                          isActive ? 'text-emerald-600 dark:text-emerald-400' : link.color || 'text-slate-500 dark:text-slate-400'
                        }`}
                      />
                      <span>{link.label}</span>
                      {link.highlight && (
                        <span className="text-[9px] bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-black px-1.5 py-0.2 rounded-full uppercase tracking-tighter shadow-sm">
                          AI Sim
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            )}

            {/* Desktop Right Action Icons & Social buttons */}
            <div className="hidden lg:flex items-center space-x-2.5 shrink-0">
              <div className="flex items-center space-x-1 pr-2 border-r border-slate-200 dark:border-slate-800">
                <a
                  href="https://github.com/chelaka123/wealthpulse"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub Repository (@chelaka123)"
                  className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all cool-button"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="mailto:chelaka2009@gmail.com"
                  title="Direct Email to Chelaka (chelaka2009@gmail.com)"
                  className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-500/10 transition-all cool-button"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>

              <ThemeToggle />

              {user ? (
                <div className="flex items-center space-x-2 pl-1">
                  <Link
                    href="/dashboard/profile"
                    className="flex items-center space-x-2.5 p-1 pr-3 rounded-2xl bg-slate-50 dark:bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800/70 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all duration-200 group cool-button shadow-sm"
                    title="Profile & Settings"
                  >
                    <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-emerald-500/50 bg-emerald-500/20 flex items-center justify-center text-emerald-700 dark:text-emerald-400 font-extrabold text-xs shrink-0">
                      {user.avatarUrl ? (
                        <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
                      ) : (
                        user.name?.charAt(0).toUpperCase() || 'C'
                      )}
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 line-clamp-1 max-w-[110px] transition-colors">
                        {user.name}
                      </span>
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono font-bold leading-none">
                        {user.currency || 'Rs.'} Active
                      </span>
                    </div>
                  </Link>

                  <button
                    onClick={handleLogout}
                    disabled={loggingOut}
                    title="Sign out"
                    className="p-2 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all cool-button"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleLaunchDemo}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-slate-800/80 hover:bg-emerald-100 dark:hover:bg-slate-700/80 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 text-xs font-bold transition-all cool-button shadow-sm"
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    <span>Instant Demo</span>
                  </button>
                  <Link
                    href="/login"
                    className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all cool-button"
                  >
                    Log In
                  </Link>
                  <Link
                    href="/register"
                    className="px-4 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 shadow-md shadow-emerald-500/25 transition-all cool-button"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile & Tablet Header Controls */}
            <div className="lg:hidden flex items-center space-x-2 shrink-0">
              <ThemeToggle />
              {user && (
                <Link
                  href="/dashboard/profile"
                  title="Profile & Settings"
                  className="w-8 h-8 rounded-full overflow-hidden border-2 border-emerald-500/50 bg-emerald-500/20 flex items-center justify-center text-emerald-700 dark:text-emerald-400 font-extrabold text-xs shrink-0"
                >
                  {user.avatarUrl ? (
                    <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
                  ) : (
                    user.name?.charAt(0).toUpperCase() || 'C'
                  )}
                </Link>
              )}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Open Navigation Menu"
                className="p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 border border-slate-200 dark:border-slate-800"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Slide-Down Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 pt-3 pb-6 space-y-3 shadow-xl">
            {user ? (
              <>
                <Link
                  href="/dashboard/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center space-x-3 pb-3 border-b border-slate-200 dark:border-slate-800"
                >
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-emerald-500/40 bg-emerald-500/20 flex items-center justify-center text-emerald-700 dark:text-emerald-400 font-bold text-sm shrink-0">
                    {user.avatarUrl ? (
                      <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                      user.name?.charAt(0).toUpperCase() || 'C'
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold text-slate-900 dark:text-white truncate">{user.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{user.email}</div>
                    <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                      Customize Profile & Photo ({user.currency || 'Rs.'}) →
                    </span>
                  </div>
                </Link>

                <div className="grid grid-cols-1 gap-1">
                  {navLinks.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold ${
                          isActive
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon className="w-4 h-4" />
                          <span>{link.label}</span>
                        </div>
                        {link.highlight && (
                          <span className="text-[10px] bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-black px-2 py-0.5 rounded-full">
                            AI Sim
                          </span>
                        )}
                      </Link>
                    );
                  })}
                  <Link
                    href="/dashboard/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-bold ${
                      pathname === '/dashboard/profile'
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                    }`}
                  >
                    <UserIcon className="w-4 h-4" />
                    <span>Profile & Currency Settings</span>
                  </Link>
                </div>

                {/* Mobile Social Links */}
                <div className="pt-2 flex items-center space-x-2 border-t border-slate-200 dark:border-slate-800">
                  <a
                    href="https://github.com/chelaka123/wealthpulse"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-300 text-xs text-center flex items-center justify-center space-x-1.5 font-bold"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href="mailto:chelaka2009@gmail.com"
                    className="flex-1 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 text-xs text-center flex items-center justify-center space-x-1.5 font-bold"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email Chelaka</span>
                  </a>
                </div>

                <div className="pt-1">
                  <button
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 text-sm font-bold"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>{loggingOut ? 'Signing Out...' : 'Log Out'}</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="space-y-2.5 pt-1">
                <button
                  onClick={handleLaunchDemo}
                  className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 text-sm font-bold"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>Launch Instant Demo</span>
                </button>
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center py-2.5 rounded-xl text-sm font-semibold bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200"
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950"
                >
                  Create Free Account
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Mobile Native-Style Bottom Navigation Bar for Logged-In Users */}
      {user && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 dark:border-slate-800/90 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl px-1 py-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.15)]">
          <div className="grid grid-cols-5 gap-0.5 max-w-md mx-auto">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-all ${
                    isActive
                      ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 mb-0.5 ${isActive ? 'text-emerald-600 dark:text-emerald-400' : link.color || ''}`} />
                  <span className="text-[10px] font-bold leading-tight truncate max-w-full">
                    {link.shortLabel}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
