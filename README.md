# Finsight — Finance Dashboard

A clean, interactive finance dashboard built with React + Recharts, styled with a dark-first design aesthetic matching the Mandeep Gehlot portfolio palette (dark slate · Electric Blue · mint green).

## Live Preview

Run locally with the steps below, or deploy instantly to Netlify / Vercel by dropping the `dist/` folder.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 19 + Vite |
| Charts | Recharts |
| Styling | Pure CSS custom properties (no UI library) |
| State | React Context API + localStorage |
| Data | Static mock data (35 transactions, Jan–Apr 2026) |

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server  (http://localhost:5173)
npm run dev

# 3. Production build
npm run build
npm run preview
```

---

## Features

### Dashboard Overview
- **4 Summary Cards** — Total Balance, Income, Expenses, Savings Rate
- **3 Chart Types** switchable via tab bar:
  - Area chart (balance trend over time)
  - Grouped bar chart (monthly income vs expense)
  - Donut pie chart (spending by category)
- **Spending Breakdown** sidebar with per-category progress bars

### Transactions Table
- **Search** by category or description
- **Filter** by type (income / expense) and category
- **Sort** by date, amount, or category (asc / desc toggle)
- **Pagination** — 8 rows per page

### Role-Based UI (RBAC simulation)
Switch roles via the header dropdown:

| Role | Capabilities |
|---|---|
| **Viewer** | Read-only: see all data, charts, insights |
| **Admin** | All Viewer access + Add / Edit / Delete transactions |

No backend required — role state lives in React Context.

### Insights Panel
Auto-generated from live data:
- Highest spending category (with % of total)
- Month-over-month expense change
- Average monthly savings
- Most frequently transacted category

### Optional Enhancements Implemented
- ✅ **Dark / Light mode** toggle (persists via CSS variables)
- ✅ **localStorage persistence** — transactions survive page refresh
- ✅ **Export CSV** — one-click download of all transaction data
- ✅ **Animations** — fadeUp reveals, hover transitions, glow effects
- ✅ **Empty state** handling in all sections
- ✅ **Responsive** layout (cards wrap, table scrolls horizontally)

---

## Project Structure

```
src/
├── context/
│   └── FinanceContext.jsx   # Global state (transactions, role, theme, CRUD)
├── data/
│   └── transactions.js      # 35 mock transactions across 4 months
├── components/
│   ├── Navbar.jsx            # Header with role switcher + theme toggle
│   ├── SummaryCards.jsx      # 4 metric cards
│   ├── Charts.jsx            # Area / Bar / Pie charts + breakdown sidebar
│   ├── Transactions.jsx      # Filterable, sortable, paginated table
│   ├── Insights.jsx          # 4 auto-generated insight cards
│   └── AddTransacation.jsx   # Modal form for adding transactions
├── pages/
│   └── Dashboard.jsx         # Layout orchestration + export button
├── index.css                 # CSS variables, base reset, animations
└── App.jsx                   # Root with theme sync
```

---

## Design Decisions

- **CSS custom properties** over a UI library — gives full control over theming with minimal overhead.
- **Context over Redux** — state is shallow and co-located; Context is sufficient and keeps the bundle lean.
- **Recharts** — declarative, composable, and pairs well with React's data flow.
- **localStorage** for persistence — meets the brief without requiring a backend or extra dependencies.
