import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import ContactHero from "@/components/contact/ContactHero";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForms from "@/components/contact/ContactForms";

export const metadata = {
  title: "Contact Us | MQGen Solutions",
  description: "Get in touch with MQGen Solutions to discuss enterprise engineering solutions.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navbar />
      <main className="flex flex-1 w-full flex-col p-0">
        <ContactHero />
        <ContactInfo />
        <ContactForms />
      </main>
      <Footer />
    </div>
  );
}
