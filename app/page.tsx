import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ComplianceSection from "@/components/ComplianceSection";
import VendorComplianceSection from "@/components/VendorComplianceSection";
import ClienteleSection from "@/components/ClienteleSection";
import NRISection from "@/components/NRISection";
import WhyChooseSection from "@/components/WhyChooseSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ComplianceSection />
      <VendorComplianceSection />
      <ClienteleSection />
      <NRISection />
      <WhyChooseSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
