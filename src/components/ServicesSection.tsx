import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings, Zap, Layout, Mail, Bot } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const services = [
  {
    icon: Settings,
    title: "CRM Setup & Optimization",
    description: "Custom pipelines, lead tracking, tagging, and sales stage automation.",
  },
  {
    icon: Zap,
    title: "Automation & Workflows",
    description: "Follow-ups, missed-call text back, appointment reminders, internal alerts.",
  },
  {
    icon: Layout,
    title: "Funnels & Landing Pages",
    description: "High-converting funnels built directly inside Go High Level.",
  },
  {
    icon: Mail,
    title: "Email & SMS Campaigns",
    description: "Nurture, onboarding, reactivation, and promotional campaigns.",
  },
  {
    icon: Bot,
    title: "AI Workflows",
    description: "AI-powered chat, lead qualification, and automated responses.",
  },
<<<<<<< HEAD
  {
    icon: Zap,
    title: "n8n Integrations",
    description:
      "Connect Go High Level with your favorite tools using custom n8n automations.",
  },
=======
>>>>>>> 8c795cb65e706544dc7f37d26e1f49e65e8bb56d
];

const ServicesSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section 
      id="services" 
      className="py-24 lg:py-32 relative"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Go High Level <span className="text-gradient">Services</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to automate your business and scale with confidence.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className={`bg-card/50 border-border hover:border-primary/50 transition-all duration-500 hover:-translate-y-1 group backdrop-blur-sm ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
