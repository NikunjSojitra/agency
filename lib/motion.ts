export const LUXURY = [0.16, 1, 0.3, 1] as const;
export const SMOOTH = [0.43, 0.13, 0.23, 0.96] as const;
export const SPRING = { type: "spring", stiffness: 60, damping: 20 };

export const fadeUp = {
  hidden: { y: 60, opacity: 0, filter: "blur(10px)" },
  visible: { y: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 1.2, ease: LUXURY } }
};

export const maskedReveal = {
  hidden: { y: "100%", opacity: 0 },
  visible: { y: "0%", opacity: 1, transition: { duration: 1.2, ease: LUXURY } }
};

export const fadeIn = {
  hidden: { opacity: 0, filter: "blur(10px)" },
  visible: { opacity: 1, filter: "blur(0px)", transition: { duration: 1.0, ease: LUXURY } }
};

export const fadeDown = {
  hidden: { y: -40, opacity: 0, filter: "blur(10px)" },
  visible: { y: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 1.0, ease: LUXURY } }
};

export const slideLeft = {
  hidden: { x: -60, opacity: 0, filter: "blur(10px)" },
  visible: { x: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 1.0, ease: LUXURY } }
};

export const slideRight = {
  hidden: { x: 60, opacity: 0, filter: "blur(10px)" },
  visible: { x: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 1.0, ease: LUXURY } }
};

export const scaleReveal = {
  hidden: { scale: 0.9, opacity: 0, filter: "blur(10px)" },
  visible: { scale: 1, opacity: 1, filter: "blur(0px)", transition: { duration: 1.2, ease: LUXURY } }
};

export const clipRevealUp = {
  hidden: { clipPath: "inset(100% 0 0 0)" },
  visible: { clipPath: "inset(0% 0 0 0)", transition: { duration: 1.2, ease: LUXURY } }
};

export const clipRevealLeft = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  visible: { clipPath: "inset(0 0% 0 0)", transition: { duration: 1.2, ease: LUXURY } }
};

export const liftChar = {
  hidden: { y: "100%", opacity: 0 },
  visible: { y: "0%", opacity: 1, transition: { duration: 1.4, ease: LUXURY } }
};

export const drawLine = {
  hidden: { scaleX: 0, transformOrigin: "left center" },
  visible: { scaleX: 1, transition: { duration: 1.2, ease: LUXURY } }
};

export const drawPath = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1, transition: { duration: 1.0, ease: "easeInOut" } }
};

export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } }
};

export const staggerFast = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.03, delayChildren: 0.05 } }
};

export const staggerSlow = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } }
};

export const VIEWPORT_DEFAULT = { once: true };
