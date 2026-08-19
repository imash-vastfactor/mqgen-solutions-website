import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import { SERVICES } from "@/data/services";
import { notFound } from "next/navigation";
import Link from "next/link";

// Pre-render all service routes at build time
export function generateStaticParams() {
  return SERVICES.map((service) => ({
    id: service.id,
  }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const service = SERVICES.find((s) => s.id === id);

  if (!service) {
    return notFound();
  }

  return (
    <div className="flex flex-col min-h-screen w-full font-sans bg-white">
      <Navbar />
      <main className="flex flex-1 w-full flex-col p-0">
        
        {/* Service Hero */}
        <section className="relative w-full h-[70vh] min-h-[430px] flex items-end pb-24 overflow-hidden">
          <div className="absolute inset-0 z-0 bg-black">
            <img 
              src={service.image} 
              alt={service.title} 
              className="w-full h-full object-cover opacity-50"
            />
          </div>

          <div className="relative z-20 px-6 sm:px-12 lg:px-24 w-full max-w-7xl mx-auto">
            <Link href="/services" className="inline-flex items-center gap-2 text-slate-300 hover:text-white mb-8 transition-colors text-sm font-bold tracking-widest uppercase bg-white/10 backdrop-blur-md py-2 px-4 rounded-full border border-white/20">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
              Back to Services
            </Link>
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight drop-shadow-xl leading-[1.1]">
              {service.title}
            </h1>
          </div>
        </section>

        {/* Service Content */}
        <section className="py-24 px-6 sm:px-12 lg:px-24 max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-16">
          <div className="lg:w-2/3">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Service Overview</h2>
            <p className="text-xl text-slate-600 leading-relaxed font-medium mb-12">
              {service.desc}
            </p>
            
            {/* Added Value Proposition Block */}
            <div className="p-8 bg-slate-50 border border-slate-100 rounded-2xl">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Why partner with MQGen for {service.title}?</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-4 text-justify font-sans">
                  <div className={`mt-1 w-6 h-6 rounded-full flex items-center justify-center text-white ${service.bg} flex-shrink-0 text-sm`}>✓</div>
                  <span className="text-slate-700 text-lg">Industry-leading expertise and proven enterprise methodologies.</span>
                </li>
                <li className="flex items-start gap-4 text-justify font-sans">
                  <div className={`mt-1 w-6 h-6 rounded-full flex items-center justify-center text-white ${service.bg} flex-shrink-0 text-sm`}>✓</div>
                  <span className="text-slate-700 text-lg">Scalable, secure, and high-performance solutions tailored to your exact business objectives.</span>
                </li>
                <li className="flex items-start gap-4 text-justify font-sans">
                  <div className={`mt-1 w-6 h-6 rounded-full flex items-center justify-center text-white ${service.bg} flex-shrink-0 text-sm`}>✓</div>
                  <span className="text-slate-700 text-lg">End-to-end continuous support from architecture design through production deployment and beyond.</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="lg:w-1/3">
            <div className="sticky top-32 p-8 border border-slate-200 rounded-3xl bg-white shadow-xl">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Ready to accelerate?</h3>
              <p className="text-slate-600 mb-8">Schedule a strategic consultation with our elite engineering experts to discuss your requirements.</p>
              <Link href="/contact" className={`block text-center w-full py-4 px-6 rounded-full text-white font-bold transition-transform hover:scale-105 shadow-md ${service.bg}`}>
                Contact Our Experts
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
