
import Navbar from "@/components/layout/Navbar";
import Hero from "@/sections/home/Hero";
import Statistics from "@/sections/home/Statistics";
import InstitutionCategories from "@/sections/home/InstitutionCategories";
import FeaturedInstitutions from "@/sections/home/FeaturedInstitutions";
import ExploreLocations from "@/sections/home/ExploreLocations";
import EducationRankings from "@/sections/home/EducationRankings";
import LatestNotices from "@/sections/home/LatestNotices";
import Footer from "@/components/layout/Footer";
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Statistics />
      <InstitutionCategories />
      <FeaturedInstitutions />
      <ExploreLocations />
      <EducationRankings />
      <LatestNotices />
      <Footer />
    </main>
  );
}
