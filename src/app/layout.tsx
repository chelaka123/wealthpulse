import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import { getSessionUser } from '@/lib/auth';

export const metadata: Metadata = {
  title: 'WealthPulse | Personal Wealth, Debt Payoff & Investment Profit Horizon',
  description:
    'Comprehensive personal finance suite for working professionals. Track salary & side incomes, eliminate loans faster, master bills & rent, and simulate your compound investment wealth horizon.',
  keywords: [
    'personal finance',
    'wealth planning',
    'debt payoff calculator',
    'compound interest calculator',
    'portfolio tracking',
    'FIRE calculator',
    'budgeting',
  ],
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();

  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col bg-slate-950 text-slate-100 antialiased selection:bg-emerald-500 selection:text-slate-950">
        <Navbar user={user} />
        <main className="flex-1 flex flex-col">{children}</main>
        <footer className="border-t border-slate-900 bg-slate-950/60 py-8 px-4 text-center text-xs text-slate-500">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-slate-400">WealthPulse</span>
              <span>— Modern Financial Freedom Platform</span>
            </div>
            <div className="flex items-center space-x-4 text-slate-400">
              <span>Next.js App Router</span>
              <span>•</span>
              <span>PostgreSQL & Prisma</span>
              <span>•</span>
              <span>Vercel Optimized</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
