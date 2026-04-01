"use client";

import React from 'react';
import styles from './Button.module.css';
import { useCursor } from '../cursor/useCursor';
import { cn } from '@/lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onAnimationStart' | 'onDragStart' | 'onDragEnd' | 'onDrag'> {
  variant?: 'text' | 'ghost' | 'solid';
  withArrow?: boolean;
}

export function Button({ children, variant = 'text', withArrow = true, className, ...props }: ButtonProps) {
  const { setCursorState } = useCursor();

  return (
    <motion.button
      className={cn(
        styles.button,
        variant === 'ghost' && styles.ghost,
        variant === 'solid' && styles.solid,
        className
      )}
      onMouseEnter={() => setCursorState('hover-btn')}
      onMouseLeave={() => setCursorState('default')}
      whileHover={variant === 'solid' ? { scale: 1.01, filter: 'brightness(1.08)' } : {}}
      whileTap={variant === 'solid' ? { scale: 0.98 } : {}}
      {...props}
    >
      {children}
      {withArrow && <span className={styles.arrow}>→</span>}
    </motion.button>
  );
}
