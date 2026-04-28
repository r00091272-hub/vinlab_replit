import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import aboutScientist from "@/assets/images/about-scientist.png";
import aboutAnatomy from "@/assets/images/about-anatomy.png";
import { Button } from "@/components/ui/button";

export function About() {
  const highlights = [
    "1000+ Premium Products",
    "Multi-domain Scientific Expertise",
    "Nationwide Support & Maintenance",
    "Tailored Institutional Setups",
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Imagery Collage */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 translate-y-8">
                <img 
                  src={aboutScientist} 
                  alt="Scientist in lab" 
                  className="rounded-2xl w-full h-[300px] object-cover shadow-lg"
                />
                <div className="bg-blue-50 rounded-2xl p-6 shadow-inner">
                  <div className="text-4xl font-extrabold text-blue-600 mb-2">20+</div>
                  <div className="text-sm font-semibold text-slate-700">Years of Excellence</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-slate-900 rounded-2xl p-6 shadow-lg text-white">
                  <div className="text-4xl font-extrabold text-cyan-400 mb-2">50+</div>
                  <div className="text-sm font-semibold text-slate-300">Global Partners</div>
                </div>
                <img 
                  src={aboutAnatomy} 
                  alt="Anatomical model" 
                  className="rounded-2xl w-full h-[300px] object-cover shadow-lg"
                />
              </div>
            </div>
            
            {/* Decorative element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white/20 backdrop-blur-xl border border-white/50 rounded-full flex items-center justify-center shadow-xl z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center text-white">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-3">About Vinlab</div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
              Pioneering Precision in Science, Health & Education
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Vinlab is a premium B2B provider of high-end scientific instruments, medical training simulators, and comprehensive GIS solutions. We empower research facilities, universities, and hospitals with the tools they need to advance human knowledge.
            </p>

            <ul className="space-y-4 mb-10">
              {highlights.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="text-cyan-500 w-6 h-6 flex-shrink-0" />
                  <span className="text-slate-700 font-medium text-lg">{item}</span>
                </li>
              ))}
            </ul>

            <Button className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-8 py-6 text-base font-semibold shadow-lg">
              Learn More About Us
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
