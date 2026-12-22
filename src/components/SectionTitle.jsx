import useGsapReveal from "../hooks/useGsapReveal.js";

export default function SectionTitle({ eyebrow, title, subtitle, number }) {
  const elementRef = useGsapReveal({ distance: 24, start: "top 92%" });

  return (
    <div ref={elementRef} className="section-heading">
      <div className="section-heading-top">
        {number && <span className="section-number">{number}</span>}
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
