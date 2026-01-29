import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

<<<<<<< HEAD
const CALENDLY_URL = "https://calendly.com/kevf317";
=======
const CALENDLY_URL = "https://calendly.com"; // Replace with actual Calendly link
>>>>>>> 8c795cb65e706544dc7f37d26e1f49e65e8bb56d

const CTASection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section 
      className="py-24 lg:py-32 relative overflow-hidden"
      ref={ref as React.RefObject<HTMLElement>}
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className={`max-w-3xl mx-auto text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'}`}>
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 mb-8">
            <Zap className="w-8 h-8 text-primary" />
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Ready to <span className="text-gradient">Automate</span> Your Business?
          </h2>

          {/* Supporting Text */}
          <p className="text-lg sm:text-xl text-muted-foreground mb-10 leading-relaxed">
            Let's build a Go High Level system that works 24/7 for your business. Book a free audit to discover what's possible.
          </p>

          {/* CTA Button */}
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-10 py-7 text-lg glow-primary transition-all hover:scale-105"
          >
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              Book a Free Automation Audit
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
