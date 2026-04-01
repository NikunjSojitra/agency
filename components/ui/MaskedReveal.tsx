"use client";

import React from "react";
import { motion } from "framer-motion";
import { LUXURY } from "@/lib/motion";

interface MaskedRevealProps {
  text: string;
  tag?: React.ElementType;
  className?: string;
  delay?: number;
  style?: React.CSSProperties;
}

export function MaskedReveal({
  text,
  tag: Tag = "div",
  className = "",
  delay = 0,
  style = {},
}: MaskedRevealProps) {
  // Split text into lines first, then words, to preserve line breaks
  const lines = text.split("\n");

  return (
    <Tag className={`${className} flex flex-col`} style={style}>
      {lines.map((line, lineIndex) => (
        <span key={lineIndex} className="block overflow-hidden pb-2">
          {line.split(" ").map((word, wordIndex) => (
            <motion.span
              key={wordIndex}
              className="inline-block mr-[0.25em]"
              initial={{ y: "100%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{
                duration: 1.4,
                ease: LUXURY,
                delay: delay + lineIndex * 0.1 + wordIndex * 0.05,
              }}
            >
              {word}
            </motion.span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
