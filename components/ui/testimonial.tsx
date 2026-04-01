"use client"

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { LUXURY } from '@/lib/motion';

const testimonials = [
  {
    quote:
      "This platform revolutionized our data analysis process. The speed and accuracy are unparalleled. A must-have for any data-driven team.",
    name: "Priya Sharma",
    designation: "Data Scientist at QuantumLeap",
    src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop",
  },
  {
    quote:
      "The user interface is incredibly intuitive, which made the onboarding process for my team a breeze. We were up and running in hours, not days.",
    name: "Marcus Johnson",
    designation: "Head of Operations at Synergy Corp",
    src: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=2070&auto=format&fit=crop",
  },
  {
    quote:
      "Customer support is top-notch. They are responsive, knowledgeable, and genuinely invested in our success. It feels like a true partnership.",
    name: "Isabella Rossi",
    designation: "Client Success Manager at Horizon",
    src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop",
  },
];

type Testimonial = {
  quote: string;
  name: string;
  designation: string;
  src: string;
};

export const AnimatedTestimonials = ({
  testimonials,
  autoplay = true,
}: {
  testimonials: Testimonial[];
  autoplay?: boolean;
}) => {
  const [active, setActive] = useState(0);

  const handleNext = React.useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(handleNext, 5000);
    return () => clearInterval(interval);
  }, [autoplay, handleNext]);

  const isActive = (index: number) => index === active;

  const randomRotate = (index: number) => {
    const rotations = [-6, 4, -8, 5, -3, 7, -5, 2];
    return `${rotations[index % rotations.length]}deg`;
  };

  return (
    <div className="mx-auto max-w-[var(--container)] px-6 py-64 md:px-12 md:py-80">
      <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-24">
        {/* Image Section */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative h-[400px] w-full max-w-md md:h-[500px]">
            <AnimatePresence>
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.src}
                  initial={{ opacity: 0, scale: 0.9, y: 50, rotate: randomRotate(index) }}
                  animate={{
                    opacity: isActive(index) ? 1 : 0.5,
                    scale: isActive(index) ? 1 : 0.9,
                    y: isActive(index) ? 0 : 20,
                    zIndex: isActive(index) ? testimonials.length : testimonials.length - Math.abs(index - active),
                    rotate: isActive(index) ? '0deg' : randomRotate(index),
                  }}
                  exit={{ opacity: 0, scale: 0.9, y: -50 }}
                  transition={{ duration: 0.8, ease: LUXURY }}
                  className="absolute inset-0 origin-bottom"
                >
                  <Image
                    src={testimonial.src}
                    alt={testimonial.name}
                    fill
                    className="rounded-3xl object-cover shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Text and Controls Section */}
        <div className="flex flex-col justify-center">
          <div className="mb-12 text-4xl text-[var(--gold)]">✦</div>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: LUXURY }}
              className="flex flex-col gap-8"
            >
              <p 
                className="text-3xl font-light leading-relaxed text-[var(--parchment)] md:text-4xl lg:text-5xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                &quot;{testimonials[active].quote}&quot;
              </p>
              
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-medium tracking-wide text-[var(--parchment)]">
                  {testimonials[active].name}
                </h3>
                <p className="text-sm uppercase tracking-widest text-[var(--dust)]">
                  {testimonials[active].designation}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
          
          <div className="mt-12 flex gap-4">
            <button
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="group flex h-14 w-14 items-center justify-center rounded-full border border-black/10 bg-[var(--ink-2)] text-[var(--parchment)] transition-colors hover:border-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--ink)]"
            >
              <ArrowLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next testimonial"
              className="group flex h-14 w-14 items-center justify-center rounded-full border border-black/10 bg-[var(--ink-2)] text-[var(--parchment)] transition-colors hover:border-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--ink)]"
            >
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export function TestimonialComponent() {
  return (
    <div className="relative w-full overflow-hidden bg-[var(--ink)]">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--ink-2)]/30 to-transparent" />
      
      {/* Content */}
      <div className="relative z-10 w-full">
        <AnimatedTestimonials testimonials={testimonials} />
      </div>
    </div>
  );
}
