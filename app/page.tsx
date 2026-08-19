import Image from "next/image";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import HeroSection from "@/components/home/heroSection";
import FeaturesSection from "@/components/home/featuresSection";
import WhatWeDoSection from "@/components/home/whatWeDoSection";
import HowWeAchieveSection from "@/components/home/howWeAchieveSection";
import HomeSuccessStories from "@/components/home/HomeSuccessStories";
import HomeTestimonials from "@/components/home/HomeTestimonials";
import GlobalCTA from "@/components/common/GlobalCTA";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen w-full font-sans bg-gradient-to-b from-gray-50 via-gray-100 to-gray-200">
      <Navbar />
      <main className="flex flex-1 w-full flex-col p-0">
        <HeroSection />
        <WhatWeDoSection />
        <FeaturesSection />
        <HowWeAchieveSection />
        <HomeSuccessStories />
        <HomeTestimonials />
        <GlobalCTA />
      </main>
      <Footer />
    </div>
  );
}
