import { connection } from "next/server";
import { Suspense } from "react";
import Header from "@/components/Header/header";
import ProgramList from "@/components/ProgramList/ProgramList";
import { createClient } from "@/lib/supabase/server";

async function Program() {
  await connection();

  const supabase = await createClient();

  const { data: sessions, error } = await supabase.from("sessions").select("*").order("day").order("starts_at");

  if (error) {
    console.error(error);
    return <p>Kunne ikke hente programmet.</p>;
  }

  // Er brugeren logget ind, og hvad har de valgt?
  const { data: claimsData } = await supabase.auth.getClaims();
  const isLoggedIn = !!claimsData?.claims;

  let selections = {};
  if (isLoggedIn) {
    const { data, error: selError } = await supabase.from("user_selections").select("round, session_id");
    console.log("valg fra databasen:", data, selError);
    selections = Object.fromEntries((data ?? []).map((r) => [r.round, r.session_id]));
  }
  console.log("isLoggedIn:", isLoggedIn, "selections:", selections);

  return <ProgramList sessions={sessions} selections={selections} isLoggedIn={isLoggedIn} />;
}

export default function ProgramPage() {
  return (
    <main>
      <Header eyebrow="ERGO27" title="Find dine foretrukne spor" text="Gå på opdagelse i det fulde program, udforsk de forskellige spor, og vælg dem, du ønsker at deltage i." imageSrc="/IMG/14-psykiatri.png" imageAlt="Hænder der samler et puslespil" />

      <Suspense fallback={<p>Henter program...</p>}>
        <Program />
      </Suspense>
    </main>
  );
}
