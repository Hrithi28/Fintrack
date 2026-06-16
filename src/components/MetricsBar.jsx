import React from 'react';
import { fmt, computeMetrics } from '../utils';
import styles from './MetricsBar.module.css';

export default function MetricsBar({ txData }) {
  const { income, expense, net, topCat } = computeMetrics(txData);
  return (
    <div className={styles.grid}>
      <div className={styles.card}>
        <div className={styles.label}><i className="ti ti-arrow-down-left" aria-hidden="true" /> Total income</div>
        <div className={`${styles.value} ${styles.income}`}>{fmt(income)}</div>
      </div>
      <div className={styles.card}>
        <div className={styles.label}><i className="ti ti-arrow-up-right" aria-hidden="true" /> Total expenses</div>
        <div className={`${styles.value} ${styles.expense}`}>{fmt(expense)}</div>
      </div>
      <div className={styles.card}>
        <div className={styles.label}><i className="ti ti-scale" aria-hidden="true" /> Net balance</div>
        <div className={`${styles.value} ${net >= 0 ? styles.income : styles.expense}`}>
          {net < 0 ? '−' : ''}{fmt(Math.abs(net))}
        </div>
      </div>
      <div className={styles.card}>
        <div className={styles.label}><i className="ti ti-flame" aria-hidden="true" /> Top spending</div>
        <div className={styles.value} style={{ fontSize: 17 }}>{topCat ? topCat[0] : '—'}</div>
        {topCat && <div className={styles.sub}>{fmt(topCat[1])}</div>}
      </div>
    </div>
  );
}
