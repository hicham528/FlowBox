import { Routes, Route } from 'react-router-dom';
import { HeroSection } from "./HeroSection";
import { FeaturesGrid } from "./FeaturesGrid";
import { DetailedFeaturesSection } from "./DetailedFeaturesSection";
import { ServicesSection } from "./ServicesSection";
import { ResultsSection } from "./ResultsSection";
import { BlogSection } from "./BlogSection";
import { AboutSection } from "./AboutSection";
import { PricingSection } from "./PricingSection";
import { ContactSection } from "./ContactSection";
const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HeroSection />} />
      <Route path="/Features" element={<FeaturesGrid />} />
      <Route path="/DetailedFeatures" element={<DetailedFeaturesSection />} />
      <Route path="/Services" element={<ServicesSection />} />
      <Route path="/Results" element={<ResultsSection />} />
      <Route path="/Blog" element={<BlogSection />} />
      <Route path="/About" element={<AboutSection />} />
      <Route path="/Pricing" element={<PricingSection />} />
      <Route path="/Contact" element={<ContactSection />} />
    </Routes>
  );
};

export default AppRoutes;