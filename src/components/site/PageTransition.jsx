import { motion } from "framer-motion";
import { useLocation } from "@tanstack/react-router";

const EASE = [0.22, 1, 0.36, 1];

export default function PageTransition({ children }) {
  const { pathname } = useLocation();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}