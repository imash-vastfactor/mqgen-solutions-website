import AboutHero from "@/components/about/AboutHero";
import AboutWhoWeAre from "@/components/about/AboutWhoWeAre";
import AboutTestimonials from "@/components/about/AboutTestimonials";
import AboutSuccessStories from "@/components/about/AboutSuccessStories";
import GlobalCTA from "@/components/common/GlobalCTA";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";

export const metadata = {
  title: "About Us | MQGen IT Consulting",
  description: "A results-driven IT consulting firm dedicated to helping organizations modernize, optimize, and grow through technology.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen w-full font-sans bg-slate-50 selection:bg-[#01134c] selection:text-white">
      <Navbar />
      <main className="flex flex-1 w-full flex-col p-0">
        <AboutHero />
        <AboutWhoWeAre />
        <AboutSuccessStories />
        <AboutTestimonials />
        <GlobalCTA />
      </main>
      <Footer />
    </div>
  );
}
