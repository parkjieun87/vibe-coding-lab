import { HeroSection } from "@/components/hero-section";
import { FilterBar } from "@/components/filter-bar";
import { CityGrid } from "@/components/city-grid";
import { CTASection } from "@/components/cta-section";
import { CITIES } from "@/data/cities";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FilterBar />
      <main className="container mx-auto px-4 py-10">
        <CityGrid cities={CITIES} />
      </main>
      <CTASection />
    </>
  );
}
