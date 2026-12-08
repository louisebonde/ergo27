import "./spotcontainer.css";
import CTA from "../CTA/cta";
import Image from "next/image";

const CTA_BY_VARIANT = {
  blue: "primary",
  pink: "primary",
  green: "secondary",
};

function SpotContainer({
  imageSrc,
  imgageAlt,
  eyebrow,
  title,
  text,
  ctaText,
  ctaVariant,
  ctaHref,
  variant = "blue", // "blue" | "green" | "pink"
}) {
  return (
    <section className={`container spot spot--${variant}`}>
      <div className="spot__inner">
        {imageSrc && <Image src={imageSrc} alt={imgageAlt} width={1200} height={800} sizes="(min-width: 768px) 75vw, 100vw" className="spot__image" />}
        <div className="spot__box">
          {eyebrow && <h4 className="spot__eyebrow">{eyebrow}</h4>}
          <h2>{title}</h2>
          {text && <p className="spot__text">{text}</p>}
          {ctaText && ctaHref && <CTA text={ctaText} variant={ctaVariant ?? CTA_BY_VARIANT[variant]} href={ctaHref} />}{" "}
        </div>
      </div>
    </section>
  );
}

export default SpotContainer;
