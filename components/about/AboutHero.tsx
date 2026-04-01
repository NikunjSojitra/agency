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
      <div className={styles.bgImage}>
        <Image
          src="https://picsum.photos/seed/abouthero/1920/1080"
          alt="About Lumina Studio"
          fill
          priority
          className={styles.image}
        />
        <div className={styles.overlay} />
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <SectionLabel>ABOUT AGENCY</SectionLabel>
          <RevealText text="Obsessed with\nperfection." tag="h1" delay={0.3} className={styles.title} />
        </div>

        <motion.div 
          className={styles.scrollIndicator}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          <div className={styles.scrollLine} />
          <span className={styles.scrollText}>SCROLL</span>
        </motion.div>
      </div>
    </section>
  );
}
