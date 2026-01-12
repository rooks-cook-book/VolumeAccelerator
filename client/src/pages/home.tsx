import { ShaderAnimation } from "@/components/ui/shader-animation";
import { RainbowButton } from "@/components/ui/rainbow-borders-button";
import { LogoCloud } from "@/components/ui/logo-cloud";
import { Button } from "@/components/ui/button";
import { AnimeNavBar } from "@/components/ui/anime-navbar";
import { Home as HomeIcon, FileText, CreditCard, Info, CheckCircle2, Zap, Bot, Rocket, Database, Phone, Calendar, Search, MessageSquare, Target, BarChart3, Clock } from "lucide-react";
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";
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

const features = [
  {
    name: "Step 1: Connect & Configure",
    description: "We integrate your entire tech stack—CRM (KW Command, FUB, KvCore), lead sources (PropStream, BatchLeads), and calendars—in under 48 hours.",
    Icon: Zap,
    className: "lg:col-start-1 lg:col-end-3 lg:row-start-1 lg:row-end-2",
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-emerald-500/10 p-6 flex items-end justify-end opacity-40">
        <Database className="w-32 h-32 -mr-8 -mb-8 text-teal-500/20" />
      </div>
    ),
    href: "#how-it-works",
    cta: "View Integrations",
  },
  {
    name: "Step 2: Train Your AI",
    description: "Custom AI agents trained on YOUR scripts and brand voice. From FSBO specialists to Expired Listing experts, we build your digital twin.",
    Icon: Bot,
    className: "lg:col-start-3 lg:col-end-4 lg:row-start-1 lg:row-end-3",
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 p-6 flex items-center justify-center opacity-40">
        <MessageSquare className="w-24 h-24 text-blue-500/20" />
      </div>
    ),
    href: "#how-it-works",
    cta: "Configure AI",
  },
  {
    name: "Step 3: Pilot Launch",
    description: "Days 3-5: 50-100 test calls with real-time optimization. We validate performance before scaling to ensure maximum conversion.",
    Icon: Clock,
    className: "lg:col-start-1 lg:col-end-2 lg:row-start-2 lg:row-end-3",
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-yellow-500/10 p-6 flex items-end justify-start opacity-40">
        <Target className="w-20 h-20 -ml-4 -mb-4 text-orange-500/20" />
      </div>
    ),
    href: "#how-it-works",
    cta: "View Timeline",
  },
  {
    name: "Step 4: Scale to Dominance",
    description: "Day 6+: Ramp to 1,000+ calls daily. Instant CRM sync with transcripts and audio pushed directly to assigned agents.",
    Icon: Rocket,
    className: "lg:col-start-2 lg:col-end-3 lg:row-start-2 lg:row-end-3",
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 p-6 flex items-start justify-end opacity-40">
        <BarChart3 className="w-20 h-20 -mr-4 -mt-4 text-purple-500/20" />
      </div>
    ),
    href: "#how-it-works",
    cta: "Start Scaling",
  },
];

export default function Home() {
  return (
    <div className="relative w-full bg-black text-white scroll-smooth">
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
      <section id="how-it-works" className="relative z-10 max-w-6xl mx-auto px-6 py-32">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black tracking-tighter mb-6"
          >
            From Setup to Appointments <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-purple-400">
              in 72 Hours
            </span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto"
          >
            No tech headaches. No training required. We handle everything while you focus on closing.
          </motion.p>
        </div>

        <BentoGrid className="grid-rows-2">
          {features.map((feature) => (
            <BentoCard key={feature.name} {...feature} />
          ))}
        </BentoGrid>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 text-center p-12 rounded-3xl bg-gradient-to-b from-white/5 to-transparent border border-white/10"
        >
          <h3 className="text-2xl font-bold mb-4">Ready to start?</h3>
          <p className="text-white/60 mb-8">Join the pilot program and see appointments flow in by this time next week.</p>
          <RainbowButton>
            Apply For Pilot
          </RainbowButton>
        </motion.div>
      </section>
    </div>
  );
}
