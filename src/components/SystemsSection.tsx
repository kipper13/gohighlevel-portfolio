import { 
  Target, 
  GitBranch, 
  Calendar, 
  Phone, 
  Bot, 
  MessageSquare, 
  UserCheck, 
  RotateCcw 
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const systems = [
  { icon: Target, label: "Lead Capture & Funnel Systems" },
  { icon: GitBranch, label: "CRM Pipelines & Sales Stages" },
  { icon: Calendar, label: "Appointment Booking Systems" },
  { icon: Phone, label: "Missed Call Text Back Automation" },
  { icon: Bot, label: "AI Lead Qualification Workflows" },
  { icon: MessageSquare, label: "Email & SMS Nurture Campaigns" },
  { icon: UserCheck, label: "Client Onboarding Automations" },
  { icon: RotateCcw, label: "Reactivation & Win-Back Campaigns" },
];

const SystemsSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section 
      id="systems" 
      className="py-24 lg:py-32 relative bg-secondary/20"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Systems I Build Inside <span className="text-gradient">Go High Level</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive automation systems designed to run your business on autopilot.
          </p>
        </div>

        {/* Systems Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {systems.map((system, index) => (
            <div
              key={system.label}
              className={`group flex items-center gap-4 p-5 rounded-xl bg-card/30 border border-border hover:border-primary/50 hover:bg-card/50 transition-all duration-500 cursor-default ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                <system.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="text-foreground font-medium text-sm lg:text-base">
                {system.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SystemsSection;
