# 💎 WealthPulse — Personal Wealth, Debt Payoff & Investment Profit Horizon

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5.22-2D3748?style=for-the-badge&logo=prisma)](https://www.prisma.io/)
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel)](https://vercel.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

> A modern, full-stack personal finance and wealth acceleration platform designed for employed professionals. Master day-job salary and side hustles, eliminate debts and loans with extra-payment simulations, track fixed bills and rent, and accurately forecast your **compound investment profit horizon**.

---

## 🌟 Key Highlights & Features

### 1. 💼 Multi-Stream Income Command Center
* **Primary Salary & Day Job:** Track gross and net take-home pay, pay frequency (monthly, bi-weekly, annual), and tax deduction statuses.
* **Secondary & Side Business Incomes:** Seamlessly manage freelancing revenue, e-commerce, consulting retainers, dividends, and rental cash flows.
* **Real-time Income Diversification:** Visual breakdown showing job stability vs. secondary income velocity.

### 2. ⚡ Debt & Loan Payoff Accelerator
* **Comprehensive Loan Tracking:** Manage auto loans, student loans, mortgages, and personal loans with exact principal, remaining balance, APR interest rate, and scheduled EMI.
* **Interactive Accelerated Payoff Simulator:** Move the extra monthly payment slider to instantly compute:
  * **Months & Years Saved:** Exact timeline shaved off loan durations.
  * **Hard-Cash Interest Saved:** How thousands of dollars in compounding bank interest can be avoided.
  * **Amortization Curve Table:** Month-by-month remaining balance projections.

### 3. 🏠 Bills, Rent & Living Costs Runway
* **Housing Costs:** Track apartment rent or mortgage payments.
* **Recurring Utilities & Subscriptions:** Manage electric, water, fiber internet, mobile, and SaaS subscriptions with calendar due-day alerts.
* **50/30/20 Budget Health Metric:** Automated evaluation of Needs (50%), Wants (30%), and Savings (20%).

### 4. 🚀 Wealth Horizon & Profit Engine
* **"If I invest $X/month, in how many years will I reach my profit goal?"**
  * Enter target wealth goal, current starting capital, and monthly contribution.
  * Select expected annual ROI benchmark (6.5% Bonds, 9.6% S&P 500 Index Funds, 12% Growth).
  * Toggle 2.5% inflation adjustment for real purchasing power.
* **Calculated Horizon Output:**
  * Exact years and months countdown to target.
  * Clear separation of **Principal Invested** vs. **Compound Capital Gains (Pure Profit)**.
  * **Rule of 72 Doubling Time** indicator.
  * Interactive **Exponential Compounding Area Chart** and milestone table (Year 1, 3, 5, 10, 15, 20...).

### 5. 🎯 Recruiter & Evaluator Ready: 1-Click Instant Demo
* Visitors, recruiters, and portfolio reviewers can click **"Instant Demo"** to immediately explore a fully populated profile (Lead Software Engineer with salary, freelance clients, auto loan, student debt, living expenses, and an aggressive wealth horizon) without having to fill out forms or register.

### 6. 🎨 Fintech-Grade Design
* Dark and light mode toggle.
* Glassmorphism panels, glow effects, responsive charts with **Recharts**, and celebration confetti with **Canvas-Confetti**.

---

## 🛠️ Tech Stack & Architecture

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 14 (App Router)](https://nextjs.org/) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) with custom dark/light palette |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Charts** | [Recharts](https://recharts.org/) (Interactive Area, Donut, and Bar charts) |
| **Database ORM** | [Prisma ORM](https://www.prisma.io/) |
| **Database** | SQLite (zero-config local) / **Neon or Supabase PostgreSQL** (100% free for Vercel) |
| **Authentication** | Edge-friendly JWT tokens via `jose` and `bcryptjs` password hashing |
| **Hosting** | [Vercel](https://vercel.com/) |

---

## 🚀 Quick Start (Local Development)

### 1. Clone the repository
```bash
git clone https://github.com/your-username/wealthpulse.git
cd wealthpulse
```

### 2. Install dependencies
```bash
npm install
```

### 3. Initialize the database
```bash
npx prisma db push
```

### 4. (Optional) Seed demo data
```bash
npm run db:seed
```

### 5. Launch development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Free Cloud Database & Vercel Deployment

WealthPulse is 100% ready to deploy to Vercel with zero hosting costs.

### Step 1: Create a Free Cloud PostgreSQL Database
Choose either of these 100% free providers:
* **Option A: [Neon.tech](https://neon.tech/) (Recommended)**
  1. Sign up for a free Neon account.
  2. Create a project and copy the `postgres://...` connection string.
* **Option B: [Supabase](https://supabase.com/)**
  1. Create a free Supabase project.
  2. Go to Project Settings -> Database -> Connection String (URI, pooling mode).

### Step 2: Update Prisma Schema for PostgreSQL
In `prisma/schema.prisma`, update the datasource:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```
*(Or rename `prisma/schema.postgresql.prisma` to `prisma/schema.prisma`)*

### Step 3: Deploy to Vercel
1. Push your repository to **GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit of WealthPulse"
   git branch -M main
   git remote add origin https://github.com/your-username/wealthpulse.git
   git push -u origin main
   ```
2. Go to [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Import your `wealthpulse` repository.
4. Under **Environment Variables**, add:
   * `DATABASE_URL`: Your free Neon or Supabase connection string.
   * `JWT_SECRET`: Any random 32+ character secure string.
5. Click **Deploy**. Vercel will build and deploy your app in under 60 seconds!

---

## 📂 Project Directory Structure

```text
wealthpulse/
├── prisma/
│   ├── schema.prisma             # Primary Prisma Schema (SQLite / Postgres)
│   ├── schema.postgresql.prisma  # Drop-in PostgreSQL schema for cloud DB
│   └── seed.js                   # Seed script with realistic employee demo data
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/             # Login, Register, Logout, Me & 1-Click Demo
│   │   │   └── financials/       # Full CRUD for incomes, loans, expenses, goals
│   │   ├── dashboard/
│   │   │   ├── page.tsx          # Overview Command Center with Cash Flow Donut
│   │   │   ├── income/page.tsx   # Salary & Side Business manager
│   │   │   ├── loans/page.tsx    # Loan & Debt Payoff Accelerator with simulator
│   │   │   ├── expenses/page.tsx # Rent, Utilities & Bills tracker
│   │   │   └── wealth-engine/    # Investment & Profit Horizon simulator
│   │   ├── login/page.tsx        # Authentication sign-in
│   │   ├── register/page.tsx     # Account registration
│   │   ├── layout.tsx            # Global layout with user session & theme
│   │   ├── page.tsx              # High-converting landing page with live widget
│   │   └── globals.css           # Tailwind base, dark mode, glassmorphism
│   ├── components/
│   │   ├── Navbar.tsx            # Responsive navigation & demo launcher
│   │   └── ThemeToggle.tsx       # Dark / Light mode switch
│   └── lib/
│       ├── auth.ts               # JWT signing, cookie verification & bcrypt
│       ├── finance-calculations.ts # Core financial mathematics & simulation
│       └── prisma.ts             # Prisma client singleton
├── .env.example                  # Environment variable reference
├── vercel.json                   # Vercel deployment configuration
├── tailwind.config.js            # Custom fintech styling configuration
└── package.json                  # Dependencies and scripts
```

---

## 📄 License
This project is licensed under the [MIT License](LICENSE).
