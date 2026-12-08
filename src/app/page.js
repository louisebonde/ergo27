import { connection } from "next/server";
import { Suspense } from "react";
import Header from "@/components/Header/header";
import Slider from "@/components/Slider/slider";
import SpotContainer from "@/components/SpotContainer/spotcontainer";
import TextBlock from "@/components/TextBlock/textblock";
import { createClient } from "@/lib/supabase/server";

async function HomeContent() {
  await connection();

  const supabase = await createClient();

  const { data: claimsData } = await supabase.auth.getClaims();
  const isLoggedIn = !!claimsData?.claims;

  return (
    <>
      {isLoggedIn && <Header eyebrow="ERGO27" title="Ergoterapi i en ny tid" text="Velkommen til ERGO27. Her kan du se det fulde program og oprette dit eget personlige program." imageSrc="/IMG/3-aktivitetscentrerede-undersoegelser.png" imageAlt="Paraply" ctaText={isLoggedIn ? "Gå til dit personlige program" : "Login"} ctaHref={isLoggedIn ? "/mit-program" : "/login"} />}
      {!isLoggedIn && <Header eyebrow="ERGO27" title="Ergoterapi i en ny tid" text="Velkommen til ERGO27. Her kan du se det fulde program og oprette dit eget personlige program." imageSrc="/IMG/23-paraply.png" imageAlt="Paraply" ctaText={isLoggedIn ? "Gå til dit personlige program" : "Login"} ctaHref={isLoggedIn ? "/mit-program" : "/login"} />}
      {isLoggedIn && <TextBlock eyebrow="Dit personlige program" title="Hold styr på dine tilmeldinger" text="Se dine valgte spor og oplæg samlet i dit personlige program." ctaText="Dit personlige program" ctaHref="/mit-program" />}
      {isLoggedIn && <SpotContainer variant="green" eyebrow="Dit fulde program" title="Udforsk det fulde program" text="Find flere spændende spor og oplæg, og tilføj dem til dit personlige program." imageSrc="/IMG/14-psykiatri.png" imageAlt="Person, der sidder på en stol" ctaText="Se det fulde program" ctaHref="/program" />}
      <Slider />
      {!isLoggedIn && <SpotContainer variant="green" eyebrow="Opret dit personlige program" title="Log ind for at vælge dine spor" text="Log ind på din profil for at tilmelde dig de spor, du ønsker at deltage i, og sammensætte dit personlige program." imageSrc="/IMG/4-boern.png" imageAlt="Person, der sidder på en stol" ctaText="Login" ctaHref="/login" />}
      {!isLoggedIn && <TextBlock eyebrow="ERGO27 program" title="Se det fulde program" text="Få overblik over alle spor, oplæg og aktiviteter, og find de sessioner, der interesserer dig." ctaText="Se hele programmet" ctaHref="/program" />}
    </>
  );
}

export default function Home() {
  return (
    <main>
      <Suspense fallback={<p>Henter forsiden...</p>}>
        <HomeContent />
      </Suspense>
    </main>
  );
}
