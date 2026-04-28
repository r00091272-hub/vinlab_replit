const partners = [
  "Oxford University",
  "National Health Institute",
  "Global Research Labs",
  "Apex Medical Center",
  "TechBio Inc",
  "Stanford Med",
];

export function TrustStrip2() {
  return (
    <section className="py-16 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="relative">
          <div className="absolute inset-y-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-300/40 to-transparent" />
          <p className="relative text-center text-xs font-bold tracking-[0.3em] uppercase text-slate-500 mb-10">
            <span className="bg-white px-6">Trusted by Institutions, Labs &amp; Organizations</span>
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
          {partners.map((p) => (
            <span
              key={p}
              className="text-base md:text-lg font-bold tracking-tight text-slate-400 hover:text-[#0B3C5D] transition-colors duration-300"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
