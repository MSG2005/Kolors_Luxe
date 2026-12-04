import "@/styles/pages/travel.css";
import Header from "@/components/layout/Header";
import HeroSection from "@/sections/travel/components/HeroSection";
import PackagesOverview from "@/sections/travel/components/PackagesOverview";
import AccordionSection from "@/sections/travel/components/AccordionSection";
import PackageTypesSection from "@/sections/travel/components/PackageTypesSection";
import TreatmentsSection from "@/sections/travel/components/TreatmentsSection";
import ComparisonTables from "@/sections/travel/components/ComparisonTables";
import HowToProceed from "@/sections/travel/components/HowToProceed";
import ImportantNote from "@/sections/travel/components/ImportantNote";
import Footer from "@/components/layout/Footer";

const Index = () => {
  return (
    <div className="tp-page">
      <Header />
      <main>
        <HeroSection />
        <PackagesOverview />
        <AccordionSection />
        <PackageTypesSection />
        <TreatmentsSection />
        <ComparisonTables />
        <HowToProceed />
        <ImportantNote />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
