import CTA from "@/componets/CTA/cta";
import Header from "@/componets/Header/header";
import LoginPopup from "@/componets/LoginPopup/loginPopup";
import Slider from "@/componets/Slider/slider";
import SpotContainer from "@/componets/SpotContainer/spotcontainer";
import TextBlock from "@/componets/TextBlock/textblock";

export default function Home() {
  return (
    <div>
      <main>
        <Header eyebrow="ERGO27" title="Ergoterapi i en ny tid" text="Velkommen til ERGO27. Her kan du se det fulde program og oprette dit eget personlge program" imageSrc="/IMG/23-paraply.png" imageAlt="Paraply" ctaText="Login" ctaHref="/login" />
        <LoginPopup />
        <Slider />
        <SpotContainer variant="green" eyebrow="Opret dit personlige program" title="Log ind for at vælge dine spor" text="Log ind på din profil for at tilmelde dig de spor, du ønsker at deltage i, og sammensætte dit personlige program." imageSrc="/IMG/4-boern.png" imageAlt="Person, der sidder på en stol" ctaText="Login" ctaHref="/login" />
        <TextBlock eyebrow="ERGO27 program" title="Se det fulde program" text="Få overblik over alle spor, oplæg og aktiviteter, og find de sessioner, der interesserer dig." ctaText="Se hele programmet" ctaHref="/program" />
      </main>
    </div>
  );
}
