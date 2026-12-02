import { Suspense } from "react";
import Header from "@/componets/Header/header";
import ProgramList from "@/componets/ProgramList/ProgramList";
import { createClient } from "@/lib/supabase/server";

async function Program() {
  const supabase = await createClient();

  const { data: sessions, error } = await supabase.from("sessions").select("*").order("day").order("starts_at");

  if (error) {
    console.error(error);
    return <p>Kunne ikke hente programmet.</p>;
  }

  return <ProgramList sessions={sessions} />;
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
