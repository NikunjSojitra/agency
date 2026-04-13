"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { SectionLabel } from '../ui/SectionLabel';
import { MaskedReveal } from '../ui/MaskedReveal';
import { work } from '@/data/work';
import { useCursor } from '../cursor/useCursor';
import { GsapScrollReveal } from '../ui/GsapScrollReveal';
import { ParallaxImage } from '../ui/ParallaxImage';

export function WorkSection() {
  const { setCursorState } = useCursor();

  return (
    <section className="bg-[var(--ink)] py-20">
      <div className="mx-auto max-w-[var(--container)] px-6 md:px-12">
        <div className="mb-20 flex flex-col items-start justify-between gap-8 md:flex-row">
          <SectionLabel>SELECTED WORK</SectionLabel>
          <MaskedReveal 
            text="Projects that speak." 
            tag="h2" 
            className="text-left text-4xl font-light leading-tight tracking-tight md:text-right md:text-5xl lg:text-6xl" 
            style={{ fontFamily: "var(--font-display)", color: "var(--parchment)" }}
          />
        </div>

        <div className="grid grid-cols-1 gap-24 md:grid-cols-12 md:gap-y-64">
          {work.map((project, index) => {
            const isEven = index % 2 === 0;
            const colSpan = isEven ? "md:col-span-7" : "md:col-span-5";
            const offset = isEven ? "" : "md:mt-32";

            return (
              <GsapScrollReveal 
                key={project.id} 
                delay={index * 0.1}
                scale={0.98}
                blur={2}
                className={`${colSpan} ${offset}`}
              >
                <motion.div
                  className="group relative flex cursor-pointer flex-col gap-8"
                  onMouseEnter={() => setCursorState('hover-img')}
                  onMouseLeave={() => setCursorState('default')}
                >
                  <div 
                    className={`relative w-full overflow-hidden rounded-3xl bg-[var(--ink-2)] ${
                      isEven ? "aspect-[4/5]" : "aspect-[3/4]"
                    }`}
                  >
                    <ParallaxImage
                      src={project.thumbnail}
                      alt={project.title}
                      className="h-full w-full"
                      imageClassName="transition-all duration-[1.4s] ease-[var(--ease-luxury)] group-hover:scale-105"
                      parallaxOffset={40}
                    />
                    <div className="absolute inset-0 bg-black/5 transition-opacity duration-500 group-hover:opacity-0" />
                  </div>
                  
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <h3 
                        className="text-3xl font-normal tracking-tight text-[var(--parchment)] md:text-4xl"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {project.title}
                      </h3>
                      <span className="text-sm font-light italic text-[var(--gold)]">
                        {project.year}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs uppercase tracking-widest text-[var(--dust)]">
                        {project.client}
                      </span>
                      <div className="h-px w-8 bg-black/10" />
                      <span className="text-xs uppercase tracking-widest text-[var(--dust)]">
                        {project.category}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </GsapScrollReveal>
            );
          })}
        </div>

        <div className="mt-24 flex justify-center">
          <GsapScrollReveal delay={0.2}>
            <Link
              href="/work"
              className="group inline-flex items-center gap-4 text-sm uppercase tracking-widest text-[var(--parchment)] transition-colors hover:text-[var(--gold)]"
              onMouseEnter={() => setCursorState('hover-link')}
              onMouseLeave={() => setCursorState('default')}
            >
              All projects 
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-black/20 transition-all duration-300 group-hover:border-[var(--gold)] group-hover:bg-[var(--gold)] group-hover:text-[var(--white)]">
                →
              </span>
            </Link>
          </GsapScrollReveal>
        </div>
      </div>
    </section>
  );
}
