"use client";

import { useEffect, useRef } from "react";
import CTA from "../CTA/cta";
import "./changeTrackPopup.css";

export default function ChangeTrackPopup({ onConfirm, onCancel, saving = false }) {
  const popupRef = useRef(null);

  useEffect(() => {
    const popup = popupRef.current;
    if (!popup) return;

    // Åbn popover'en, så snart komponenten er på siden
    if (!popup.matches(":popover-open")) popup.showPopover();

    // Lukkes den med Esc eller et klik udenfor, skal siden vide det
    const handleToggle = (e) => {
      if (e.newState === "closed") onCancel();
    };

    popup.addEventListener("toggle", handleToggle);
    return () => popup.removeEventListener("toggle", handleToggle);
  }, [onCancel]);

  return (
    <div ref={popupRef} popover="auto" className="popup" aria-labelledby="popup-title">
      <button type="button" className="popup-close" aria-label="Luk" onClick={onCancel}>
        ×
      </button>

      <h4>Du har allerede valgt et spor</h4>
      <h2 id="popup-title">Vil du skifte spor?</h2>
      <p>Du er allerede tilmeldt et andet spor. Hvis du vælger et nyt, erstatter det dit nuværende valg. Vil du fortsætte?</p>

      <CTA text={saving ? "Gemmer..." : "Ja, skift spor"} variant="secondary" onClick={onConfirm} disabled={saving} />
      <CTA text="Annuller" variant="primary" onClick={onCancel} />
    </div>
  );
}
