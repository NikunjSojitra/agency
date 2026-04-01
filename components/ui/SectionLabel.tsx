import React from 'react';
import styles from './SectionLabel.module.css';
import { cn } from '@/lib/utils';

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <span className={cn(styles.label, className)}>
      — {children}
    </span>
  );
}
