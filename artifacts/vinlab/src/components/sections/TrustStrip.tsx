export function TrustStrip() {
  const partners = [
    { name: "Oxford University", abbr: "OU" },
    { name: "National Health Institute", abbr: "NHI" },
    { name: "Global Research Labs", abbr: "GRL" },
    { name: "Apex Medical Center", abbr: "AMC" },
    { name: "TechBio Inc", abbr: "TB" },
    { name: "Stanford Med", abbr: "SM" },
  ];

  return (
    <section className="py-12 bg-white border-y border-slate-100">
      <div className="container mx-auto px-4 md:px-6">
        <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-wider mb-8">
          Trusted by Institutions, Labs & Organizations Worldwide
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {partners.map((partner, i) => (
            <div key={i} className="flex items-center gap-2 group cursor-default">
              <div className="w-8 h-8 rounded bg-slate-200 group-hover:bg-blue-100 flex items-center justify-center text-xs font-bold text-slate-500 group-hover:text-blue-600 transition-colors">
                {partner.abbr}
              </div>
              <span className="font-bold text-slate-600 group-hover:text-slate-900 transition-colors text-lg tracking-tight">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
