"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { SectionLabel } from '../ui/SectionLabel';
import { MaskedReveal } from '../ui/MaskedReveal';
import { services } from '@/data/services';
import { useCursor } from '../cursor/useCursor';
import { LUXURY } from '@/lib/motion';
import { ParallaxImage } from '../ui/ParallaxImage';
import { ArrowUpRight } from 'lucide-react';

export function ServicesSection() {
  const { setCursorState } = useCursor();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="bg-[var(--ink)] py-64 md:py-20">
      <div className="mx-auto max-w-[var(--container)] px-6 md:px-12">
        <div className="mb-20 lex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionLabel>OUR EXPERTISE</SectionLabel>
            <MaskedReveal 
              text="Elevating brands through" 
              tag="h2" 
              className="text-5xl font-normal leading-[1.1] tracking-tight md:text-7xl" 
            />
            <MaskedReveal 
              text="intentional design." 
              tag="h2" 
              delay={0.2}
              className="text-5xl font-normal leading-[1.1] tracking-tight md:text-7xl" 
              style={{ fontStyle: "italic", color: "var(--gold)" }}
            />
          </div>
          <p className="max-w-xs text-sm font-light leading-relaxed text-[var(--dust)]">
            We combine strategic thinking with creative excellence to deliver results that matter.
          </p>
        </div>

        <div className="border-t border-black/10">
          {services.map((service, index) => (
            <Link
              key={service.id}
              href={`/services/${service.slug}`}
              className="group relative block border-b border-black/10 py-20"
              onMouseEnter={() => {
                setHoveredIndex(index);
                setCursorState('hover-link');
              }}
              onMouseLeave={() => {
                setHoveredIndex(null);
                setCursorState('default');
              }}
            >
              <div className="relative z-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                <div className="flex items-center gap-8 md:gap-16">
                  <span className="text-sm font-light italic text-[var(--gold)]">
                    {service.number}
                  </span>
                  <h3 className="text-4xl font-normal tracking-tight text-[var(--parchment)] transition-colors group-hover:text-[var(--gold)] md:text-6xl lg:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
                    {service.name}
                  </h3>
                </div>

                <div className="flex max-w-sm flex-col gap-6">
                  <p className="text-base font-light leading-relaxed text-[var(--silver)]">
                    {service.headline}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {service.deliverables.slice(0, 3).map((tag) => (
                      <span key={tag} className="rounded-full border border-black/5 bg-black/[0.02] px-3 py-1 text-[10px] uppercase tracking-widest text-[var(--dust)]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="hidden md:block">
                  <motion.div
                    animate={{ 
                      rotate: hoveredIndex === index ? 45 : 0,
                      scale: hoveredIndex === index ? 1.2 : 1,
                      backgroundColor: hoveredIndex === index ? "var(--gold)" : "transparent",
                      color: hoveredIndex === index ? "white" : "var(--parchment)"
                    }}
                    transition={{ duration: 0.6, ease: LUXURY }}
                    className="flex h-16 w-16 items-center justify-center rounded-full border border-black/10"
                  >
                    <ArrowUpRight size={24} strokeWidth={1} />
                  </motion.div>
                </div>
              </div>

              {/* Hover Image Reveal */}
              <AnimatePresence>
                {hoveredIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, x: '20%', y: '-50%' }}
                    animate={{ opacity: 1, scale: 1, x: '0%', y: '-50%' }}
                    exit={{ opacity: 0, scale: 0.8, x: '20%', y: '-50%' }}
                    transition={{ duration: 0.8, ease: LUXURY }}
                    className="pointer-events-none absolute right-[10%] top-1/2 z-0 hidden h-[400px] w-[300px] overflow-hidden rounded-2xl lg:block"
                  >
                    <ParallaxImage 
                      src={service.image} 
                      alt={service.name}
                      className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
                      imageClassName="opacity-100"
                      parallaxOffset={20}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
