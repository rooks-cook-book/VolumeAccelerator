import { ShaderAnimation } from "@/components/ui/shader-animation";
import { RainbowButton } from "@/components/ui/rainbow-borders-button";
import { LogoCloud } from "@/components/ui/logo-cloud";
import { Button } from "@/components/ui/button";
import { AnimeNavBar } from "@/components/ui/anime-navbar";
import { Home as HomeIcon, FileText, CreditCard, Info } from "lucide-react";

const navItems = [
  { name: "Home", url: "/", icon: HomeIcon },
  { name: "How It Works", url: "/how-it-works", icon: FileText },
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
    <div className="relative w-full min-h-screen overflow-hidden bg-black">
      <AnimeNavBar items={navItems} />
      
      <div className="fixed inset-0 z-0">
        <ShaderAnimation />
      </div>
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center text-white p-4 pt-32">
        <h1 className="text-4xl md:text-7xl font-black tracking-tighter mb-6 whitespace-pre-wrap leading-[0.9]">
          Speed Closes Deals,<br />Vplume Dominates Markets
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
          >
            Talk to an expert
          </Button>
        </div>

        <div className="w-full max-w-5xl px-4">
          <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-white/50 mb-6">
            Trusted By teams at
          </p>
          <LogoCloud logos={partners} className="max-w-4xl mx-auto" />
        </div>
      </div>
    </div>
  );
}
