export default function AboutHero() {
  return (
    <section className="relative w-full h-[70vh] min-h-[430px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 bg-black">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
          alt="Corporate Architecture" 
          className="w-full h-full object-cover opacity-50 animate-[slow-pan_30s_ease-in-out_infinite]"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-20">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter mb-6 drop-shadow-lg">
          Driving <span className="text-[#3bb4ff]">Digital</span> Excellence
        </h1>
        <p className="text-lg text-slate-200 font-medium max-w-3xl mx-auto leading-relaxed">
          Pioneering enterprise transformation through robust engineering, strategic foresight, and relentless innovation.
        </p>
      </div>
    </section>
  );
}
