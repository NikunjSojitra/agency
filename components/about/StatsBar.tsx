"use client";

import React from 'react';
import styles from './StatsBar.module.css';
import { CountUp } from '../ui/CountUp';
import { RevealBlock } from '../ui/RevealBlock';

export function StatsBar() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <RevealBlock delay={0.1} className={styles.stat}>
            <CountUp end={12} className={styles.number} />
            <span className={styles.label}>Team</span>
          </RevealBlock>
          <div className={styles.divider} />
          
          <RevealBlock delay={0.2} className={styles.stat}>
            <CountUp end={80} suffix="+" className={styles.number} />
            <span className={styles.label}>Projects</span>
          </RevealBlock>
          <div className={styles.divider} />
          
          <RevealBlock delay={0.3} className={styles.stat}>
            <CountUp end={14} className={styles.number} />
            <span className={styles.label}>Awards</span>
          </RevealBlock>
          <div className={styles.divider} />
          
          <RevealBlock delay={0.4} className={styles.stat}>
            <CountUp end={9} suffix="yr" className={styles.number} />
            <span className={styles.label}>Experience</span>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
