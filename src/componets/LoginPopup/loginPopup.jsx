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
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  //   useLayoutEffect(() => {
  //     return () => {
  //       setEmail("");
  //       setError("");
  //       setStatus("idle");
  //     };
  //   }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = schema.safeParse({ email });

    if (!result.success) {
      setError("Skriv en gyldig e-mailadresse");
      return;
    }

    // Her skal jeg senere tjekke, om email findes i tilmeldingerne
    // const isRegistered = ...
    // if (!isRegistered) { setError("Vi kan ikke finde nogen tilmelding med denne mail"); return; }

    setError("");
    setStatus("sending");

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/confirm` },
    });

    if (signInError) {
      setError("Noget gik galt. Prøv igen.");
      setStatus("idle");
      return;
    }

    setStatus("sent");
  };

  return (
    <div className="container">
      <div className="grid-1-1-1-1">
        <div className="login-popup">
          {status === "sent" ? (
            <>
              <h2>Tjek din mail</h2>
              <p>Vi har sendt et login-link til {email}. Åbn linket i denne browser for at logge ind.</p>
              <p>Kommer mailen ikke? Tjek din spam, eller prøv igen med en anden mailadresse.</p>
              <CTA text="Prøv igen" variant="secondary" onClick={() => setStatus("idle")} />
            </>
          ) : (
            <form onSubmit={handleSubmit}>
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

              <CTA text={status === "sending" ? "Sender..." : "Log ind"} variant="secondary" type="submit" disabled={status === "sending"} />
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPopup;
