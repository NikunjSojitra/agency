"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  parallaxOffset?: number;
}

export function ParallaxImage({
  src,
  alt,
  className = "",
  imageClassName = "",
  parallaxOffset = 50,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-parallaxOffset / 2, parallaxOffset / 2]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ y, height: `calc(100% + ${parallaxOffset * 2}px)`, top: -parallaxOffset }}
        className="absolute left-0 w-full"
      >
        <Image
          src={src}
          alt={alt}
          fill
          className={`object-cover ${imageClassName}`}
          referrerPolicy="no-referrer"
        />
      </motion.div>
    </div>
  );
}
