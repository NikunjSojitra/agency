"use client";

import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import styles from './ContactSplit.module.css';
import { ContactForm } from './ContactForm';
import { site } from '@/data/site';
import { MagneticArea } from '../ui/MagneticArea';
import { motion } from 'framer-motion';

export function ContactSplit() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.leftCol}>
            <ContactForm />
          </div>
          
          <div className={styles.rightCol}>
            <div className={styles.infoBlocks}>
              <div className={styles.infoBlock}>
                <Mail size={18} className={styles.icon} />
                <div className={styles.infoContent}>
                  <span className={styles.label}>Email</span>
                  <a href={`mailto:${site.email}`} className={styles.value}>{site.email}</a>
                </div>
              </div>
              
              <div className={styles.infoBlock}>
                <Phone size={18} className={styles.icon} />
                <div className={styles.infoContent}>
                  <span className={styles.label}>Phone</span>
                  <a href={`tel:${site.phone}`} className={styles.value}>{site.phone}</a>
                </div>
              </div>
              
              <div className={styles.infoBlock}>
                <MapPin size={18} className={styles.icon} />
                <div className={styles.infoContent}>
                  <span className={styles.label}>Agency</span>
                  <span className={styles.value}>London, United Kingdom</span>
                </div>
              </div>
            </div>

            {/* <div className={styles.socials}>
              {Object.entries(site.socials).map(([key, url]) => (
                <MagneticArea key={key}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                    {key}
                  </a>
                </MagneticArea>
              ))}
            </div> */}

            <motion.div
              className={styles.decorativeStar}
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
            >
              ✦
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
