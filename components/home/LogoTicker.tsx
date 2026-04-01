"use client";

import React from 'react';
import { MarqueeTrack } from '../ui/MarqueeTrack';

export function LogoTicker() {
  const phrases = [
    "Agency Excellence",
    "Social Media Marketing",
    "Digital Strategy",
    "Interior Design SEO",
    "Online Advertising",
    "Content Marketing",
    "Interior Design PR",
    "Website Design"
  ];

  return (
    <div className="w-full overflow-hidden border-y border-black/5 bg-[var(--ink)] py-20 md:py-20">
      <MarqueeTrack speed={40} direction="left">
        {phrases.map((phrase, i) => (
          <React.Fragment key={i}>
            <span 
              className="mx-8 text-2xl font-light uppercase tracking-[0.15em] md:text-3xl lg:text-4xl"
              style={{ fontFamily: "var(--font-display)", color: "var(--parchment)" }}
            >
              {phrase}
            </span>
            <span className="text-2xl text-[var(--gold)] md:text-3xl lg:text-4xl">✦</span>
          </React.Fragment>
        ))}
      </MarqueeTrack>
    </div>
  );
}
