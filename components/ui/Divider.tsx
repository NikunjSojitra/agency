"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { drawLine, VIEWPORT_DEFAULT } from '@/lib/motion';

interface DividerProps {
  className?: string;
}

export function Divider({ className }: DividerProps) {
  return (
    <motion.div
      variants={drawLine}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_DEFAULT}
      style={{
        height: '1px',
        width: '60px',
        backgroundColor: 'var(--gold)',
        margin: '2rem 0',
      }}
      className={className}
    />
  );
}
