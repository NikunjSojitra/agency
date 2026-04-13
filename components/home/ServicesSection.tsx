"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { SectionLabel } from "../ui/SectionLabel";
import { MaskedReveal } from "../ui/MaskedReveal";
import { services } from "@/data/services";
import { useCursor } from "../cursor/useCursor";
import { LUXURY } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function ServicesSection() {
  const { setCursorState } = useCursor();
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const totalWidth = track.scrollWidth;
    const scrollDistance = totalWidth - window.innerWidth;

    gsap.to(track, {
      x: -scrollDistance,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    });
  }, []);

  return (
    <section ref={sectionRef} className="bg-[var(--ink)] py-8 ">
      {/* SCROLL SPACE */}
      <div className="h-[300vh] relative ">
        {/* STICKY CONTAINER */}
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
          {/* HEADER */}
          <div className=" max-w-[var(--container)] px-6 pb-10 md:px-12">
            <div className="max-w-2xl">
              <SectionLabel>OUR EXPERTISE</SectionLabel>
              {/* <MaskedReveal 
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
            /> */}
            </div>
          </div>

          {/* HORIZONTAL TRACK */}
          <div
            ref={trackRef}
            className="flex gap-8 px-12 will-change-transform"
            style={{ width: "max-content" }}
          >
            {services.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.id}`}
                aria-label={`View details for ${service.name}`}
              >
                <div className="w-[400px] h-[400px] bg-[var(--ink)] border border-white/100 rounded-2xl p-8 flex items-center justify-between flex-col">
                  <h1
                    className="text-3xl font-normal tracking-tight text-[var(--white)] transition-colors group-hover:text-[var(--gold)] md:text-3xl lg:text-5xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {service.name}
                  </h1>
                  <h3 className="text-lg font-bold text-[#a44a0a] mt-2">
                    {service.headline}
                  </h3>
                  {/* <p className="text-black/100 mt-4">{service.description}</p> */}
                  <ul className="list-none flex flex-wrap gap-2">
                    {service.deliverables.map((deliverable, index) => (
                      <li
                        key={index}
                        className="rounded-full border border-black/5 bg-black/[0.02] px-3 py-1 text-[10px] uppercase tracking-widest text-[var(--white)]"
                      >
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
