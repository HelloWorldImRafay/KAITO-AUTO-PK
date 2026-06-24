


import { HomeNavigation } from "../home/HomeNavigation";
import { HeroSection } from "../home/HeroSection";
import { FeatureCards } from "../home/FeatureCards";
import { FloatingSearchBar } from "../home/FloatingSearchBar";
import { Footer } from "../home/Footer";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen bg-black">
      {/* <HomeNavigation onNavigate={onNavigate} />
      <HeroSection onNavigate={onNavigate} /> */}
      <FeatureCards />
      <FloatingSearchBar />
      <Footer />
    </div>
  );
}
