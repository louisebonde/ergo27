import "./textblock.css";
import CTA from "../CTA/cta";

function TextBlock({
  eyebrow, // lille overskrift (h4)
  title, // hovedoverskrift (h1)
  text, // brødtekst
  ctaText, // valgfri
  ctaHref, // valgfri
  ctaVariant = "primary",
}) {
  return (
    <section className="container text-block-section">
      <div className="textboks">
        {eyebrow && <h4>{eyebrow}</h4>}
        <h2>{title}</h2>
        {text && <p>{text}</p>}

        {ctaText && ctaHref && <CTA text={ctaText} variant={ctaVariant} href={ctaHref} />}
      </div>
    </section>
  );
}

export default TextBlock;
