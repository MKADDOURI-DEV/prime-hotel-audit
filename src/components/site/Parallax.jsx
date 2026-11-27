import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

/** Gentle vertical drift tied to scroll progress. */
export default function Parallax({ children, strength = 40, className }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 });
  const y = useTransform(smooth, [0, 1], [strength, -strength]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}