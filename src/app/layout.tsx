import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getSessionUser } from '@/lib/auth';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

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

const themeInitScript = `
  (function() {
    try {
      var saved = localStorage.getItem('wealthpulse_theme');
      if (saved === 'light') {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
      } else {
        document.documentElement.classList.remove('light');
        document.documentElement.classList.add('dark');
      }
    } catch (e) {}
  })();
`;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col antialiased selection:bg-emerald-500 selection:text-slate-950">
        <Navbar user={user} />
        <main className="flex-1 flex flex-col w-full max-w-full overflow-x-clip">{children}</main>
        <Footer hasBottomNav={Boolean(user)} />
      </body>
    </html>
  );
}
