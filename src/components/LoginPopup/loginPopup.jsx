"use client";
import { useState, useLayoutEffect } from "react";
import "./loginPopup.css";
import CTA from "../CTA/cta";
import * as z from "zod";
import { createClient } from "@/lib/supabase/client";

const schema = z.object({
  email: z.email({
    message: "Skriv en gyldig e-mailadresse",
  }),
});

const LoginPopup = () => {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | verifying

  // Nulstil formularen, når siden skjules (Next.js husker ellers tilstanden)
  useLayoutEffect(() => {
    return () => {
      setEmail("");
      setCode("");
      setError("");
      setStatus("idle");
    };
  }, []);

  // Trin 1: send koden til mailadressen
  const handleSendCode = async (e) => {
    e.preventDefault();

    const result = schema.safeParse({ email });
    if (!result.success) {
      setError("Skriv en gyldig e-mailadresse");
      return;
    }

    setError("");
    setStatus("sending");

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithOtp({ email });

    if (signInError) {
      console.error(signInError);

      if (signInError.message?.includes("tilmelding")) {
        setError("Vi kan ikke finde nogen tilmelding med denne mail");
      } else if (signInError.status === 429) {
        setError("Du har bedt om en kode for nylig. Vent et minut, og prøv igen.");
      } else {
        setError("Noget gik galt. Prøv igen.");
      }

      setStatus("idle");
      return;
    }

    setStatus("sent");
  };

  // Trin 2: tjek koden, og log ind
  const handleVerify = async (e) => {
    e.preventDefault();

    if (!code.trim()) {
      setError("Skriv den kode, du har fået på mail");
      return;
    }

    setError("");
    setStatus("verifying");

    const supabase = createClient();
    const { error: verifyError } = await supabase.auth.verifyOtp({
      email,
      token: code.trim(),
      type: "email",
    });

    if (verifyError) {
      setError("Koden er forkert eller udløbet. Prøv igen, eller bed om en ny kode.");
      setStatus("sent");
      return;
    }

    // Logget ind: hent siden forfra, så serveren kan se loginet
    window.location.assign("/program");
  };

  const showCodeStep = status === "sent" || status === "verifying";

  return (
    <div className="container">
      <div className="grid-1-1-1-1">
        <div className="login-popup">
          {showCodeStep ? (
            <form onSubmit={handleVerify}>
              <h4>Tjek din mail</h4>
              <h2>Skriv din kode</h2>
              <p>Vi har sendt en kode til {email}. Kommer den ikke, så tjek din spam.</p>

              <div className="form-group">
                <label className="form-label" htmlFor="code">
                  *Kode
                </label>

                <input
                  id="code"
                  className="input-email"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  placeholder="Indtast koden fra mailen"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    setError("");
                  }}
                />

                {error && <p className="input-error">{error}</p>}
              </div>

              <CTA text={status === "verifying" ? "Tjekker..." : "Log ind"} variant="secondary" type="submit" disabled={status === "verifying"} />
              <CTA
                text="Brug en anden mailadresse"
                variant="primary"
                onClick={() => {
                  setCode("");
                  setError("");
                  setStatus("idle");
                }}
              />
            </form>
          ) : (
            <form onSubmit={handleSendCode}>
              <h4>Dit personlige program</h4>
              <h2>Sammensæt dit eget program</h2>

              <p>Log ind for at tilmelde dig de spor, du ønsker at deltage i, og saml dem i dit personlige program.</p>

              <div className="form-group">
                <label className="form-label" htmlFor="email">
                  *E-mailadresse
                </label>

                <input
                  id="email"
                  className="input-email"
                  type="email"
                  placeholder="Indtast din e-mailadresse"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                />

                {error && <p className="input-error">{error}</p>}
              </div>

              <CTA text={status === "sending" ? "Sender..." : "Send kode"} variant="secondary" type="submit" disabled={status === "sending"} />
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPopup;
