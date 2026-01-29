import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
<<<<<<< HEAD
const CALENDLY_URL = "https://calendly.com/kevf317";
=======
const CALENDLY_URL = "https://calendly.com"; // Replace with actual Calendly link
>>>>>>> 8c795cb65e706544dc7f37d26e1f49e65e8bb56d

const HeroSection = () => {
  const scrollToSystems = () => {
    const element = document.querySelector("#systems");
    element?.scrollIntoView({
      behavior: "smooth"
    });
  };
  return <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/15 rounded-full blur-3xl animate-glow-pulse delay-1000" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
                              linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
        backgroundSize: "50px 50px"
      }} />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Available for New Projects </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-fade-in opacity-0" style={{
          animationDelay: "0.2s"
        }}>
            Go High Level
            <span className="block text-gradient">Specialist</span>
          </h1>

          {/* Subheadline */}
<<<<<<< HEAD
          <p
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in opacity-0"
            style={{
              animationDelay: "0.4s",
            }}
          >
            Building automated CRM systems, funnels, and AI workflows that turn leads into paying
            clients — powered by Go High Level and n8n.
=======
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in opacity-0" style={{
          animationDelay: "0.4s"
        }}>
            Building automated CRM systems, funnels, and AI workflows that turn leads into paying clients — all inside Go High Level.
>>>>>>> 8c795cb65e706544dc7f37d26e1f49e65e8bb56d
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in opacity-0" style={{
          animationDelay: "0.6s"
        }}>
            <Button onClick={scrollToSystems} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg glow-primary transition-all hover:scale-105">
              View My Systems
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button asChild variant="outline" size="lg" className="border-border hover:bg-secondary/50 px-8 py-6 text-lg transition-all hover:scale-105">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                Book a Free Automation Audit
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>;
};
export default HeroSection;