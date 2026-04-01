"use client";

import React from 'react';
import { motion } from 'framer-motion';
import styles from './MarqueeTrack.module.css';

interface MarqueeTrackProps {
  children: React.ReactNode;
  direction?: 'left' | 'right';
  speed?: number;
}

export function MarqueeTrack({ children, direction = 'left', speed = 25 }: MarqueeTrackProps) {
  return (
    <div className={styles.marqueeContainer}>
      <motion.div
        className={styles.marqueeTrack}
        animate={{ x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'] }}
        transition={{ repeat: Infinity, ease: 'linear', duration: speed }}
      >
        <div className={styles.marqueeContent}>{children}</div>
        <div className={styles.marqueeContent}>{children}</div>
      </motion.div>
    </div>
  );
}
