import useGsapReveal from "../hooks/useGsapReveal.js";

export default function Reveal({ children, className = "", delay = 0 }) {
  const elementRef = useGsapReveal({ delay });

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  );
}
