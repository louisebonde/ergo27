"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import "./trackSlider.css";

function TrackSlider({ heading, children }) {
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
    <div className="track-slider">
      <div className="track-slider_heading">
        <h3>{heading}</h3>
        <div className="track-slider_arrows">
          <button type="button" aria-label="Forrige" disabled={!canScrollLeft} onClick={() => scrollByCard(-1)}>
            <Image src={canScrollLeft ? "/icons/arrowLeft.svg" : "/icons/arrowLeftDisabled.svg"} alt="" width={15} height={15} />
          </button>
          <button type="button" aria-label="Næste" disabled={!canScrollRight} onClick={() => scrollByCard(1)}>
            <Image src={canScrollRight ? "/icons/arrowRight.svg" : "/icons/arrowRightDisabled.svg"} alt="" width={15} height={15} />
          </button>
        </div>
      </div>

      <div className="track-slider_content" ref={trackRef} onScroll={updateArrows}>
        {children}
      </div>
    </div>
  );
}

export default TrackSlider;
