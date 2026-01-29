import { CheckCircle, Zap, Target, Users, Clock, Star, Award } from "lucide-react";
import kevinProfile from "@/assets/kevin-profile.png";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const stats = [
  { icon: Target, value: "50+", label: "Automations Built" },
  { icon: Users, value: "200K+", label: "Leads Captured" },
  { icon: Clock, value: "95%", label: "Time Saved" },
  { icon: Star, value: "5★", label: "Client Rating" },
];

const expertise = [
  "CRM & Pipeline Optimization",
  "Marketing Automation",
  "AI-Powered Workflows",
  "Funnel Development",
  "Email & SMS Campaigns",
  "Lead Qualification Systems",
<<<<<<< HEAD
  "n8n Integrations",
=======
>>>>>>> 8c795cb65e706544dc7f37d26e1f49e65e8bb56d
];

const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section 
      id="about" 
      className="py-24 lg:py-32 relative bg-background"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Side - Photo & Stats */}
          <div className={`space-y-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            {/* Profile Photo Area */}
            <div className="relative">
              {/* Photo Container */}
              <div className="relative w-full max-w-md">
                {/* Profile Image */}
                <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-secondary via-card to-secondary overflow-hidden border border-border relative">
                  <img 
                    src={kevinProfile} 
                    alt="Kevin - Go High Level Specialist" 
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* 100% GHL Focused Badge */}
                <div className="absolute top-4 right-4 flex items-center gap-2 bg-card/90 backdrop-blur-sm border border-border rounded-lg px-3 py-2">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground">100%</p>
                    <p className="text-xs text-muted-foreground">GHL Focused</p>
                  </div>
                </div>

                {/* Name Card */}
                <div className="absolute bottom-0 left-0 right-0 mx-4 mb-4 bg-card/90 backdrop-blur-sm border border-border rounded-xl p-4">
                  <h3 className="text-xl font-bold text-foreground">Kevin</h3>
                  <p className="text-primary text-sm font-medium">Go High Level Specialist</p>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 max-w-md">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-3 p-4 rounded-xl bg-card/50 border border-border"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Content */}
          <div className={`lg:pt-4 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            {/* Section Label */}
            <p className="text-primary font-semibold tracking-wider text-sm mb-4">ABOUT ME</p>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Turning Manual Chaos Into{" "}
              <span className="text-gradient">Automated Success</span>
            </h2>

            {/* Bio Paragraphs */}
            <div className="space-y-4 text-muted-foreground text-base lg:text-lg leading-relaxed mb-8">
              <p>
                I'm Kevin, a Go High Level Specialist focused on building automated CRM systems that help businesses capture, nurture, and convert leads without manual work.
              </p>
              <p>
<<<<<<< HEAD
                I specialize in funnels, workflows, email & SMS automation, AI systems, and CRM
                optimization — built on Go High Level with powerful n8n automations.
=======
                I specialize in funnels, workflows, email & SMS automation, AI systems, and CRM optimization — all inside Go High Level.
>>>>>>> 8c795cb65e706544dc7f37d26e1f49e65e8bb56d
              </p>
            </div>

            {/* Core Expertise */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-foreground mb-4">Core Expertise</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {expertise.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-foreground text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certified Badge */}
            <div className="inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 border border-primary/20">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <Award className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Go High Level Expert</p>
                <p className="text-sm text-primary">Certified Specialist</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
