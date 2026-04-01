"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp, VIEWPORT_DEFAULT } from '@/lib/motion';

interface RevealBlockProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function RevealBlock({ children, delay = 0, className }: RevealBlockProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_DEFAULT}
      variants={{
        hidden: { y: 30, opacity: 0 },
        visible: { 
          y: 0, 
          opacity: 1, 
          transition: { 
            duration: 1.2, 
            ease: [0.16, 1, 0.3, 1], 
            delay 
          } 
        }
      }}
    >
      {children}
    </motion.div>
  );
}
