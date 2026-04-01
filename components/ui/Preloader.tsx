"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LUXURY } from '@/lib/motion';

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Wait for 2.5 seconds before hiding the preloader
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 1.2, ease: LUXURY }}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-[var(--ink)]"
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-4xl md:text-6xl uppercase font-light text-center px-4"
            style={{ 
              fontFamily: 'var(--font-display)',
              color: 'var(--parchment)',
              letterSpacing: '0.2em'
            }}
          >
            Lumina Studio
          </motion.h1>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
