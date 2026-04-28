import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import blogDna from "@/assets/images/blog-dna.png";
import blogGis from "@/assets/images/blog-gis.png";
import blogTraining from "@/assets/images/blog-training.png";

const posts = [
  {
    image: blogDna,
    category: "Research",
    date: "March 18, 2026",
    readTime: "6 min read",
    title: "How modern PCR workflows are reshaping institutional genomics labs",
    description:
      "A look at the equipment, training, and protocols that separate top-performing genomics teams from the rest.",
  },
  {
    image: blogTraining,
    category: "Medical Education",
    date: "March 04, 2026",
    readTime: "8 min read",
    title: "Simulation-first training: why nursing schools are rethinking the manikin",
    description:
      "Inside the shift from textbook anatomy to high-fidelity simulators that mirror real clinical pressure.",
  },
  {
    image: blogGis,
    category: "GIS & Mapping",
    date: "February 22, 2026",
    readTime: "5 min read",
    title: "Beyond the wall map: building geo-spatial literacy in K-12 classrooms",
    description:
      "How interactive globes and lightweight GIS tools are turning geography into the most engaged subject of the week.",
  },
];

export function Blog() {
  return (
    <section id="blog" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-3">
              Insights & Stories
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-slate-900 leading-[1.1]">
              From the Vinlab journal
            </h2>
          </div>
          <a
            href="#blog"
            className="text-sm font-semibold text-slate-900 inline-flex items-center gap-1 hover:gap-2 transition-all"
          >
            View all articles
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-xs font-semibold text-blue-700">
                  {post.category}
                </div>
              </div>

              <div className="p-7">
                <div className="flex items-center gap-3 text-xs text-slate-500 font-medium mb-4">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 leading-snug group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-5">{post.description}</p>
                <div className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 group-hover:gap-2 transition-all">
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
