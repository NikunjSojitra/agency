"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import styles from './ServicesAccordion.module.css';
import { services } from '@/data/services';
import { useCursor } from '../cursor/useCursor';
import { cn } from '@/lib/utils';

export function ServicesAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { setCursorState } = useCursor();

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.accordion}>
          {services.map((service, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={service.id}
                className={cn(styles.item, isOpen && styles.itemOpen)}
              >
                <button
                  className={styles.header}
                  onClick={() => toggleAccordion(index)}
                  onMouseEnter={() => setCursorState('hover-link')}
                  onMouseLeave={() => setCursorState('default')}
                >
                  <div className={styles.headerLeft}>
                    <span className={styles.number}>{service.number}</span>
                    <h2 className={styles.title}>{service.name}</h2>
                  </div>
                  <motion.div
                    className={styles.arrow}
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
                  >
                    +
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className={styles.contentWrapper}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                    >
                      <div className={styles.content}>
                        <div className={styles.leftCol}>
                          <p className={styles.desc}>{service.description}</p>
                          
                          <div className={styles.deliverables}>
                            <h4 className={styles.deliverablesTitle}>Deliverables</h4>
                            <ul className={styles.list}>
                              {service.deliverables.map((item, i) => (
                                <li key={i}>{item}</li>
                              ))}
                            </ul>
                          </div>

                          <Link
                            href={`/services/${service.slug}`}
                            className={styles.cta}
                            onMouseEnter={() => setCursorState('hover-link')}
                            onMouseLeave={() => setCursorState('default')}
                          >
                            Learn more about this service <span className={styles.ctaArrow}>→</span>
                          </Link>
                        </div>

                        <div className={styles.rightCol}>
                          <motion.div
                            className={styles.imageWrapper}
                            initial={{ clipPath: "inset(0 100% 0 0)" }}
                            animate={{ clipPath: "inset(0 0% 0 0)" }}
                            transition={{ duration: 0.8, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
                          >
                            <Image
                              src={service.image}
                              alt={service.name}
                              width={460}
                              height={340}
                              className={styles.image}
                            />
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
