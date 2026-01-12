import { ShaderAnimation } from "@/components/ui/shader-animation";
import { RainbowButton } from "@/components/ui/rainbow-borders-button";
import { LogoCloud } from "@/components/ui/logo-cloud";
import { Button } from "@/components/ui/button";
import { AnimeNavBar } from "@/components/ui/anime-navbar";
import { Home as HomeIcon, FileText, CreditCard, Info, X, Check, BarChart3 as BarChart, PhoneIncoming, Play, ExternalLink, Pause, Send } from "lucide-react";
import { Feature } from "@/components/ui/feature-section-with-bento-grid";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { AIVoiceInput } from "@/components/ui/ai-voice-input";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";

const navItems = [
  { name: "Home", url: "#home", icon: HomeIcon },
  { name: "Comparison", url: "#comparison", icon: BarChart },
  { name: "How It Works", url: "#how-it-works", icon: FileText },
  { name: "Pricing", url: "#", icon: CreditCard },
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

const comparisonData = [
  { feature: "Direct Cost", human: "$4,000–$6,000/mo (Salary + Taxes)", ai: "A fraction of a salary (No payroll tax/overhead)" },
  { feature: "Operational ROI", human: "1x Work for 1x Pay", ai: "10x Work for 0.1x the Cost" },
  { feature: "Speed to Lead", human: "5–60 Minutes (Leads go cold)", ai: "< 6 Seconds (While the lead is on your site)" },
  { feature: "Lead Penetration", human: "2–3 follow-up attempts avg.", ai: "Infinite & Relentless (Until they opt-out or book)" },
  { feature: "Production Capacity", human: "30–50 calls/day (Max capacity)", ai: "5,000+ calls/day (Total market saturation)" },
  { feature: "Availability", human: "9–5 (Misses 60% of evening leads)", ai: "24/7/365 (Own the \"After-Hours\" market)" },
  { feature: "Reliability", human: "Quits, gets sick, needs \"motivation\"", ai: "Zero Turnover. Permanent digital asset." },
  { feature: "Emotional Intelligence", human: "Varies by mood and \"burnout\"", ai: "Perfect Tonality & empathy every single time." },
  { feature: "Data Integrity", human: "Manual, messy CRM notes", ai: "Instant Deep-Sync (Full transcripts & summaries)" },
  { feature: "Scalability", human: "2-month hiring & training lag", ai: "Instant. Deploy 100 agents in 60 seconds." },
];

export default function Home() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "" });

  const openCal = () => {
    window.open('https://cal.com/hamza-basal-v1hqkl/15min', '_blank');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://connect.pabbly.com/workflow/sendwebhookdata/IjU3NjcwNTZjMDYzNjA0MzQ1MjZhNTUzMDUxMzQi_pc", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast({
          title: "Success",
          description: "Your sample call request has been sent!",
        });
        setFormData({ name: "", email: "" });
      } else {
        throw new Error("Failed to send");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
          <div className="flex flex-col items-center gap-2">
            <RainbowButton onClick={openCal}>
              Apply for our Pilot program
            </RainbowButton>
            <span className="text-xs font-bold text-teal-400 uppercase tracking-widest animate-pulse">Its free.</span>
          </div>
          <Button 
            variant="outline" 
            size="lg" 
            className="min-w-[180px] h-12 rounded-xl bg-white/10 border-white/20 hover:bg-white/20 text-white font-bold backdrop-blur-sm transition-all"
            onClick={openCal}
          >
            Talk to an Expert
          </Button>
        </div>

        <div className="w-full max-w-5xl px-4">
          <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-white/50 mb-6">
            Trusted By teams at
          </p>
          <LogoCloud logos={partners} className="max-w-4xl mx-auto" />
        </div>
      </section>

      {/* Get Sample Call Section */}
      <section className="relative z-10 py-20 px-6 border-y border-white/5 bg-white/2 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-4 bg-teal-400/10 text-teal-400 border-teal-400/20">Sample Call</Badge>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">Get a Sample Call</h2>
          <p className="text-white/60 mb-10 max-w-xl mx-auto">Enter your details below and we'll send a personalized sample AI call directly to your inbox.</p>
          
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
            <Input 
              placeholder="Your Name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="h-12 bg-white/5 border-white/10 rounded-xl text-white placeholder:text-white/30 focus-visible:ring-teal-400"
            />
            <Input 
              type="email"
              placeholder="Your Email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="h-12 bg-white/5 border-white/10 rounded-xl text-white placeholder:text-white/30 focus-visible:ring-teal-400"
            />
            <Button 
              type="submit"
              disabled={isSubmitting}
              className="bg-teal-400 hover:bg-teal-500 text-black font-bold h-12 px-8 rounded-xl flex items-center gap-2 transition-all w-full md:w-auto shrink-0"
            >
              {isSubmitting ? "Sending..." : (
                <>
                  <Send className="w-4 h-4" />
                  Get Sample
                </>
              )}
            </Button>
          </form>
        </div>
      </section>

      {/* Comparison Section */}
      <section id="comparison" className="relative z-10">
        <ContainerScroll
          titleComponent={
            <div className="flex flex-col gap-4">
              <h2 className="text-4xl md:text-7xl font-black tracking-tighter text-white">
                Human ISA vs <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-purple-400">
                  BlackSync AI
                </span>
              </h2>
              <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10">
                Stop overpaying for human limitations. Own a permanent digital asset that never sleeps.
              </p>
            </div>
          }
        >
          <div className="w-full h-full overflow-auto bg-zinc-900 p-4 md:p-8">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 px-2 text-white/50 font-medium uppercase tracking-wider text-sm">Feature</th>
                  <th className="text-left py-4 px-2 text-red-400 font-bold uppercase tracking-wider text-sm">Human ISA ❌</th>
                  <th className="text-left py-4 px-2 text-teal-400 font-bold uppercase tracking-wider text-sm">BlackSync AI ✅</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                    <td className="py-4 px-2 font-bold text-white text-sm md:text-base">{row.feature}</td>
                    <td className="py-4 px-2 text-white/60 text-xs md:text-sm">{row.human}</td>
                    <td className="py-4 px-2 text-white font-semibold text-xs md:text-sm bg-teal-400/5 group-hover:bg-teal-400/10 transition-colors">
                      {row.ai}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ContainerScroll>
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
          <RainbowButton onClick={openCal}>
            Apply for our Pilot program
          </RainbowButton>
        </motion.div>
      </section>
    </div>
  );
}

function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase border", className)}>
      {children}
    </span>
  );
}
