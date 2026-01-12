import { ShaderAnimation } from "@/components/ui/shader-animation";
import { RainbowButton } from "@/components/ui/rainbow-borders-button";
import { LogoCloud } from "@/components/ui/logo-cloud";
import { Button } from "@/components/ui/button";
import { AnimeNavBar } from "@/components/ui/anime-navbar";
import { Home as HomeIcon, FileText, CreditCard, Info, CheckCircle2, Zap, Bot, Rocket } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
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

const steps = [
  {
    day: "Days 1-2",
    title: "Connect & Configure",
    description: "We integrate your entire tech stack. No manual work required.",
    icon: Zap,
    color: "from-teal-500 to-emerald-500",
    items: ["CRM Integration", "Lead Source Sync", "Calendar Hookup", "AI Phone Setup"]
  },
  {
    day: "Days 2-3",
    title: "Train Your AI Agents",
    description: "Custom AI trained on your specific scripts, brand voice, and market.",
    icon: Bot,
    color: "from-blue-500 to-purple-500",
    items: ["Buyer Specialist", "Seller Agent", "FSBO Expert", "Expired Specialist"]
  },
  {
    day: "Days 3-7+",
    title: "Launch & Scale",
    description: "Go live. Appointments start flowing directly to your calendar.",
    icon: Rocket,
    color: "from-purple-500 to-pink-500",
    items: ["Pilot Launch", "Performance Audit", "Full Scale (1k+ calls/day)", "CRM Auto-Sync"]
  }
];

export default function Home() {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full bg-black text-white scroll-smooth">
      <AnimeNavBar items={navItems} />
      
      <div className="fixed inset-0 z-0 opacity-40">
        <ShaderAnimation />
      </div>
      
      {/* Hero Section */}
      <section id="home" className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center p-4 pt-32">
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
      <section id="how-it-works" className="relative z-10 max-w-5xl mx-auto px-6 py-32">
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

        <div className="grid gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white/5 border-white/10 backdrop-blur-md overflow-hidden hover:border-white/20 transition-colors">
                <CardContent className="p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shrink-0 shadow-lg`}>
                    <step.icon className="w-10 h-10 text-white" />
                  </div>
                  
                  <div className="flex-1 text-center md:text-left">
                    <div className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs font-bold uppercase tracking-widest mb-4">
                      {step.day}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-4">{step.title}</h3>
                    <p className="text-white/60 mb-6 text-lg">{step.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4">
                      {step.items.map(item => (
                        <div key={item} className="flex items-center gap-2 text-sm text-white/80">
                          <CheckCircle2 className="w-4 h-4 text-teal-400" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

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
