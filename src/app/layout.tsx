import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getSessionUser } from '@/lib/auth';

export const metadata: Metadata = {
  title: 'WealthPulse | Personal Wealth, Debt Payoff & Investment Profit Horizon',
  description:
    'Comprehensive personal finance suite engineered by Chelaka Sanahas for working professionals. Track salary & side incomes, eliminate loans faster, master bills & rent, and simulate your compound investment wealth horizon.',
  keywords: [
    'personal finance',
    'wealth planning',
    'debt payoff calculator',
    'compound interest calculator',
    'portfolio tracking',
    'FIRE calculator',
    'budgeting',
    'Chelaka Sanahas',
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
      <body className="min-h-screen flex flex-col antialiased selection:bg-emerald-500 selection:text-slate-950">
        <Navbar user={user} />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
