import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesGrid from "@/components/services/ServicesGrid";
import GlobalCTA from "@/components/common/GlobalCTA";

export const metadata = {
  title: "IT Services | MQGen Solutions",
  description: "Digital Innovative Solutions For IT Management",
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen w-full font-sans bg-slate-50">
      <Navbar />
      <main className="flex flex-1 w-full flex-col p-0">
        <ServicesHero />
        <ServicesGrid />
        <GlobalCTA />
      </main>
      <Footer />
    </div>
  );
}
