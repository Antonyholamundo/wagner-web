import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import ValueProposition from "@/components/ValueProposition";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Navigation Header */}
      <Navbar />

      {/* Page Sections */}
      <main className="flex-1">
        {/* Component 2: Hero Section */}
        <HeroSection />

        {/* Component 3: Services Solutions Grid */}
        <ServicesSection />

        {/* Component 4: Engineering Portfolio Grid */}
        <PortfolioSection />

        {/* Component 5: Value Proposition */}
        <ValueProposition />

        {/* Component 6: Contact Section & Form */}
        <ContactSection />
      </main>

      {/* Component 7: Footer */}
      <Footer />
    </>
  );
}
