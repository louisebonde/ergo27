"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Card from "../Card/card";
import "./slider.css";
import Image from "next/image";

function Slider() {
  const trackRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    setCanScrollLeft(track.scrollLeft > 1);
    setCanScrollRight(track.scrollLeft < maxScroll - 1);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [updateArrows]);

  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.firstElementChild;
    if (!firstCard) return;

    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;

    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section className="slide">
      <div className="container">
        <div className="heading">
          <h2>Læs mere om de faglige spor:</h2>
          <div className="arrow">
            <button type="button" aria-label="Forrige" className="arrow-left" disabled={!canScrollLeft} onClick={() => scrollByCard(-1)}>
              <Image src={canScrollLeft ? "/icons/arrowLeft.svg" : "/icons/arrowLeftDisabled.svg"} alt="" width={15} height={15} />
            </button>
            <button type="button" aria-label="Næste" className="arrow-right" disabled={!canScrollRight} onClick={() => scrollByCard(1)}>
              <Image src={canScrollRight ? "/icons/arrowRight.svg" : "/icons/arrowRightDisabled.svg"} alt="" width={15} height={15} />
            </button>
          </div>
        </div>

        <div className="content" ref={trackRef} onScroll={updateArrows}>
          <Card imgSrc="/IMG/7-dysfagi.png" imageAlt="Person, der sidder på en stol" eyebrow="Dysfagi & dysfagiscreening" text="Ny viden om screening, behandling og den ergoterapeutiske indsats ved dysfagi" />
          <Card imgSrc="/IMG/9-neuro.png" imageAlt="Person, der sidder på en stol" eyebrow="Neurorehabilitering & dekanylering" text="Ny viden om rehabilitering efter hjerneskade med fokus på dysfagi, motorisk læring og dekanylering." />
          <Card imgSrc="/IMG/18-arbejdstilsynet.png" imageAlt="Person, der sidder på en stol" eyebrow="Organisation & ledelse" text="Ny viden om udvikling af ergoterapi på akuthospitaler med fokus på arbejdsprocesser, strategisk ledelse og onboarding." />
          <Card imgSrc="/IMG/15-sundhedfremme-og-forebyggelse.png" imageAlt="Person, der sidder på en stol" eyebrow="Aktivitet, teori & assessment" text="Ny viden om aktivitetscentreret ergoterapi med fokus på OTIPM, gruppeinterventioner og vurdering af ADL-evner." />
          <Card imgSrc="/IMG/13-hjaelpemidler.png" imageAlt="Person, der sidder på en stol" eyebrow="Dysfagi & dysfagiscreening" text="Ny viden om psykiatri, digital sundhed og sociale interventioner med fokus på brugerinddragelse, vægttab og kroniske smerter." />
        </div>
      </div>
    </section>
  );
}

export default Slider;
