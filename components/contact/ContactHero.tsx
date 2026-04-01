"use client";

import React from 'react';
import styles from './ContactHero.module.css';
import { SectionLabel } from '../ui/SectionLabel';
import { RevealText } from '../ui/RevealText';

export function ContactHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <SectionLabel>CONTACT</SectionLabel>
          <div className={styles.titleWrapper}>
            <RevealText text="Tell us" tag="h1" className={styles.titleLine1} />
            <RevealText text="about your" tag="h1" delay={0.1} className={styles.titleLine2} />
            <RevealText text="project." tag="h1" delay={0.2} className={styles.titleLine3} />
          </div>
        </div>
      </div>
    </section>
  );
}
