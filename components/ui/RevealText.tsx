"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { liftChar, stagger, VIEWPORT_DEFAULT } from '@/lib/motion';

interface RevealTextProps {
  text: string;
  tag?: keyof React.JSX.IntrinsicElements;
  splitBy?: 'char' | 'word' | 'line';
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function RevealText({ text, tag: Tag = 'div', splitBy = 'word', delay = 0, className, style }: RevealTextProps) {
  const items = splitBy === 'char' ? text.split('') : text.split(' ');
  const MotionTag = motion[Tag as keyof typeof motion] as any;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_DEFAULT}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.06,
            delayChildren: delay || 0.1,
          }
        }
      }}
      style={{ display: 'inline-block', ...style }}
    >
      {items.map((item, index) => (
        <span key={index} style={{ overflow: 'hidden', display: 'inline-block', paddingRight: splitBy === 'word' ? '0.25em' : '0' }}>
          <motion.span
            variants={liftChar}
            style={{ display: 'inline-block' }}
            custom={delay}
          >
            {item === ' ' ? '\u00A0' : item}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
