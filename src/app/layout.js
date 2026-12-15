import "./globals.css";
import Navbar from "@/components/Nav/navbar";
import Footer from "@/components/Footer/footer";

export const metadata = {
  title: "Ergoterapeutforeningen",
  description: "Beskrivelse af siden",
  lang: "da",
  icons: {
    icon: "/icons/Logo.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="da">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
