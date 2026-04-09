"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './AboutHero.module.css';
import { SectionLabel } from '../ui/SectionLabel';
import { RevealText } from '../ui/RevealText';

export function AboutHero() {
  return (
    <section className={styles.hero}>
      {/* <div className={styles.bgImage}>
        <Image
          src="https://picsum.photos/seed/abouthero/1920/1080"
          alt="About Lumina Studio"
          fill
          priority
          className={styles.image}
        />
        <div className={styles.overlay} />
      </div> */}

        <div className={styles.container}>
        <div className={styles.content}>
          <SectionLabel>ABOUT AGENCY</SectionLabel>
          <div className={styles.titleWrapper}>
            <RevealText text="Obsessed" tag="h1" className={styles.titleLine1} />
            <RevealText text="with" tag="h1" delay={0.1} className={styles.titleLine2} />
            <RevealText text="perfection." tag="h1" delay={0.2} className={styles.titleLine3} />
          </div>
        </div>
      </div>
    </section>
  );
}
