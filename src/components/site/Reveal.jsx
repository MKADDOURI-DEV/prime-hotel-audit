import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

const presets = {
  up: (y) => ({ hidden: { opacity: 0, y }, show: { opacity: 1, y: 0 } }),
  down: (y) => ({ hidden: { opacity: 0, y: -Math.abs(y) }, show: { opacity: 1, y: 0 } }),
  left: () => ({ hidden: { opacity: 0, x: -48 }, show: { opacity: 1, x: 0 } }),
  right: () => ({ hidden: { opacity: 0, x: 48 }, show: { opacity: 1, x: 0 } }),
  fade: () => ({ hidden: { opacity: 0 }, show: { opacity: 1 } }),
  zoom: () => ({ hidden: { opacity: 0, scale: 0.95 }, show: { opacity: 1, scale: 1 } }),
  blur: (y) => ({
    hidden: { opacity: 0, y, filter: "blur(10px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)" },
  }),
  // Headline reveal: the line rises out of its own mask.
  mask: (y) => ({
    hidden: { y: y + 26, opacity: 0 },
    show: { y: 0, opacity: 1 },
  }),
};

export default function Reveal({
  children,
  delay = 0,
  y = 24,
  variant = "up",
  duration = 0.9,
  className,
  amount = 0.2,
  once = true,
}) {
  const variants = (presets[variant] || presets.up)(y);

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount, margin: "-60px" }}
      variants={variants}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Staggered parent: children rendered as <RevealItem> appear one after another. */
export const staggerParent = (stagger = 0.09, delayChildren = 0.05) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});

export const staggerItem = (y = 24) => ({
  hidden: { opacity: 0, y },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
});

export function RevealGroup({ children, className, stagger = 0.09, amount = 0.15 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount, margin: "-60px" }}
      variants={staggerParent(stagger)}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, className, y = 24 }) {
  return (
    <motion.div className={className} variants={staggerItem(y)}>
      {children}
    </motion.div>
  );
}