"use client";

import React from 'react';
import Image from 'next/image';
import styles from './TeamGrid.module.css';
import { SectionLabel } from '../ui/SectionLabel';
import { RevealText } from '../ui/RevealText';
import { team } from '@/data/team';
import { RevealBlock } from '../ui/RevealBlock';

export function TeamGrid() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <SectionLabel>THE COLLECTIVE</SectionLabel>
          <RevealText text="Meet the team." tag="h2" className={styles.title} />
        </div>

        <div className={styles.grid}>
          {team.map((member, index) => (
            <RevealBlock key={member.id} delay={index * 0.1} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className={styles.image}
                />
                <div className={styles.overlay}>
                  <h3 className={styles.name}>{member.name}</h3>
                  <span className={styles.role}>{member.role}</span>
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
