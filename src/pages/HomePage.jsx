import Nav from "../components/navbar";
import HomeHeadVideo from "../components/HomeHeadVideo";
import ParaCard from "../components/ParaCard";
import FeatureGrid from "../components/FeatureGrid";
import CtaBanner from "../components/CtaBanner";
import StatsStrip from "../components/StatsStrip";
import FaqAccordion from "../components/FaqAccordion";
import Footer from "../components/Footer";
import ScrollTopButton from "../components/ScrollTopButton";

export default function HomePage() {
  return (
    <>
      <Nav />
      <HomeHeadVideo />
      <ParaCard />
      <FeatureGrid />
      <StatsStrip />
      <CtaBanner />
      <FaqAccordion />
      <Footer />
      <ScrollTopButton />
    </>
  );
}
