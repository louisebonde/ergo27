import Header from "@/componets/Header/header";
import SpotContainer from "@/componets/SpotContainer/spotcontainer";

export default function Home() {
  return (
    <div>
      <main>
        <Header eyebrow="Mit program" title="Dit personlige program" text="Få overblik over dine valgte spor og oplæg, og se hvad der er på programmet for dig under ERGO27." imageSrc="/IMG/5-lunge.png" imageAlt="person fylder opvaskemaskinen" />
        <SpotContainer variant="green" eyebrow="Opret dit personlige program" title="Log ind for at vælge dine spor" text="Log ind på din profil for at tilmelde dig de spor, du ønsker at deltage i, og sammensætte dit personlige program." imageSrc="/IMG/22-faellesskabet.png" imageAlt="Person, der sidder på en stol" ctaText="Login" ctaHref="/login" />
      </main>
    </div>
  );
}
