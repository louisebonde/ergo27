import { connection } from "next/server";
import { Suspense } from "react";
import Header from "@/components/Header/header";
import ProgramList from "@/components/ProgramList/ProgramList";
import { createClient } from "@/lib/supabase/server";
import SpotContainer from "@/components/SpotContainer/spotcontainer";
import Loader from "@/components/Loader/loader";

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
  return (
    <div>
      <ProgramList sessions={sessions} selections={selections} isLoggedIn={isLoggedIn} />
      {!isLoggedIn && <SpotContainer variant="green" eyebrow="Opret dit personlige program" title="Log ind for at vælge dine spor" text="Log ind på din profil for at tilmelde dig de spor, du ønsker at deltage i, og sammensætte dit personlige program." imageSrc="/IMG/22-faellesskabet.png" imageAlt="Personer rundt om et bord som kigger på en computer" ctaText="login" ctaHref="/login" />}
      {isLoggedIn && <SpotContainer eyebrow="Dit personlige program" title="Hold styr på dine tilmeldinger" text="Se dine valgte spor og oplæg samlet i dit personlige program." imageSrc="/IMG/19-professionshoejskoler.png" imageAlt="Personer holder noget reb" ctaText="Dit personlige program" ctaHref="/mit-program" />}
    </div>
  );
}

export default function ProgramPage() {
  return (
    <main>
      <Header eyebrow="ERGO27" title="Find dine foretrukne spor" text="Gå på opdagelse i det fulde program, udforsk de forskellige spor, og vælg dem, du ønsker at deltage i." imageSrc="/IMG/14-psykiatri.png" imageAlt="Hænder der samler et puslespil" />

      <Suspense fallback={<Loader text="Henter program" />}>
        <Program />
      </Suspense>
    </main>
  );
}
