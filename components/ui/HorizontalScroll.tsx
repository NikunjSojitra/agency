"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './HorizontalScroll.module.css';

interface HorizontalScrollProps {
  children: React.ReactNode;
}

export function HorizontalScroll({ children }: HorizontalScrollProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <section ref={targetRef} className={styles.carouselContainer}>
      <div className={styles.stickyContainer}>
        <motion.div style={{ x }} className={styles.carouselTrack}>
          {children}
        </motion.div>
      </div>
    </section>
  );
}
