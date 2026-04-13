"use client";

import React from 'react';
import Link from 'next/link';
import { Instagram, Linkedin, Twitter, Dribbble } from 'lucide-react';
import styles from './Footer.module.css';
import { MaskedReveal } from '../ui/MaskedReveal';
import { SectionLabel } from '../ui/SectionLabel';
import { MagneticArea } from '../ui/MagneticArea';
import { site } from '@/data/site';
import { motion } from 'framer-motion';
import { LUXURY } from '@/lib/motion';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`styles.footer py-14`}>
      <div className={styles.container}>
        <div className={styles.ctaSection}>
          <MaskedReveal text="Start something remarkable." tag="h2" className={styles.ctaHeading} />
          <motion.div 
            className={styles.divider}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: LUXURY }}
          />
        </div>

        <div className={styles.grid}>
          <div className={styles.colWide}>
            <div className={styles.logo}>{site.name}</div>
            <p className={styles.tagline}>Excellence in every pixel.</p>
            <div className={styles.socials}>
              <MagneticArea><a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={18} /></a></MagneticArea>
              <MagneticArea><a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a></MagneticArea>
              <MagneticArea><a href={site.socials.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter"><Twitter size={18} /></a></MagneticArea>
              <MagneticArea><a href={site.socials.behance} target="_blank" rel="noopener noreferrer" aria-label="Behance"><Dribbble size={18} /></a></MagneticArea>
            </div>
          </div>

          <div className={styles.col}>
            <SectionLabel className='mb-5'>AGENCY</SectionLabel>
            <nav className={styles.nav}>
              <Link href="/">Home</Link>
              <Link href="/about-us">About Us</Link>
              <Link href="/services">Services</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </div>

          <div className={styles.col}>
            <SectionLabel className='mb-5'>SERVICES</SectionLabel>
            <nav className={styles.nav}>
              <Link href="/services/social-media-marketing">Social Media</Link>
              <Link href="/services/online-advertising">Advertising</Link>
              <Link href="/services/digital-strategy">Strategy</Link>
              <Link href="/services/interior-design-seo">SEO</Link>
            </nav>
          </div>

          <div className={styles.col}>
            <SectionLabel className='mb-5'>REACH US</SectionLabel>
            <div className={styles.contactInfo}>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <p>London, United Kingdom</p>
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <MagneticArea>
            <button onClick={scrollToTop} className={styles.backToTop}>
              Back to top ↑
            </button>
          </MagneticArea>
        </div>
      </div>
    </footer>
  );
}
