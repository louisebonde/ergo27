import { Suspense } from "react";
import { connection } from "next/server";
import Header from "@/components/Header/header";
import SpotContainer from "@/components/SpotContainer/spotcontainer";
import Loader from "@/components/Loader/loader";
import ProgramList from "@/components/ProgramList/ProgramList";
import LoginSuccessPopup from "@/components/LoginSuccessPopup/loginSuccessPopup";
import { createClient } from "@/lib/supabase/server";
import NextSession from "@/components/NextSession/nextSession";

async function MyProgramContent() {
  await connection();

  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const isLoggedIn = !!claimsData?.claims;

  if (!isLoggedIn) {
    return <SpotContainer variant="green" eyebrow="Opret dit personlige program" title="Log ind for at vælge dine spor" text="Log ind på din profil for at tilmelde dig de spor, du ønsker at deltage i, og sammensætte dit personlige program." imageSrc="/IMG/22-faellesskabet.png" imageAlt="Person, der sidder på en stol" ctaText="Login" ctaHref="/login" />;
  }

  // Logget ind: hent programmet og brugerens valg
  const { data: sessions } = await supabase.from("sessions").select("*").order("day").order("starts_at");

  const { data: rows } = await supabase.from("user_selections").select("round, session_id");
  const selections = Object.fromEntries((rows ?? []).map((r) => [r.round, r.session_id]));

  return (
    <>
      <NextSession sessions={sessions ?? []} selections={selections} />
      <ProgramList sessions={sessions ?? []} selections={selections} isLoggedIn personal />
    </>
  );
}

async function LoginSuccessState({ searchParams }) {
  const params = await searchParams;
  return <LoginSuccessPopup open={params.login === "success"} />;
}

export default function Home({ searchParams }) {
  return (
    <div>
      <main>
        <Header eyebrow="Mit program" title="Dit personlige program" text="Få overblik over dine valgte spor og oplæg, og se hvad der er på programmet for dig under ERGO27." imageSrc="/IMG/5-lunge.png" imageAlt="person fylder opvaskemaskinen" />
        <Suspense fallback={<Loader text="Henter dit personlige program" />}>
          <MyProgramContent />
        </Suspense>

        <Suspense fallback={null}>
          <LoginSuccessState searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}
