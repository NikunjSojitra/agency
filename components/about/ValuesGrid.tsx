"use client";

import React from 'react';
import styles from './ValuesGrid.module.css';
import { SectionLabel } from '../ui/SectionLabel';
import { RevealText } from '../ui/RevealText';
import { RevealBlock } from '../ui/RevealBlock';

const values = [
  {
    id: "01",
    name: "Restraint",
    desc: "We remove more than we add."
  },
  {
    id: "02",
    name: "Precision",
    desc: "Every detail is a decision."
  },
  {
    id: "03",
    name: "Longevity",
    desc: "We build for decades, not trends."
  },
  {
    id: "04",
    name: "Partnership",
    desc: "We are an extension of your team."
  }
];

export function ValuesGrid() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <SectionLabel>WHAT WE STAND FOR</SectionLabel>
          <RevealText text="Our values." tag="h2" className={styles.title} />
        </div>

        <div className={styles.grid}>
          {values.map((value, index) => (
            <RevealBlock key={value.id} delay={index * 0.1} className={styles.card}>
              <span className={styles.number}>{value.id}</span>
              <div className={styles.content}>
                <h3 className={styles.name}>{value.name}</h3>
                <p className={styles.desc}>{value.desc}</p>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
