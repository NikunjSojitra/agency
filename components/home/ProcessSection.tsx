"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { SectionLabel } from '../ui/SectionLabel';
import { MaskedReveal } from '../ui/MaskedReveal';
import { GsapScrollReveal } from '../ui/GsapScrollReveal';
import { LUXURY } from '@/lib/motion';

const steps = [
  {
    id: "01",
    title: "Discovery",
    desc: "We ask the questions others skip. Understanding your brand's core essence is our first priority.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "02",
    title: "Strategy",
    desc: "We map the territory before we move. Every design decision is rooted in a solid strategic foundation.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "03",
    title: "Craft",
    desc: "We build with precision, not speed. Our execution phase is where luxury meets technology.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "04",
    title: "Launch & Beyond",
    desc: "We stay long after the site goes live. Ensuring your digital presence continues to perform flawlessly.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
  }
];

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      let currentStep = 0;
      stepRefs.current.forEach((ref, index) => {
        if (ref && ref.offsetTop <= scrollPosition) {
          currentStep = index;
        }
      });
      
      setActiveStep(currentStep);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="bg-[var(--ink)] py-20">
      <div className="mx-auto max-w-[var(--container)] px-6 md:px-12">
        <div className="mb-32 flex flex-col items-start justify-between gap-8 md:mb-48 md:flex-row">
          <SectionLabel>OUR PROCESS</SectionLabel>
          <MaskedReveal 
            text="How we\nwork." 
            tag="h2" 
            className="text-left text-4xl font-light leading-tight tracking-tight md:text-right md:text-5xl lg:text-6xl" 
            style={{ fontFamily: "var(--font-display)", color: "var(--parchment)" }}
          />
        </div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left Column - Sticky Image */}
          <div className="hidden lg:block">
            <div className="sticky top-32 h-[70vh] w-full overflow-hidden rounded-3xl bg-[var(--ink-2)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: LUXURY }}
                  className="absolute inset-0"
                >
                  <Image
                    src={steps[activeStep].image}
                    alt={steps[activeStep].title}
                    fill
                    className="object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/50 to-transparent" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column - Steps */}
          <div className="flex flex-col">
            {steps.map((step, index) => {
              const isActive = activeStep === index;
              return (
                <GsapScrollReveal key={step.id} delay={0.1}>
                  <div
                    ref={(el) => { stepRefs.current[index] = el; }}
                    className={`relative flex flex-col gap-6 border-l border-black/10 py-32 pl-8 transition-opacity duration-500 md:pl-12 ${
                      isActive ? 'opacity-100' : 'opacity-30'
                    }`}
                  >
                    {/* Active Indicator Line */}
                    {isActive && (
                      <motion.div
                        layoutId="activeProcessIndicator"
                        className="absolute bottom-0 left-[-1px] top-0 w-[2px] bg-[var(--gold)]"
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.5, ease: LUXURY }}
                        style={{ originY: 0 }}
                      />
                    )}

                    <div className="flex items-center gap-6">
                      <span 
                        className="text-5xl font-light text-[var(--gold)] md:text-6xl"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {step.id}
                      </span>
                      <h3 
                        className="text-3xl font-light text-[var(--parchment)] md:text-4xl"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {step.title}
                      </h3>
                    </div>
                    
                    <p className="max-w-md text-lg font-light leading-relaxed text-[var(--silver)]">
                      {step.desc}
                    </p>

                    {/* Mobile Image (visible only on small screens) */}
                    <div className="mt-6 h-[40vh] w-full overflow-hidden rounded-2xl bg-[var(--ink-2)] lg:hidden">
                      <Image
                        src={step.image}
                        alt={step.title}
                        fill
                        className="object-cover opacity-80"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                </GsapScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
