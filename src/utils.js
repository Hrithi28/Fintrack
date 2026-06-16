export const CATEGORIES = [
  { value: 'Food',          label: 'Food & dining',   icon: 'ti-fork',         color: '#1D9E75', type: 'expense' },
  { value: 'Transport',     label: 'Transport',        icon: 'ti-car',          color: '#378ADD', type: 'expense' },
  { value: 'Shopping',      label: 'Shopping',         icon: 'ti-shopping-bag', color: '#D85A30', type: 'expense' },
  { value: 'Health',        label: 'Health',           icon: 'ti-heart',        color: '#D4537E', type: 'expense' },
  { value: 'Entertainment', label: 'Entertainment',    icon: 'ti-device-tv',    color: '#7F77DD', type: 'expense' },
  { value: 'Utilities',     label: 'Utilities',        icon: 'ti-bolt',         color: '#BA7517', type: 'expense' },
  { value: 'Salary',        label: 'Salary',           icon: 'ti-briefcase',    color: '#639922', type: 'income'  },
  { value: 'Freelance',     label: 'Freelance',        icon: 'ti-code',         color: '#3C3489', type: 'income'  },
  { value: 'Other',         label: 'Other',            icon: 'ti-circle-dot',   color: '#888780', type: 'both'    },
];

export const CAT_MAP = Object.fromEntries(CATEGORIES.map(c => [c.value, c]));

export function fmt(n) {
  return '₹' + Number(n).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

export function computeMetrics(txData) {
  const income  = txData.filter(t => t.type === 'income').reduce((a, t) => a + t.amount, 0);
  const expense = txData.filter(t => t.type === 'expense').reduce((a, t) => a + t.amount, 0);
  const net     = income - expense;
  const catTotals = {};
  txData.filter(t => t.type === 'expense').forEach(t => {
    catTotals[t.category] = (catTotals[t.category] || 0) + t.amount;
  });
  const topCat = Object.entries(catTotals).sort((a, b) => b[1] - a[1])[0] || null;
  return { income, expense, net, catTotals, topCat };
}

export function generateInsight(txData) {
  if (txData.length < 2) return null;
  const { income, expense, net, topCat } = computeMetrics(txData);
  const savingsRate = income > 0 ? (net / income) * 100 : null;

  if (income === 0 && expense > 0) {
    return {
      title: 'No income recorded yet',
      text: `You've logged ${fmt(expense)} in expenses but no income. Add your salary or freelance earnings to see your savings rate.`,
    };
  }
  if (savingsRate !== null && savingsRate < 0) {
    return {
      title: 'Spending exceeds income',
      text: `Your expenses are ${fmt(Math.abs(net))} more than your income this period. Consider reviewing your ${topCat ? topCat[0].toLowerCase() : ''} spending — it's your largest category at ${topCat ? fmt(topCat[1]) : '—'}.`,
    };
  }
  if (savingsRate !== null && savingsRate < 20) {
    return {
      title: `Savings rate is ${savingsRate.toFixed(0)}%`,
      text: `A healthy savings rate is 20% or more. Your biggest expense is ${topCat ? topCat[0] + ' at ' + fmt(topCat[1]) : '—'} — trimming it could make a real difference.`,
    };
  }
  return {
    title: `Great savings rate — ${savingsRate !== null ? savingsRate.toFixed(0) : 0}%`,
    text: `You're saving ${savingsRate !== null ? savingsRate.toFixed(0) : 0}% of your income. ${topCat ? 'Highest spend is ' + topCat[0] + ' at ' + fmt(topCat[1]) + '.' : ''} Keep it up!`,
  };
}

export function loadTx() {
  try { return JSON.parse(localStorage.getItem('fintrack-txs') || '[]'); } catch { return []; }
}

export function saveTx(txData) {
  localStorage.setItem('fintrack-txs', JSON.stringify(txData));
}
