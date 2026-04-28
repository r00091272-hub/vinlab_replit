import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { Hero2 } from "@/components/sections2/Hero2";
import { TrustStrip2 } from "@/components/sections2/TrustStrip2";
import { About2 } from "@/components/sections2/About2";
import { Services2 } from "@/components/sections2/Services2";
import { FeaturedProducts2 } from "@/components/sections2/FeaturedProducts2";
import { CtaSection2 } from "@/components/sections2/CtaSection2";
import { WhyChooseUs2 } from "@/components/sections2/WhyChooseUs2";
import { Blog2 } from "@/components/sections2/Blog2";

export default function Home2() {
  return (
    <div className="min-h-screen w-full bg-white text-slate-900 overflow-x-hidden">
      <Header />
      <main>
        <Hero2 />
        <TrustStrip2 />
        <About2 />
        <Services2 />
        <FeaturedProducts2 />
        <CtaSection2 />
        <WhyChooseUs2 />
        <Blog2 />
      </main>
      <Footer />
    </div>
  );
}
