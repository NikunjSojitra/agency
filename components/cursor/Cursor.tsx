"use client";

import React, { useEffect, useRef } from 'react';
import { useCursor } from './useCursor';
import styles from './Cursor.module.css';

export function Cursor() {
  const { cursorState } = useCursor();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      if (dotRef.current) {
        dotRef.current.style.left = `${mouseX}px`;
        dotRef.current.style.top = `${mouseY}px`;
      }
    };

    let reqId: number;

    const render = () => {
      ringX += (mouseX - ringX) * 0.1;
      ringY += (mouseY - ringY) * 0.1;

      if (ringRef.current) {
        ringRef.current.style.left = `${ringX}px`;
        ringRef.current.style.top = `${ringY}px`;
      }

      reqId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', onMouseMove);
    reqId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(reqId);
    };
  }, []);

  const getCursorClass = () => {
    switch (cursorState) {
      case 'hover-link': return styles.hoverLink;
      case 'hover-img': return styles.hoverImg;
      case 'hover-btn': return styles.hoverBtn;
      case 'drag': return styles.drag;
      case 'hidden': return styles.hidden;
      default: return '';
    }
  };

  const getText = () => {
    if (cursorState === 'hover-img') return 'VIEW';
    if (cursorState === 'drag') return 'DRAG';
    return '';
  };

  return (
    <div className={getCursorClass()}>
      <div ref={dotRef} className={styles.cursorDot} />
      <div ref={ringRef} className={styles.cursorRing}>
        <span className={styles.cursorText}>{getText()}</span>
      </div>
    </div>
  );
}
