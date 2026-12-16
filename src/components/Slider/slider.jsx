"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Card from "../Card/card";
import "./slider.css";

export default function Slider() {
  const trackRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    updateArrows();
  }, []);

  function updateArrows() {
    const track = trackRef.current;
    if (!track) return;

    setCanScrollLeft(track.scrollLeft > 0);
    setCanScrollRight(track.scrollLeft + track.clientWidth < track.scrollWidth - 2);
  }

  function scrollByCard(direction) {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.firstElementChild;
    if (!firstCard) return;

    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;

    track.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  return (
    <section className="slide">
      <div className="container">
        <div className="heading">
          <h2>Faglige spor på ERGO27:</h2>
          <div className="arrow">
            <button type="button" aria-label="Forrige" className="arrow-left" disabled={!canScrollLeft} onClick={() => scrollByCard(-1)}>
              <Image src={canScrollLeft ? "/icons/ArrowLeft.svg" : "/icons/ArrowLeftDisabled.svg"} alt="" width={15} height={15} />
            </button>
            <button type="button" aria-label="Næste" className="arrow-right" disabled={!canScrollRight} onClick={() => scrollByCard(1)}>
              <Image src={canScrollRight ? "/icons/ArrowRight.svg" : "/icons/ArrowRightDisabled.svg"} alt="" width={15} height={15} />
            </button>
          </div>
        </div>

        <div className="content" ref={trackRef} onScroll={updateArrows}>
          <Card imgSrc="/IMG/7-dysfagi.png" imgAlt="Ældre kvinde drikker væske gennem en sugerør" eyebrow="Dysfagi & dysfagiscreening" text="Ny viden om screening, behandling og den ergoterapeutiske indsats ved dysfagi" />
          <Card imgSrc="/IMG/9-neuro.png" imgAlt="To personer laver kaffe sammen" eyebrow="Neurorehabilitering & dekanylering" text="Ny viden om rehabilitering efter hjerneskade med fokus på dysfagi, motorisk læring og dekanylering." />
          <Card imgSrc="/IMG/18-arbejdstilsynet.png" imgAlt="Hænder tager handsker på over en åben kasse" eyebrow="Organisation & ledelse" text="Ny viden om udvikling af ergoterapi på akuthospitaler med fokus på arbejdsprocesser, strategisk ledelse og onboarding." />
          <Card imgSrc="/IMG/15-sundhedfremme-og-forebyggelse.png" imgAlt="Person går op ad en trappe ved en elevator" eyebrow="Aktivitet, teori & assessment" text="Ny viden om aktivitetscentreret ergoterapi med fokus på OTIPM, gruppeinterventioner og vurdering af ADL-evner." />
          <Card imgSrc="/IMG/13-hjaelpemidler.png" imgAlt="Person pakker tallerkener i en opvaskemaskine" eyebrow="Psykiatri, samfund & digital sundhed " text="Ny viden om psykiatri, digital sundhed og sociale interventioner med fokus på brugerinddragelse, vægttab og kroniske smerter." />
        </div>
      </div>
    </section>
  );
}
