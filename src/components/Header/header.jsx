import React from "react";
import Image from "next/image";
import CTA from "@/components/CTA/cta";
import "./header.css";

function Header({
  eyebrow, // lille overskrift (h4)
  title, // hovedoverskrift (h1)
  text, // brødtekst
  imageSrc,
  imageAlt = "",
  ctaText, // valgfri
  ctaHref, // valgfri
  ctaVariant = "primary",
}) {
  return (
    <header className="container">
      <div className="grid_1-3">
        {imageSrc && <Image src={imageSrc} alt={imageAlt} width={1200} height={730} sizes="(min-width: 769px) 75vw, 100vw" className="image" />}
        <div className="tekst-container">
          {eyebrow && <h4>{eyebrow}</h4>}
          <h1>{title}</h1>
          {text && <p>{text}</p>}

          {ctaText && ctaHref && <CTA text={ctaText} variant={ctaVariant} href={ctaHref} />}
        </div>
      </div>
    </header>
  );
}

export default Header;
