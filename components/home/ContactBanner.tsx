"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MaskedReveal } from '../ui/MaskedReveal';
import { MagneticArea } from '../ui/MagneticArea';
import { site } from '@/data/site';
import { useCursor } from '../cursor/useCursor';
import { GsapScrollReveal } from '../ui/GsapScrollReveal';
import { ParallaxImage } from '../ui/ParallaxImage';

export function ContactBanner() {
  const { setCursorState } = useCursor();

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[var(--ink)] py-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ParallaxImage
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop"
          alt="Contact background"
          className="h-full w-full"
          imageClassName="opacity-20"
          parallaxOffset={80}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)] via-[var(--ink)]/90 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[var(--container)] flex-col items-center justify-center px-6 text-center md:px-12">
        <GsapScrollReveal scale={0.95} blur={10} className="flex flex-col items-center">
          <div className="mb-8 flex flex-col items-center gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">
              Ready to start?
            </span>
            <div className="h-12 w-[1px] bg-gradient-to-b from-[var(--gold)] to-transparent" />
          </div>

          <div className="mb-16 flex flex-col items-center">
            <MaskedReveal 
              text="Let's make" 
              tag="h2" 
              className="text-6xl font-light leading-[1.1] tracking-tight md:text-8xl lg:text-9xl" 
              style={{ fontFamily: "var(--font-display)", color: "var(--parchment)" }}
            />
            <MaskedReveal 
              text="something" 
              tag="h2" 
              delay={0.1} 
              className="text-6xl font-light italic leading-[1.1] tracking-tight text-[var(--gold)] md:text-8xl lg:text-9xl" 
              style={{ fontFamily: "var(--font-display)" }}
            />
            <MaskedReveal 
              text="remarkable." 
              tag="h2" 
              delay={0.2} 
              className="text-6xl font-light leading-[1.1] tracking-tight md:text-8xl lg:text-9xl" 
              style={{ fontFamily: "var(--font-display)", color: "var(--parchment)" }}
            />
          </div>

          <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
            <MagneticArea>
              <Link
                href="/contact"
                className="group relative flex h-16 items-center justify-center overflow-hidden rounded-full bg-[var(--parchment)] px-10 text-sm uppercase tracking-widest text-[var(--ink)] transition-transform hover:scale-105"
                onMouseEnter={() => setCursorState('hover-link')}
                onMouseLeave={() => setCursorState('default')}
              >
                <span className="relative z-10 flex items-center gap-4">
                  Begin a Project 
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
                <div className="absolute inset-0 z-0 bg-[var(--gold)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </Link>
            </MagneticArea>
            
            <MagneticArea>
              <a
                href={`mailto:${site.email}`}
                className="group relative flex h-16 items-center justify-center rounded-full border border-black/20 px-10 text-sm uppercase tracking-widest text-[var(--parchment)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
                onMouseEnter={() => setCursorState('hover-link')}
                onMouseLeave={() => setCursorState('default')}
              >
                {site.email}
              </a>
            </MagneticArea>
          </div>
        </GsapScrollReveal>
      </div>
    </section>
  );
}
