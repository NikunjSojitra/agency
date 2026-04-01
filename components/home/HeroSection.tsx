"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import styles from './Hero.module.css';
import { RevealText } from '../ui/RevealText';
import { RevealBlock } from '../ui/RevealBlock';
import { site } from '@/data/site';

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.2]);

  return (
    <section ref={ref} className={styles.hero}>
      <motion.div className={styles.bgImage} style={{ opacity }}>
        <Image
          src="https://picsum.photos/seed/luminahero/1920/1080"
          alt="Hero background"
          fill
          priority
          className={styles.image}
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className={styles.container}>
        <div className={styles.content}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className={styles.label}
          >
            — Creative Studio · Est. 2015
          </motion.div>

          <motion.div style={{ y }} className={styles.titleWrapper}>
            <RevealText text="We shape" tag="h1" splitBy="char" delay={0.6} className={styles.titleLine1} />
            <RevealText text="the digital" tag="h1" splitBy="char" delay={0.7} className={styles.titleLine2} />
            <RevealText text="future." tag="h1" splitBy="char" delay={1.0} className={styles.titleLine3} />
          </motion.div>

          <RevealBlock delay={1.4} className={styles.description}>
            <p>{site.description}</p>
          </RevealBlock>

          <div className={styles.bottomRow}>
            <RevealBlock delay={1.6} className={styles.trust}>
              <div className={styles.avatars}>
                <div className={styles.avatar} style={{ backgroundImage: 'url(https://picsum.photos/seed/a1/100/100)' }} />
                <div className={styles.avatar} style={{ backgroundImage: 'url(https://picsum.photos/seed/a2/100/100)' }} />
                <div className={styles.avatar} style={{ backgroundImage: 'url(https://picsum.photos/seed/a3/100/100)' }} />
              </div>
              <span className={styles.trustText}>80+ brands trust us</span>
            </RevealBlock>

            <RevealBlock delay={1.7} className={styles.scrollPrompt}>
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className={styles.scrollLine}
              />
              <span className={styles.scrollText}>SCROLL</span>
            </RevealBlock>
          </div>
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          className={styles.badge}
        >
          Since {site.founded}
        </motion.div>
      </div>
    </section>
  );
}
