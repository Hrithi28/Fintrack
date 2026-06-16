import React from 'react';
import { generateInsight } from '../utils';
import styles from './Insight.module.css';

export default function Insight({ txData }) {
  const insight = generateInsight(txData);
  if (!insight) return null;
  return (
    <div className={styles.box} role="note" aria-label="Spending insight">
      <i className="ti ti-bulb" aria-hidden="true" style={{ fontSize: 18, flexShrink: 0, marginTop: 2 }} />
      <div>
        <div className={styles.title}>{insight.title}</div>
        <div className={styles.text}>{insight.text}</div>
      </div>
    </div>
  );
}
