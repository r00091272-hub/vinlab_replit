import { Mail, Phone, MapPin } from "lucide-react";
import {
  FaLinkedinIn,
  FaXTwitter,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa6";

const columns = [
  {
    title: "Company",
    links: ["About Vinlab", "Leadership", "Careers", "Press & Media", "Sustainability"],
  },
  {
    title: "Products",
    links: [
      "Laboratory Equipment",
      "Medical & Nursing Models",
      "Educational Charts",
      "Maps & Globes",
      "GIS Software",
    ],
  },
  {
    title: "Services",
    links: [
      "Institutional Setup",
      "Calibration & Maintenance",
      "Training Programs",
      "Procurement Consulting",
      "Custom Solutions",
    ],
  },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-slate-950 text-slate-300 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-1/4 left-1/4 w-1/2 h-1/2 rounded-full bg-blue-600/10 blur-[140px]" />
        <div className="absolute bottom-0 right-0 w-1/3 h-1/3 rounded-full bg-purple-600/10 blur-[140px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 py-20 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a href="/" className="flex items-center gap-2 mb-6">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center text-white font-bold text-xl leading-none">
                V
              </div>
              <span className="text-xl font-bold tracking-tight text-white">Vinlab</span>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-sm">
              Premium laboratory equipment, medical training models, and geo-spatial solutions —
              engineered for institutions that demand precision.
            </p>

            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-cyan-400 flex-shrink-0" />
                <a href="mailto:hello@vinlab.com" className="hover:text-white transition-colors">
                  hello@vinlab.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 text-cyan-400 flex-shrink-0" />
                <a href="tel:+18005551234" className="hover:text-white transition-colors">
                  +1 (800) 555 1234
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-cyan-400 flex-shrink-0" />
                <span>Innovation District, Suite 410<br />Boston, MA 02210</span>
              </li>
            </ul>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-6 grid grid-cols-2 md:grid-cols-3 gap-10">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
                  {col.title}
                </h4>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-slate-400 hover:text-white transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Stay informed
            </h4>
            <p className="text-sm text-slate-400 mb-4">
              Quarterly insights on lab innovation and procurement.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-2"
            >
              <input
                type="email"
                placeholder="you@institution.edu"
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/60 transition-colors"
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-sm rounded-lg px-4 py-2.5 transition-all"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="text-xs text-slate-500">
            © {new Date().getFullYear()} Vinlab Inc. All rights reserved.
            <span className="mx-3 text-slate-700">·</span>
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy</a>
            <span className="mx-3 text-slate-700">·</span>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms</a>
            <span className="mx-3 text-slate-700">·</span>
            <a href="#" className="hover:text-slate-300 transition-colors">Compliance</a>
          </div>

          <div className="flex items-center gap-3">
            {[FaLinkedinIn, FaXTwitter, FaInstagram, FaYoutube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-400/40 hover:bg-white/5 transition-all"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
