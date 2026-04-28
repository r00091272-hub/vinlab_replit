import { motion } from "framer-motion";
import { ArrowRight, Microscope, HeartPulse, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Services() {
  const services = [
    {
      title: "Laboratory & Scientific Instruments",
      description: "High-precision microscopes, centrifuges, analytical instruments, and complete lab setup kits.",
      icon: Microscope,
      color: "blue",
      gradient: "from-blue-600 to-blue-400",
      lightBg: "bg-blue-50"
    },
    {
      title: "Medical & Nursing Training Models",
      description: "Advanced anatomical models, CPR manikins, and clinical simulators for healthcare education.",
      icon: HeartPulse,
      color: "cyan",
      gradient: "from-cyan-500 to-teal-400",
      lightBg: "bg-cyan-50"
    },
    {
      title: "Educational Charts, Maps & GIS",
      description: "Detailed geographical charts, interactive globes, and digital GIS mapping software solutions.",
      icon: Globe2,
      color: "purple",
      gradient: "from-purple-600 to-indigo-400",
      lightBg: "bg-purple-50"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="services" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-3">Our Domains</div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">
            Comprehensive Solutions
          </h2>
          <p className="text-lg text-slate-600">
            We provide specialized equipment across three core domains, ensuring institutional excellence through technology and precision.
          </p>
        </div>

        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, idx) => (
            <motion.div 
              key={idx} 
              variants={itemVariants}
              className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-300 border border-slate-100 overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.gradient} transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
              
              <div className={`w-16 h-16 rounded-2xl ${service.lightBg} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className={`w-8 h-8 text-${service.color}-600`} />
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-4 pr-4">
                {service.title}
              </h3>
              
              <p className="text-slate-600 mb-8 leading-relaxed">
                {service.description}
              </p>
              
              <Button variant="ghost" className={`p-0 h-auto hover:bg-transparent text-slate-900 font-semibold group-hover:text-${service.color}-600`}>
                Explore Solutions
                <ArrowRight className={`ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform`} />
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
