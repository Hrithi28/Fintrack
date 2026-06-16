import React, { useState } from 'react';
import { CATEGORIES, CAT_MAP, fmt } from '../utils';
import styles from './TransactionList.module.css';

export default function TransactionList({ txData, onDelete, onClearAll }) {
  const [typeF, setTypeF]   = useState('');
  const [catF,  setCatF]    = useState('');
  const [fromF, setFromF]   = useState('');
  const [toF,   setToF]     = useState('');

  let filtered = txData;
  if (typeF) filtered = filtered.filter(t => t.type === typeF);
  if (catF)  filtered = filtered.filter(t => t.category === catF);
  if (fromF) filtered = filtered.filter(t => t.date >= fromF);
  if (toF)   filtered = filtered.filter(t => t.date <= toF);

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <span className={styles.title}>All transactions</span>
        <button className={styles.clearBtn} onClick={onClearAll}>Clear all</button>
      </div>

      <div className={styles.filters}>
        <span className={styles.filterLabel}>Filter:</span>
        <select value={typeF} onChange={e => setTypeF(e.target.value)}>
          <option value="">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={catF} onChange={e => setCatF(e.target.value)}>
          <option value="">All categories</option>
          {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
        <input type="date" value={fromF} onChange={e => setFromF(e.target.value)} title="From date" />
        <input type="date" value={toF}   onChange={e => setToF(e.target.value)}   title="To date" />
        {(typeF||catF||fromF||toF) &&
          <button className={styles.resetBtn} onClick={() => { setTypeF(''); setCatF(''); setFromF(''); setToF(''); }}>
            Reset
          </button>
        }
      </div>

      <div className={styles.list} role="list" aria-label="Transaction list">
        {filtered.length === 0
          ? <div className={styles.empty}>
              <i className="ti ti-inbox" aria-hidden="true" style={{ fontSize: 28, display: 'block', marginBottom: 6 }} />
              No transactions found
            </div>
          : filtered.map(t => {
              const cat = CAT_MAP[t.category] || CAT_MAP['Other'];
              const d   = new Date(t.date + 'T00:00:00');
              return (
                <div key={t.id} className={styles.item} role="listitem">
                  <div className={styles.icon} style={{
                    background: t.type === 'income' ? 'var(--green-light)' : 'var(--red-light)',
                    color: t.type === 'income' ? 'var(--green)' : 'var(--red)',
                  }}>
                    <i className={`ti ${cat.icon}`} aria-hidden="true" />
                  </div>
                  <div className={styles.info}>
                    <div className={styles.itemTitle}>{t.category}{t.note ? ` · ${t.note}` : ''}</div>
                    <div className={styles.itemDate}>{d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                  </div>
                  <div className={styles.amount} style={{ color: t.type === 'income' ? 'var(--green)' : 'var(--red)' }}>
                    {t.type === 'income' ? '+' : '−'}{fmt(t.amount)}
                  </div>
                  <button className={styles.del} onClick={() => onDelete(t.id)} aria-label={`Delete ${t.category} transaction`}>
                    <i className="ti ti-trash" aria-hidden="true" />
                  </button>
                </div>
              );
            })
        }
      </div>
    </div>
  );
}
