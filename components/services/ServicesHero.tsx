"use client";

import React from 'react';
import Image from 'next/image';
import styles from './ServicesHero.module.css';
import { SectionLabel } from '../ui/SectionLabel';
import { RevealText } from '../ui/RevealText';
import { RevealBlock } from '../ui/RevealBlock';

export function ServicesHero() {
  return (
    <section className={styles.hero}>
      {/* <div className={styles.bgImage}>
        <Image
          src="https://picsum.photos/seed/serviceshero/1920/1080"
          alt="Lumina Services"
          fill
          priority
          className={styles.image}
        />
        <div className={styles.overlay} />
      </div> */}

      <div className={styles.container}>
        <div className={styles.content}>
          <SectionLabel>OUR SERVICES</SectionLabel>
          <div className={styles.titleWrapper}>
            <RevealText text="Elevating" tag="h1" className={styles.titleLine1} />
            <RevealText text="Your" tag="h1" delay={0.1} className={styles.titleLine2} />
            <RevealText text="brand" tag="h1" delay={0.2} className={styles.titleLine3} />
          </div>
          <RevealBlock delay={0.8} className={styles.intro}>
            <p>Strategic marketing, specialized SEO, and high-end digital experiences for the design industry.</p>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
