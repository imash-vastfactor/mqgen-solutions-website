import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import IndustriesHero from "@/components/industries/IndustriesHero";
import IndustriesGrid from "@/components/industries/IndustriesGrid";
import GlobalCTA from "@/components/common/GlobalCTA";

export const metadata = {
  title: "Core Domains & Industries | MQGen Solutions",
  description: "Transforming diverse industries with enterprise-grade IT solutions and cutting-edge innovations.",
};

export default function IndustriesPage() {
  return (
    <div className="flex flex-col min-h-screen w-full font-sans bg-transparent">
      <Navbar />
      <main className="flex flex-1 w-full flex-col p-0">
        <IndustriesHero />
        <IndustriesGrid />
        <GlobalCTA />
      </main>
      <Footer />
    </div>
  );
}
