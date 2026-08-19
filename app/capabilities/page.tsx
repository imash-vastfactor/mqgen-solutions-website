import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import CapabilitiesHero from "@/components/capabilities/CapabilitiesHero";
import CapabilitiesList from "@/components/capabilities/CapabilitiesList";

export const metadata = {
  title: "Capabilities | MQGen Solutions",
  description: "Explore our core enterprise capabilities in cloud, data, security, and digital transformation.",
};

export default function CapabilitiesPage() {
  return (
    <div className="flex flex-col min-h-screen w-full font-sans bg-slate-50">
      <Navbar />
      <main className="flex flex-1 w-full flex-col p-0">
        <CapabilitiesHero />
        <CapabilitiesList />
      </main>
      <Footer />
    </div>
  );
}
