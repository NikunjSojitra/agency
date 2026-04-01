"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { LUXURY } from '@/lib/motion';

interface GsapScrollRevealProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number;
  duration?: number;
  distance?: number;
  blur?: boolean | number;
  scale?: boolean | number;
  className?: string;
}

export function GsapScrollReveal({ 
  children, 
  direction = 'up', 
  delay = 0,
  duration = 1.2,
  distance = 40,
  blur = true,
  scale = true,
  className = ""
}: GsapScrollRevealProps) {
  let x = 0;
  let y = 0;

  switch (direction) {
    case 'up': y = distance; break;
    case 'down': y = -distance; break;
    case 'left': x = distance; break;
    case 'right': x = -distance; break;
  }

  const initialBlur = typeof blur === 'number' ? blur : blur ? 12 : 0;
  const initialScale = typeof scale === 'number' ? scale : scale ? 0.95 : 1;

  return (
    <motion.div
      className={className}
      initial={{ 
        opacity: 0, 
        y, 
        x, 
        filter: `blur(${initialBlur}px)`,
        scale: initialScale
      }}
      whileInView={{ 
        opacity: 1, 
        y: 0, 
        x: 0, 
        filter: "blur(0px)",
        scale: 1
      }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{
        duration: duration,
        delay: delay,
        ease: LUXURY,
      }}
    >
      {children}
    </motion.div>
  );
}
