"use client";

import React from 'react';
import Link from 'next/link';
import styles from './ServicesClosing.module.css';
import { MagneticArea } from '../ui/MagneticArea';
import { useCursor } from '../cursor/useCursor';
import { RevealBlock } from '../ui/RevealBlock';

export function ServicesClosing() {
  const { setCursorState } = useCursor();

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <RevealBlock className={styles.content}>
          <p className={styles.text}>Ready to elevate your digital presence?</p>
          <MagneticArea>
            <Link
              href="/contact"
              className={styles.cta}
              onMouseEnter={() => setCursorState('hover-link')}
              onMouseLeave={() => setCursorState('default')}
            >
              Start a Conversation
            </Link>
          </MagneticArea>
        </RevealBlock>
      </div>
    </section>
  );
}
