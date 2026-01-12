import { ShaderAnimation } from "@/components/ui/shader-animation";
import { RainbowButton } from "@/components/ui/rainbow-borders-button";
import { LogoCloud } from "@/components/ui/logo-cloud";
import { Button } from "@/components/ui/button";
import { AnimeNavBar } from "@/components/ui/anime-navbar";
import { Home as HomeIcon, FileText, CreditCard, Info } from "lucide-react";
import { Feature } from "@/components/ui/feature-section-with-bento-grid";
import { motion } from "framer-motion";

const navItems = [
  { name: "Home", url: "#home", icon: HomeIcon },
  { name: "How It Works", url: "#how-it-works", icon: FileText },
  { name: "Pricing", url: "#", icon: CreditCard },
  { name: "About", url: "#", icon: Info },
];

const partners = [
  { alt: "Keller Williams", text: "Keller Williams" },
  { alt: "Berkshire Hathaway", text: "Berkshire Hathaway" },
  { alt: "Compass", text: "Compass" },
  { alt: "eXp Realty", text: "eXp Realty" },
  { alt: "Berkshaw Realty", text: "Berkshaw Realty" },
  { alt: "City Edge", text: "City Edge" },
  { alt: "Arabian Estate", text: "Arabian Estate" },
];

export default function Home() {
  return (
    <div className="relative w-full bg-black text-white scroll-smooth overflow-x-hidden">
      <AnimeNavBar items={navItems} />
      
      <div className="fixed inset-0 z-0 opacity-40">
        <ShaderAnimation />
      </div>
      
      {/* Hero Section */}
      <section id="home" className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center p-4 pt-32">
        <h1 className="text-4xl md:text-7xl font-black tracking-tighter mb-6 whitespace-pre-wrap leading-[0.9]">
          Speed Closes Deals,<br />Volume Dominates Markets
        </h1>
        
        <p className="text-lg md:text-2xl font-medium max-w-2xl text-white/80 mb-10">
          1,000 leads before lunch, 100 calls in minutes — not hours!
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-5 mb-20">
          <RainbowButton>
            Apply For Our Pilot Program
          </RainbowButton>
          <Button 
            variant="outline" 
            size="lg" 
            className="min-w-[180px] h-12 rounded-xl bg-white/10 border-white/20 hover:bg-white/20 text-white font-bold backdrop-blur-sm transition-all"
            onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
          >
            How it works
          </Button>
        </div>

        <div className="w-full max-w-5xl px-4">
          <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-white/50 mb-6">
            Trusted By teams at
          </p>
          <LogoCloud logos={partners} className="max-w-4xl mx-auto" />
        </div>
      </section>

      {/* How It Works Section */}
      <Feature id="how-it-works" />

      {/* Footer CTA */}
      <section className="relative z-10 py-32 px-6">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center p-12 rounded-3xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 backdrop-blur-sm"
        >
          <h3 className="text-2xl font-bold mb-4 text-white">Ready to start?</h3>
          <p className="text-white/60 mb-8">Join the pilot program and see appointments flow in by this time next week.</p>
          <RainbowButton>
            Apply For Pilot
          </RainbowButton>
        </motion.div>
      </section>
    </div>
  );
}
