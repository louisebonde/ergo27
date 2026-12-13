import "./card.css";
import Image from "next/image";

function Card({ eyebrow, text, imgSrc, imgAlt }) {
  return (
    <section className="container">
      <div className="slider-card">
        {imgSrc && <Image src={imgSrc} alt={imgAlt} width={300} height={280} className="image" />}
        {eyebrow && <h4>{eyebrow}</h4>}
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}

export default Card;
