"use client";

import React from 'react';
import styles from './Manifesto.module.css';
import { SectionLabel } from '../ui/SectionLabel';
import { RevealBlock } from '../ui/RevealBlock';

export function Manifesto() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.leftCol}>
            <SectionLabel>OUR MANIFESTO</SectionLabel>
          </div>
          <div className={styles.rightCol}>
            <div className={styles.manifestoText}>
              <RevealBlock delay={0.1}>
                <p>We believe strategy is the foundation of every successful brand.</p>
              </RevealBlock>
              <RevealBlock delay={0.2}>
                <p>We believe in data-driven decisions, creative obsession, and the power of specialized expertise.</p>
              </RevealBlock>
              <RevealBlock delay={0.3}>
                <p>We are Agency. We build what lasts.</p>
              </RevealBlock>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
