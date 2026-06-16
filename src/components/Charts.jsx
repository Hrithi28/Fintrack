import React, { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import { computeMetrics, fmt, CAT_MAP } from '../utils';
import styles from './Charts.module.css';

export default function Charts({ txData }) {
  const catRef = useRef(null);
  const ieRef  = useRef(null);
  const catInst = useRef(null);
  const ieInst  = useRef(null);

  useEffect(() => {
    const { catTotals, income, expense } = computeMetrics(txData);
    const expCats = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);

    if (catInst.current) catInst.current.destroy();
    if (catRef.current) {
      catInst.current = new Chart(catRef.current, {
        type: 'bar',
        data: {
          labels: expCats.map(c => c[0]),
          datasets: [{
            data: expCats.map(c => c[1]),
            backgroundColor: expCats.map(c => CAT_MAP[c[0]]?.color || '#888'),
            borderRadius: 4,
            borderSkipped: false,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: ctx => ' ' + fmt(ctx.raw) } },
          },
          scales: {
            x: { ticks: { font: { size: 11 } }, grid: { display: false } },
            y: { ticks: { callback: v => fmt(v), font: { size: 11 } }, grid: { color: 'rgba(128,128,128,0.1)' } },
          },
        },
      });
    }

    if (ieInst.current) ieInst.current.destroy();
    if (ieRef.current && (income > 0 || expense > 0)) {
      ieInst.current = new Chart(ieRef.current, {
        type: 'doughnut',
        data: {
          labels: ['Income', 'Expenses'],
          datasets: [{
            data: [income, expense],
            backgroundColor: ['#1D9E75', '#D85A30'],
            borderWidth: 0,
            hoverOffset: 4,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '65%',
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: ctx => ' ' + fmt(ctx.raw) } },
          },
        },
      });
    }

    return () => {
      catInst.current?.destroy();
      ieInst.current?.destroy();
    };
  }, [txData]);

  const { income, expense, catTotals } = computeMetrics(txData);
  const expCats = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);

  return (
    <div className={styles.row}>
      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <span className={styles.panelTitle}>Spending by category</span>
        </div>
        {expCats.length === 0
          ? <div className={styles.empty}><i className="ti ti-chart-bar" /> No expense data yet</div>
          : <div style={{ position: 'relative', height: 220 }}>
              <canvas ref={catRef} role="img" aria-label="Bar chart of spending by category" />
            </div>
        }
      </div>

      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <span className={styles.panelTitle}>Income vs expenses</span>
        </div>
        {income === 0 && expense === 0
          ? <div className={styles.empty}><i className="ti ti-chart-pie" /> No data yet</div>
          : <>
              <div style={{ position: 'relative', height: 180 }}>
                <canvas ref={ieRef} role="img" aria-label="Doughnut chart of income versus expenses" />
              </div>
              <div className={styles.legend}>
                <span className={styles.legendItem}><span className={styles.dot} style={{ background: '#1D9E75' }} />Income {fmt(income)}</span>
                <span className={styles.legendItem}><span className={styles.dot} style={{ background: '#D85A30' }} />Expenses {fmt(expense)}</span>
              </div>
            </>
        }
      </div>
    </div>
  );
}
