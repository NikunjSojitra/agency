"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { LUXURY } from '@/lib/motion';

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={pathname} style={{ position: 'relative' }}>
        <motion.div
          initial={{ clipPath: "inset(0 0 0 0)" }}
          animate={{ clipPath: "inset(100% 0 0 0)" }}
          exit={{ clipPath: "inset(0 0 0 0)" }}
          transition={{ duration: 0.8, ease: LUXURY }}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'var(--ink)',
            zIndex: 999,
            pointerEvents: 'none',
          }}
        />
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 0.8, ease: LUXURY }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '1px',
            backgroundColor: 'var(--gold)',
            zIndex: 1000,
            pointerEvents: 'none',
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.6, delay: 0.2, ease: LUXURY }}
        >
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
