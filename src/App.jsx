import React, { useState, useEffect } from 'react';
import MetricsBar from './components/MetricsBar';
import Insight from './components/Insight';
import Charts from './components/Charts';
import AddTransaction from './components/AddTransaction';
import TransactionList from './components/TransactionList';
import { loadTx, saveTx } from './utils';
import styles from './App.module.css';

const TABS = [
  { id: 'dashboard',    label: 'Dashboard',     icon: 'ti-layout-dashboard' },
  { id: 'add',         label: 'Add',            icon: 'ti-plus' },
  { id: 'transactions',label: 'Transactions',   icon: 'ti-list' },
];

export default function App() {
  const [tab, setTab]       = useState('dashboard');
  const [txData, setTxData] = useState([]);

  useEffect(() => { setTxData(loadTx()); }, []);

  function addTx(tx) {
    const updated = [tx, ...txData];
    setTxData(updated);
    saveTx(updated);
  }

  function deleteTx(id) {
    const updated = txData.filter(t => t.id !== id);
    setTxData(updated);
    saveTx(updated);
  }

  function clearAll() {
    if (window.confirm('Delete all transactions?')) {
      setTxData([]); saveTx([]);
    }
  }

  return (
    <div className={styles.app}>
      <header className={styles.topBar}>
        <div className={styles.logo}>
          <i className="ti ti-wallet" aria-hidden="true" style={{ fontSize: 20 }} />
          Fintrack
        </div>
        <nav className={styles.tabs} aria-label="Main navigation">
          {TABS.map(t => (
            <button
              key={t.id}
              className={`${styles.tab} ${tab === t.id ? styles.active : ''}`}
              onClick={() => setTab(t.id)}
              aria-current={tab === t.id ? 'page' : undefined}
            >
              <i className={`ti ${t.icon}`} aria-hidden="true" />
              <span>{t.label}</span>
            </button>
          ))}
        </nav>
      </header>

      <main className={styles.main}>
        {tab === 'dashboard' && (
          <>
            <MetricsBar txData={txData} />
            <Insight txData={txData} />
            <Charts txData={txData} />
          </>
        )}
        {tab === 'add' && (
          <AddTransaction onAdd={tx => { addTx(tx); setTab('dashboard'); }} />
        )}
        {tab === 'transactions' && (
          <TransactionList txData={txData} onDelete={deleteTx} onClearAll={clearAll} />
        )}
      </main>
    </div>
  );
}
