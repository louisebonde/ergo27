import { connection } from "next/server";
import { Suspense } from "react";
import Header from "@/components/Header/header";
import Slider from "@/components/Slider/slider";
import SpotContainer from "@/components/SpotContainer/spotcontainer";
import Loader from "@/components/Loader/loader";
import TextBlock from "@/components/TextBlock/textblock";
import { createClient } from "@/lib/supabase/server";
import NextSession from "@/components/NextSession/nextSession";

async function HomeContent() {
  await connection();

  const supabase = await createClient();

  const { data: claimsData } = await supabase.auth.getClaims();
  const claims = claimsData?.claims;
  const isLoggedIn = !!claimsData?.claims;

  let sessions = [];
  let selections = {};

  if (isLoggedIn) {
    const [{ data: s }, { data: sel }] = await Promise.all([supabase.from("sessions").select("*"), supabase.from("user_selections").select("round, session_id").eq("user_id", claims.sub)]);

    sessions = s ?? [];
    // [{round: 1, session_id: "abc"}] -> { 1: "abc" }
    selections = Object.fromEntries((sel ?? []).map((r) => [r.round, r.session_id]));
  }

  return (
    <>
      {isLoggedIn && <Header eyebrow="ERGO27" title="Ergoterapi i en ny tid" text="Velkommen til ERGO27. Her kan du se det fulde program og oprette dit eget personlige program." imageSrc="/IMG/3-aktivitetscentrerede-undersoegelser.png" imageAlt="To personer samarbejder om en aktivitetsvurdering ved et bord" ctaText={isLoggedIn ? "Gå til dit personlige program" : "Login"} ctaHref={isLoggedIn ? "/mit-program" : "/login"} />}
      {!isLoggedIn && <Header eyebrow="ERGO27" title="Ergoterapi i en ny tid" text="Velkommen til ERGO27. Her kan du se det fulde program og oprette dit eget personlige program." imageSrc="/IMG/23-paraply.png" imageAlt="Farverig paraply med grøn og blå skærm" ctaText={isLoggedIn ? "Gå til dit personlige program" : "Login"} ctaHref={isLoggedIn ? "/mit-program" : "/login"} />}
      {isLoggedIn && <NextSession sessions={sessions} selections={selections} />}
      {isLoggedIn && <TextBlock eyebrow="Dit personlige program" title="Hold styr på dine tilmeldinger" text="Se dine valgte spor og oplæg samlet i dit personlige program." ctaText="Dit personlige program" ctaHref="/mit-program" />}
      {isLoggedIn && <SpotContainer variant="green" eyebrow="Dit fulde program" title="Udforsk det fulde program" text="Find flere spændende spor og oplæg, og tilføj dem til dit personlige program." imageSrc="/IMG/14-psykiatri.png" imageAlt="To personer bruger og undersøger virtual reality udstyr" ctaText="Se det fulde program" ctaHref="/program" />}
      <Slider />
      {!isLoggedIn && <SpotContainer variant="green" eyebrow="Opret dit personlige program" title="Log ind for at vælge dine spor" text="Log ind på din profil for at tilmelde dig de spor, du ønsker at deltage i, og sammensætte dit personlige program." imageSrc="/IMG/4-boern.png" imageAlt="Hænder samler puslespilsbrikker på en bordplade" ctaText="Login" ctaHref="/login" />}
      {!isLoggedIn && <TextBlock eyebrow="ERGO27 program" title="Se det fulde program" text="Få overblik over alle spor, oplæg og aktiviteter, og find de sessioner, der interesserer dig." ctaText="Se hele programmet" ctaHref="/program" />}
    </>
  );
}

export default function Home() {
  return (
    <main>
      <Suspense fallback={<Loader text="Henter indhold..." />}>
        <HomeContent />
      </Suspense>
    </main>
  );
}
