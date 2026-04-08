import Hero from "../components/home/Hero.jsx";
import PatronsStrip from "../components/home/PatronsStrip.jsx";
import IndustrySection from "../components/home/IndustrySection.jsx";
import Newsletter from "../components/home/Newsletter.jsx";
import TrustBanner from "../components/home/TrustBanner.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <PatronsStrip />
      <IndustrySection />
      <Newsletter />
      <TrustBanner />
    </>
  );
}
