import { motion, useReducedMotion } from "framer-motion";

export default function SectionTitle({ eyebrow, title, subtitle, number }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="section-heading"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.54, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="section-heading-top">
        {number && <span className="section-number">{number}</span>}
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </motion.div>
  );
}
