# Fintrack — Personal Finance Tracker

A simple, clean personal finance tracker built with React. Log transactions, visualise spending by category, and get rule-based insights about your finances.

---

## Features

- **Add transactions** — amount, category, type (income / expense), date, optional note
- **Dashboard** — total income, total expenses, net balance, top spending category
- **Charts** — spending by category (bar chart) + income vs expenses (doughnut)
- **Transactions list** — filterable by type, category, and date range
- **Insight** — a rule-based observation about your savings rate and top spend
- **Persistent** — all data saved to `localStorage`, survives page refreshes
- **Dark mode** — respects system preference

---

## Tech stack

- React 18
- Chart.js 4
- CSS Modules
- Tabler Icons (webfont)

---

## Setup

### Prerequisites

- Node.js 16+ and npm

### Run locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm start
```

Opens at `http://localhost:3000`.

### Production build

```bash
npm run build
```

Output goes to the `build/` folder — ready to deploy.

---

## Deploy to Vercel

### Option A — Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Create React App and sets the build command to `npm run build` and output directory to `build`.

### Option B — Vercel dashboard

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repository
4. Leave all settings at defaults — Vercel detects React automatically
5. Click **Deploy**

### Option C — Netlify

```bash
npm run build
# Drag the `build/` folder to https://app.netlify.com/drop
```

Or connect the GitHub repo via the Netlify dashboard.

---
vercel link - https://fintrack-nz24cbnh0-hrithu28-3085s-projects.vercel.app/

## Project structure

```
fintrack/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AddTransaction.jsx   # Transaction form
│   │   ├── Charts.jsx           # Bar + doughnut charts
│   │   ├── Insight.jsx          # Rule-based insight banner
│   │   ├── MetricsBar.jsx       # 4 summary metric cards
│   │   └── TransactionList.jsx  # Filterable transaction list
│   ├── App.jsx                  # Shell + tab navigation
│   ├── App.module.css
│   ├── index.js
│   ├── index.css                # Design tokens + reset
│   └── utils.js                 # Helpers: fmt, computeMetrics, insight logic, localStorage
├── package.json
└── README.md
```

---

## Insight logic

The insight is rule-based and updates as you add data:

| Condition | Message |
|---|---|
| No income logged | Prompts you to add income |
| Expenses > income | Flags deficit, highlights top spend |
| Savings rate < 20% | Warns and names top category |
| Savings rate ≥ 20% | Celebrates and notes top category |

---

## License

MIT
