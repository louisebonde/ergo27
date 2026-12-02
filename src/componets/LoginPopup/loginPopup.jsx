"use client";
import { useState } from "react";
import "./loginPopup.css";
import CTA from "../CTA/cta";
import * as z from "zod";

const schema = z.object({
  email: z.email({
    message: "Skriv en gyldig e-mailadresse",
  }),
});

const LoginPopup = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = schema.safeParse({ email });

    if (!result.success) {
      setError("Skriv en gyldig e-mailadresse");
      return;
    }

    // Her skal jeg senere tjekke, om email findes i tilmeldingerne
    const isRegistered = false;

    if (!isRegistered) {
      setError("Vi kan ikke finde nogen tilmelding med denne mail");
      return;
    }

    setError("");
  };

  return (
    <div className="container">
      <div className="grid-1-1-1-1">
        <div className="login-popup">
          <h4>Dit personlige program</h4>
          <h2>Sammensæt dit eget program</h2>

          <p>Log ind for at tilmelde dig de spor, du ønsker at deltage i, og saml dem i dit personlige program.</p>

          <form onSubmit={handleSubmit}>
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

            <CTA text="Log ind" variant="secondary" type="submit" />
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPopup;
