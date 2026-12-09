"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import CTA from "../CTA/cta";
import "../ChangeTrackPopup/changeTrackPopup.css";

export default function LoginSuccessPopup({ open }) {
  const router = useRouter();
  const popupRef = useRef(null);
  const [isOpen, setIsOpen] = useState(open);

  useEffect(() => {
    setIsOpen(open);
  }, [open]);

  useEffect(() => {
    if (!isOpen) return;

    const popup = popupRef.current;
    if (!popup) return;

    if (!popup.matches(":popover-open")) popup.showPopover();

    const handleToggle = (event) => {
      if (event.newState === "closed") {
        setIsOpen(false);
        router.replace("/mit-program", { scroll: false });
      }
    };

    popup.addEventListener("toggle", handleToggle);
    return () => popup.removeEventListener("toggle", handleToggle);
  }, [isOpen, router]);

  const closePopup = () => {
    const popup = popupRef.current;
    if (popup?.matches(":popover-open")) popup.hidePopover();

    setIsOpen(false);
    router.replace("/mit-program", { scroll: false });
  };

  if (!isOpen) return null;

  return (
    <div ref={popupRef} popover="auto" className="popup" aria-labelledby="login-success-title">
      <button type="button" className="popup-close" aria-label="Luk" onClick={closePopup}>
        ×
      </button>

      <h4>Velkommen</h4>
      <h2 id="login-success-title">Du er nu logget ind</h2>
      <p>Du kan nu tilmelde dig dine ønskede spor og samle dit personlige program.</p>

      <CTA text="Fortsæt" variant="secondary" onClick={closePopup} />
    </div>
  );
}
