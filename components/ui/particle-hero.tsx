"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import { MaskedReveal } from "./MaskedReveal"
import { LUXURY } from "@/lib/motion"
import baner from "@/assets/b1.png"
export function ParticleHero() {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  // Framer-style effects
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <div ref={containerRef} className="relative h-screen w-full bg-[var(--ink)]">
      <motion.div
        className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden"
      >
        {/* Background Image Parallax Layer */}
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y, scale, opacity }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.5, ease: LUXURY }}
        >
          <Image
            src={baner}
            alt="Agency Office"
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
            priority
          />
          {/* <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)] via-transparent to-black/20" /> */}
        </motion.div>

        {/* Content */}
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: LUXURY, delay: 0.2 }}
          >
            <span className="mb-8 block text-xs font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">
              Digital Excellence · Strategy · Design
            </span>
          </motion.div>
          
          <div  className="mb-12 max-w-7xl text-7xl font-normal leading-[1.0] tracking-tighter text-[var(--parchment)] md:text-4xl lg:text-[6rem]" style={{ fontFamily: "var(--font-display)" }}>
            <MaskedReveal text="Crafting the digital future." delay={0.4} />
            {/* <MaskedReveal text="" delay={0.6} style={{ fontStyle: "italic", fontWeight: 300, color: "var(--gold)" }} /> */}
          </div>

          {/* <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: LUXURY, delay: 0.8 }}
            className="max-w-2xl text-lg font-light leading-relaxed text-[var(--silver)] md:text-xl"
          >
            We are a boutique agency specializing in high-end digital experiences, strategic marketing, and specialized SEO for the design industry.
          </motion.p> */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: LUXURY, delay: 1.0 }}
            className="mt-10"
          >
            <button 
              className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-black/10 transition-all duration-500 hover:h-20 hover:w-20 hover:bg-[var(--gold)] hover:text-white"
              onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            >
              <span className="text-xl transition-transform duration-500 group-hover:rotate-90">↓</span>
            </button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
