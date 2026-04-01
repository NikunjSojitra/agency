"use client";

import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import Image from 'next/image';
import { SectionLabel } from '../ui/SectionLabel';
import { RevealText } from '../ui/RevealText';
import { testimonials } from '@/data/testimonials';
import { useCursor } from '../cursor/useCursor';
import { GsapScrollReveal } from '../ui/GsapScrollReveal';

export function TestimonialsSection() {
  const [width, setWidth] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const { setCursorState } = useCursor();

  useEffect(() => {
    if (carouselRef.current) {
      setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
    }
  }, []);

  return (
    <section className="bg-[var(--ink)] py-32 md:py-48">
      <div className="mx-auto max-w-[var(--container)] px-6 md:px-12">
        <div className="mb-16 flex flex-col items-center text-center md:mb-24">
          <SectionLabel>CLIENT WORDS</SectionLabel>
          <RevealText 
            text="What they say\nabout working with us." 
            tag="h2" 
            className="mt-8 text-4xl font-light leading-tight tracking-tight md:text-5xl lg:text-6xl" 
            style={{ fontFamily: "var(--font-display)", color: "var(--parchment)" }}
          />
        </div>

        <div className="relative w-full overflow-hidden">
          <motion.div
            ref={carouselRef}
            className="flex cursor-grab items-stretch gap-6 active:cursor-grabbing md:gap-8"
            drag="x"
            dragConstraints={{ right: 0, left: -width }}
            onMouseEnter={() => setCursorState('drag')}
            onMouseLeave={() => setCursorState('default')}
            style={{ x }}
          >
            {testimonials.map((testimonial, index) => (
              <GsapScrollReveal 
                key={testimonial.id} 
                delay={index * 0.1}
                className="flex w-[85vw] shrink-0 flex-col justify-between rounded-3xl bg-[var(--ink-2)] p-8 md:w-[600px] md:p-12"
              >
                <div>
                  <div className="mb-8 text-3xl text-[var(--gold)]">✦</div>
                  <p 
                    className="mb-12 text-2xl font-light leading-relaxed text-[var(--parchment)] md:text-3xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    &quot;{testimonial.quote}&quot;
                  </p>
                </div>
                
                <div className="flex items-center gap-4 border-t border-white/10 pt-8">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.author}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium tracking-wide text-[var(--parchment)]">
                      {testimonial.author}
                    </span>
                    <span className="text-xs uppercase tracking-widest text-[var(--dust)]">
                      {testimonial.role}, {testimonial.company}
                    </span>
                  </div>
                </div>
              </GsapScrollReveal>
            ))}
          </motion.div>
        </div>

        <div className="mt-16 flex justify-center gap-2">
          {testimonials.map((_, index) => (
            <div 
              key={index} 
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === 0 ? 'w-8 bg-[var(--gold)]' : 'w-1.5 bg-white/20'
              }`} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}
