import useGsapReveal from "../hooks/useGsapReveal.js";

export default function SectionTitle({ title, subtitle }) {
  const elementRef = useGsapReveal({ distance: 24, start: "top 92%" });

  return (
    <div ref={elementRef} className="section-heading">
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
