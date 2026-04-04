"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';
import { useCursor } from '../cursor/useCursor';
import { MagneticArea } from '../ui/MagneticArea';
import { cn } from '@/lib/utils';
import { site } from '@/data/site';
import { LUXURY } from '@/lib/motion';
import logo from '@/assets/logo.jpeg';
import Image from 'next/image';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { setCursorState } = useCursor();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY >= 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
  }, [pathname]);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about-us' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header className={cn(styles.navbar, scrolled && styles.scrolled)}>
        <div className={`${styles.container} bg-[#fff0d1 ]`} >
          <Link href="/" className={styles.logo} onMouseEnter={() => setCursorState('hover-link')} onMouseLeave={() => setCursorState('default')}>
            <Image src={logo} alt="Logo" className={styles.logoImage} />
          </Link>

          <nav className={styles.desktopNav}>
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={cn(styles.navLink, pathname === link.path && styles.active)}
                onMouseEnter={() => setCursorState('hover-link')}
                onMouseLeave={() => setCursorState('default')}
              >
                <div className={styles.linkTextWrapper}>
                  <span className={styles.linkTextVisible}>{link.name}</span>
                  <span className={styles.linkTextHidden}>{link.name}</span>
                </div>
                {pathname === link.path && <div className={styles.activeDot} />}
              </Link>
            ))}
          </nav>

          <div className={styles.ctaWrapper}>
            <MagneticArea>
              <Link
                href="/contact"
                className={styles.cta}
                onMouseEnter={() => setCursorState('hover-link')}
                onMouseLeave={() => setCursorState('default')}
              >
                Start a project <span className={styles.arrow}>→</span>
              </Link>
            </MagneticArea>
          </div>

          <button
            className={styles.mobileMenuBtn}
            onClick={() => setMenuOpen(!menuOpen)}
            onMouseEnter={() => setCursorState('hover-link')}
            onMouseLeave={() => setCursorState('default')}
          >
            {menuOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ clipPath: 'circle(0% at 90% 40px)' }}
            animate={{ clipPath: 'circle(150% at 90% 40px)' }}
            exit={{ clipPath: 'circle(0% at 90% 40px)' }}
            transition={{ duration: 0.8, ease: LUXURY }}
          >
            <nav className={styles.mobileNavLinks}>
              {links.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.6, ease: LUXURY }}
                >
                  <Link href={link.path} className={styles.mobileNavLink}>
                    {link.name}
                    <motion.div
                      className={styles.mobileNavLine}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.4 + i * 0.1, duration: 0.8, ease: LUXURY }}
                    />
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              className={styles.mobileFooter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <div className={styles.mobileSocials}>
                {Object.keys(site.socials).map((key) => (
                  <a key={key} href={site.socials[key as keyof typeof site.socials]} target="_blank" rel="noopener noreferrer">
                    {key}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
