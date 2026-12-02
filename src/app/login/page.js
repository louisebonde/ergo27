"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import LoginPopup from "@/componets/LoginPopup/loginPopup";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/confirm` },
    });

    setStatus(error ? "error" : "sent");
  }

  if (status === "sent") {
    return <p>Tjek din mail. Vi har sendt dig et link, du kan logge ind med.</p>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="email">E-mail</label>
      <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />

      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sender..." : "Send login-link"}
      </button>

      {status === "error" && <p>Noget gik galt. Prøv igen.</p>}
    </form>
  );
}
