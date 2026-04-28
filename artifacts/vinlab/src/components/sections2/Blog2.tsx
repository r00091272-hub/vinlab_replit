import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import blogDna from "@/assets/images/blog-dna.png";
import blogGis from "@/assets/images/blog-gis.png";
import blogTraining from "@/assets/images/blog-training.png";

const posts = [
  {
    image: blogDna,
    category: "Research",
    title: "How modern PCR workflows are reshaping institutional genomics labs",
    excerpt: "Inside the equipment and protocols that separate top genomics teams from the rest.",
  },
  {
    image: blogTraining,
    category: "Medical Education",
    title: "Simulation-first training: rethinking the manikin",
    excerpt: "Why nursing schools are shifting from textbook anatomy to high-fidelity simulators.",
  },
  {
    image: blogGis,
    category: "GIS & Mapping",
    title: "Beyond the wall map: building geo-spatial literacy in K-12",
    excerpt: "How interactive globes and lightweight GIS tools are transforming geography classrooms.",
  },
];

export function Blog2() {
  return (
    <section id="blog-2" className="py-28 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-emerald-600 font-bold tracking-[0.2em] uppercase text-xs mb-4">
            Insights
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#0B3C5D] leading-[1.1]">
            From the Vinlab journal
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-[0_20px_50px_-20px_rgba(0,168,107,0.35)] hover:-translate-y-1 transition-all duration-500"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] uppercase tracking-wider font-bold text-emerald-700">
                  {post.category}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="p-7">
                <h3 className="text-xl font-bold text-[#0B3C5D] mb-3 leading-snug group-hover:text-emerald-600 transition-colors duration-300">
                  {post.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-5">{post.excerpt}</p>
                <div className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-600 group-hover:gap-2 transition-all">
                  Read story
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
