import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export default function PageLoader({ onComplete }) {
  const [visible, setVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false);
      return undefined;
    }

    const timer = window.setTimeout(() => setVisible(false), 2000);
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          className="page-loader"
          role="status"
          aria-label="Loading Muhammad Awais portfolio"
          initial={false}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: "easeOut" }}
        >
          <div className="page-loader-content">
            <span className="page-loader-bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
