"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { SectionLabel } from '../ui/SectionLabel';
import { MaskedReveal } from '../ui/MaskedReveal';
import { useCursor } from '../cursor/useCursor';
import { GsapScrollReveal } from '../ui/GsapScrollReveal';
import { ParallaxImage } from '../ui/ParallaxImage';

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { setCursorState } = useCursor();

  return (
    <section ref={ref} className="bg-[var(--ink)] py-20">
      <div className="mx-auto max-w-[var(--container)] px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-32 lg:grid-cols-2 lg:gap-48">
          
          {/* Left Column - Image */}
          <div className="relative order-2 h-[60vh] w-full overflow-hidden rounded-3xl lg:order-1 lg:h-[80vh]">
            <ParallaxImage
              src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop"
              alt="About Agency"
              className="h-full w-full"
              parallaxOffset={60}
            />
            <div className="absolute inset-0 bg-black/5" />
            
            {/* Floating Badge */}
            <GsapScrollReveal delay={0.4} className="absolute -bottom-8 -right-8 hidden md:block">
              <div className="flex h-40 w-40 flex-col items-center justify-center rounded-full border border-black/10 bg-white/90 p-6 backdrop-blur-md">
                <span className="text-4xl font-normal text-[var(--gold)]" style={{ fontFamily: "var(--font-display)" }}>
                  10+
                </span>
                <span className="text-center text-[10px] uppercase tracking-[0.2em] text-[var(--dust)]">
                  Years of<br/>Excellence
                </span>
              </div>
            </GsapScrollReveal>
          </div>

          {/* Right Column - Content */}
          <div className="order-1 flex flex-col justify-center lg:order-2">
            <GsapScrollReveal>
              <SectionLabel>THE AGENCY</SectionLabel>
            </GsapScrollReveal>
            
            <div className="mb-12 mt-8">
              <MaskedReveal 
                text="An agency built" 
                tag="h2" 
                className="text-5xl font-normal leading-[1.1] tracking-tight md:text-7xl" 
              />
              <MaskedReveal 
                text="on obsession." 
                tag="h2" 
                delay={0.2}
                className="text-5xl font-normal leading-[1.1] tracking-tight md:text-7xl" 
                style={{ fontStyle: "italic", color: "var(--gold)" }}
              />
            </div>

            <div className="mb-12 h-px w-full bg-gradient-to-r from-black/10 to-transparent" />

            <div className="mb-16 flex flex-col gap-8 text-lg font-light leading-relaxed text-[var(--silver)] md:text-xl">
              <GsapScrollReveal delay={0.1}>
                <p>
                  We are a collective of designers, engineers, and thinkers who believe that extraordinary work requires an unreasonable standard of care.
                </p>
              </GsapScrollReveal>
              <GsapScrollReveal delay={0.2}>
                <p>
                  Since 2015, we&apos;ve built identities, platforms, and campaigns for brands that refuse to settle for the ordinary.
                </p>
              </GsapScrollReveal>
            </div>

            <div className="mb-16 grid grid-cols-3 gap-8 border-y border-black/10 py-12">
              {[
                { num: "12", label: "Experts" },
                { num: "80+", label: "Projects" },
                { num: "14", label: "Awards" }
              ].map((stat, i) => (
                <GsapScrollReveal key={i} delay={0.3 + (i * 0.1)} className="flex flex-col gap-2">
                  <span className="text-4xl font-normal text-[var(--parchment)] md:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
                    {stat.num}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-[var(--dust)]">
                    {stat.label}
                  </span>
                </GsapScrollReveal>
              ))}
            </div>

            <GsapScrollReveal delay={0.5}>
              <Link
                href="/about-us"
                className="group inline-flex items-center gap-6 text-xs uppercase tracking-[0.2em] text-[var(--parchment)] transition-colors hover:text-[var(--gold)]"
                onMouseEnter={() => setCursorState('hover-link')}
                onMouseLeave={() => setCursorState('default')}
              >
                Our full story 
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-black/10 transition-all duration-500 group-hover:border-[var(--gold)] group-hover:bg-[var(--gold)] group-hover:text-[var(--ink)]">
                  →
                </span>
              </Link>
            </GsapScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
