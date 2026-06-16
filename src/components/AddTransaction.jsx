import React, { useState } from 'react';
import { CATEGORIES } from '../utils';
import styles from './AddTransaction.module.css';

const today = new Date().toISOString().split('T')[0];

export default function AddTransaction({ onAdd }) {
  const [type, setType]       = useState('expense');
  const [amount, setAmount]   = useState('');
  const [date, setDate]       = useState(today);
  const [category, setCat]    = useState('Food');
  const [note, setNote]       = useState('');
  const [msg, setMsg]         = useState(null);

  function handleAdd() {
    const val = parseFloat(amount);
    if (!val || val <= 0 || !date) {
      setMsg({ text: 'Please enter a valid amount and date.', ok: false });
      return;
    }
    onAdd({ id: Date.now(), type, amount: val, date, category, note: note.trim() });
    setAmount(''); setNote('');
    setMsg({ text: 'Transaction added!', ok: true });
    setTimeout(() => setMsg(null), 2500);
  }

  const filtered = CATEGORIES.filter(c => c.type === type || c.type === 'both');

  return (
    <div className={styles.panel}>
      <div className={styles.header}><span className={styles.title}>New transaction</span></div>

      <div className={styles.field}>
        <label>Type</label>
        <div className={styles.typeRow}>
          <button
            className={`${styles.typeBtn} ${type === 'expense' ? styles.expenseActive : ''}`}
            onClick={() => { setType('expense'); setCat('Food'); }}
          >
            <i className="ti ti-arrow-up-right" aria-hidden="true" /> Expense
          </button>
          <button
            className={`${styles.typeBtn} ${type === 'income' ? styles.incomeActive : ''}`}
            onClick={() => { setType('income'); setCat('Salary'); }}
          >
            <i className="ti ti-arrow-down-left" aria-hidden="true" /> Income
          </button>
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor="f-amount">Amount (₹)</label>
          <input id="f-amount" type="number" min="0" step="0.01" placeholder="0.00"
            value={amount} onChange={e => setAmount(e.target.value)} />
        </div>
        <div className={styles.field}>
          <label htmlFor="f-date">Date</label>
          <input id="f-date" type="date" value={date} onChange={e => setDate(e.target.value)} />
        </div>
        <div className={styles.field}>
          <label htmlFor="f-cat">Category</label>
          <select id="f-cat" value={category} onChange={e => setCat(e.target.value)}>
            {filtered.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="f-note">Note (optional)</label>
          <input id="f-note" type="text" placeholder="e.g. Dinner with family"
            value={note} onChange={e => setNote(e.target.value)} />
        </div>
      </div>

      <button className={styles.addBtn} onClick={handleAdd}>
        <i className="ti ti-plus" aria-hidden="true" /> Add transaction
      </button>

      {msg && <div className={styles.msg} style={{ color: msg.ok ? 'var(--green)' : 'var(--red)' }}>{msg.text}</div>}
    </div>
  );
}
