import { HeroSection } from "@/components/hero/HeroSection";
import { GuideSection } from "@/components/guide/GuideSection";
import { FeaturesSection } from "@/components/features/FeaturesSection";
import { Seo } from "@/components/seo/Seo";

export default function Home() {
  return (
    <>
      <Seo
        title="Trekkers Gateway — Guided Treks & Mountain Adventures"
        description="Guided treks and custom mountain itineraries, built around you and led by expert local guides across the world's classic trekking regions."
        canonicalPath="/"
      />

      <HeroSection />
      <GuideSection />
      <FeaturesSection />
    </>
  );
}
