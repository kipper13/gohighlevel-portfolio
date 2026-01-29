import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
<<<<<<< HEAD
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ExternalLink, Users, CalendarCheck, Mail, Bot, Zap } from "lucide-react";
=======
import { ExternalLink, Users, CalendarCheck, Mail, Bot } from "lucide-react";
>>>>>>> 8c795cb65e706544dc7f37d26e1f49e65e8bb56d
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const showcaseItems = [
  {
    icon: Users,
    title: "Lead Generation Funnel",
    description: "Multi-step funnel that captures leads, qualifies them, and books appointments automatically.",
    preview: "Lead capture → Qualification → Booking",
  },
  {
    icon: CalendarCheck,
    title: "Appointment Booking System",
    description: "Seamless scheduling with automated reminders, confirmations, and no-show follow-ups.",
    preview: "Calendar sync → Reminders → Follow-up",
  },
  {
    icon: Mail,
    title: "Email & SMS Templates",
    description: "Proven templates for nurturing, onboarding, and reactivating your leads.",
    preview: "Nurture → Onboard → Reactivate",
  },
  {
    icon: Bot,
    title: "AI Workflow Demo",
    description: "AI-powered conversation flows that qualify leads and answer questions 24/7.",
    preview: "AI Chat → Qualify → Route",
  },
<<<<<<< HEAD
  {
    icon: Zap,
    title: "n8n Integrations",
    description: "Connecting Go High Level with the rest of your tech stack using n8n automations.",
    preview: "Go High Level ↔ Apps & Tools",
  },
];

const leadFunnels = [
  {
    name: "Local Service Lead Funnel",
    description: "Simple lead capture funnel optimized for local service businesses.",
    url: "https://example.com/local-service-funnel",
  },
  {
    name: "Appointment Booking Funnel",
    description:
      "Multi-step funnel that qualifies leads and books appointments automatically.",
    url: "https://example.com/appointment-booking-funnel",
  },
  {
    name: "High-Ticket Consultation Funnel",
    description: "Application-based funnel designed for high-ticket services.",
    url: "https://example.com/high-ticket-consultation-funnel",
  },
  {
    name: "Webinar / Offer Funnel",
    description: "Registration funnel with automated follow-ups and reminders.",
    url: "https://example.com/webinar-offer-funnel",
  },
];

const bookingSystems = [
  {
    name: "Standard Appointment Booking System",
    description: "Calendar booking with automated confirmations and reminders.",
    url: "https://example.com/standard-appointment-booking",
  },
  {
    name: "No-Show Prevention System",
    description:
      "SMS and email reminders with automated follow-ups for missed appointments.",
    url: "https://example.com/no-show-prevention-system",
  },
  {
    name: "Team / Multi-Calendar Booking System",
    description: "Round-robin or rule-based assignment for teams and sales reps.",
    url: "https://example.com/team-multi-calendar-booking",
  },
  {
    name: "Rebooking & Follow-Up System",
    description:
      "Post-appointment follow-ups, rebooking links, and review requests.",
    url: "https://example.com/rebooking-follow-up-system",
  },
];

const emailSmsSequences = [
  {
    name: "Lead Nurture Sequence",
    description:
      "Email and SMS sequence designed to warm cold leads and drive conversions.",
    url: "https://example.com/lead-nurture-sequence",
  },
  {
    name: "Appointment Confirmation & Reminder",
    description:
      "Automated confirmations and reminders to reduce no-shows.",
    url: "https://example.com/appointment-confirmation-reminder",
  },
  {
    name: "Client Onboarding Sequence",
    description:
      "Welcome and onboarding messages to guide new clients.",
    url: "https://example.com/client-onboarding-sequence",
  },
  {
    name: "No-Show Follow-Up Sequence",
    description:
      "Follow-ups for missed appointments with rebooking links.",
    url: "https://example.com/no-show-follow-up-sequence",
  },
  {
    name: "Reactivation / Win-Back Campaign",
    description:
      "Time-based reactivation sequence for old or inactive leads.",
    url: "https://example.com/reactivation-win-back-campaign",
  },
];

const aiWorkflows = [
  {
    name: "AI Lead Qualification Chat",
    description:
      "AI chat that qualifies leads, applies tags, and routes them automatically.",
    url: "https://example.com/ai-lead-qualification-chat",
  },
  {
    name: "AI FAQ / Sales Assistant",
    description:
      "AI assistant that answers questions and routes high-intent leads to booking.",
    url: "https://example.com/ai-faq-sales-assistant",
  },
  {
    name: "AI Appointment Pre-Screener",
    description:
      "Pre-qualifies leads before showing the booking calendar.",
    url: "https://example.com/ai-appointment-pre-screener",
  },
  {
    name: "AI Internal Routing Assistant",
    description:
      "Analyzes new leads and assigns owners, tasks, and notifications automatically.",
    url: "https://example.com/ai-internal-routing-assistant",
  },
];

const n8nWorkflows = [
  {
    name: "GHL → Google Sheets Lead Sync",
    description: "Automatically pushes new Go High Level leads into a Google Sheets master list.",
    url: "https://example.com/n8n-ghl-google-sheets",
  },
  {
    name: "Instant Slack Lead Alerts",
    description: "Sends Slack notifications to your sales channel whenever a qualified lead comes in.",
    url: "https://example.com/n8n-slack-lead-alerts",
  },
  {
    name: "Multi-Platform Review Request",
    description: "Triggers review requests via email/SMS and posts links to Google and Facebook.",
    url: "https://example.com/n8n-review-request-workflow",
  },
  {
    name: "CRM Backup & Reporting",
    description: "Nightly export of key CRM data to a data warehouse or spreadsheet for reporting.",
    url: "https://example.com/n8n-crm-backup-reporting",
  },
=======
>>>>>>> 8c795cb65e706544dc7f37d26e1f49e65e8bb56d
];

const ShowcaseSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section 
      id="showcase" 
      className="py-24 lg:py-32 relative"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-primary font-semibold tracking-widest uppercase text-sm mb-4 block">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            Funnel & Automation Showcase
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real examples of systems I build for businesses just like yours.
          </p>
        </div>

        {/* Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
<<<<<<< HEAD
          {showcaseItems.map((item, index) => {
            const card = (
              <Card
                key={item.title}
                className={`bg-card/50 border-border hover:border-primary/60 transition-all duration-500 overflow-hidden group cursor-pointer hover:-translate-y-2 hover:shadow-[0_20px_50px_-15px_hsl(var(--primary)/0.3)] relative ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Glow overlay on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />

                {/* Preview Area */}
                <div className="h-40 bg-gradient-to-br from-primary/10 via-secondary/20 to-accent/10 flex items-center justify-center border-b border-border relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.1)_0%,transparent_70%)] group-hover:bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.25)_0%,transparent_70%)] transition-all duration-500" />

                  {/* Animated pulse ring */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full border border-primary/20 group-hover:border-primary/40 group-hover:scale-150 transition-all duration-700 opacity-0 group-hover:opacity-100" />
                  </div>

                  <div className="flex items-center gap-2 text-muted-foreground group-hover:text-foreground text-sm font-mono bg-background/50 group-hover:bg-background/70 px-4 py-2 rounded-full backdrop-blur-sm transition-all duration-300 relative z-10">
                    {item.preview}
                  </div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0 translate-x-2">
                    <ExternalLink className="w-5 h-5 text-primary" />
                  </div>
                </div>

                <CardHeader className="relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_20px_hsl(var(--primary)/0.3)]">
                      <item.icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <CardTitle className="text-lg text-foreground group-hover:text-primary transition-colors duration-300">
                      {item.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="relative z-10">
                  <CardDescription className="text-muted-foreground text-base leading-relaxed group-hover:text-muted-foreground/90 transition-colors duration-300">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );

            if (item.title === "Lead Generation Funnel") {
              return (
                <Dialog key={item.title}>
                  <DialogTrigger asChild>{card}</DialogTrigger>
                  <DialogContent className="sm:max-w-2xl border-primary/30 bg-gradient-to-br from-background via-background to-background/95">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-bold">
                        Lead Generation Funnel Designs
                      </DialogTitle>
                      <DialogDescription className="text-base">
                        Sample funnels built inside Go High Level (demo previews).
                      </DialogDescription>
                    </DialogHeader>

                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      {leadFunnels.map((funnel) => (
                        <div
                          key={funnel.name}
                          className="rounded-lg border border-border/70 bg-card/70 p-4 flex flex-col justify-between gap-3"
                        >
                          <div>
                            <h3 className="text-sm font-semibold text-foreground mb-1">
                              {funnel.name}
                            </h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              {funnel.description}
                            </p>
                          </div>
                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="justify-between text-xs"
                          >
                            <a
                              href={funnel.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              View Funnel
                              <ExternalLink className="ml-2 h-3 w-3" />
                            </a>
                          </Button>
                        </div>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              );
            }

            if (item.title === "Appointment Booking System") {
              return (
                <Dialog key={item.title}>
                  <DialogTrigger asChild>{card}</DialogTrigger>
                  <DialogContent className="sm:max-w-2xl border-primary/30 bg-gradient-to-br from-background via-background to-background/95">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-bold">
                        Appointment Booking Automation Systems
                      </DialogTitle>
                      <DialogDescription className="text-base">
                        Booking systems built inside Go High Level to reduce no-shows and increase
                        show-up rates.
                      </DialogDescription>
                    </DialogHeader>

                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      {bookingSystems.map((system) => (
                        <div
                          key={system.name}
                          className="rounded-lg border border-border/70 bg-card/70 p-4 flex flex-col justify-between gap-3"
                        >
                          <div>
                            <h3 className="text-sm font-semibold text-foreground mb-1">
                              {system.name}
                            </h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              {system.description}
                            </p>
                          </div>
                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="justify-between text-xs"
                          >
                            <a
                              href={system.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              View System
                              <ExternalLink className="ml-2 h-3 w-3" />
                            </a>
                          </Button>
                        </div>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              );
            }

            if (item.title === "Email & SMS Templates") {
              return (
                <Dialog key={item.title}>
                  <DialogTrigger asChild>{card}</DialogTrigger>
                  <DialogContent className="sm:max-w-2xl border-primary/30 bg-gradient-to-br from-background via-background to-background/95">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-bold">
                        Email &amp; SMS Automation Sequences
                      </DialogTitle>
                      <DialogDescription className="text-base">
                        Proven communication sequences built inside Go High Level.
                      </DialogDescription>
                    </DialogHeader>

                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      {emailSmsSequences.map((sequence) => (
                        <div
                          key={sequence.name}
                          className="rounded-lg border border-border/70 bg-card/70 p-4 flex flex-col justify-between gap-3"
                        >
                          <div>
                            <h3 className="text-sm font-semibold text-foreground mb-1">
                              {sequence.name}
                            </h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              {sequence.description}
                            </p>
                          </div>
                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="justify-between text-xs"
                          >
                            <a
                              href={sequence.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              View Sample
                              <ExternalLink className="ml-2 h-3 w-3" />
                            </a>
                          </Button>
                        </div>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              );
            }

            if (item.title === "AI Workflow Demo") {
              return (
                <Dialog key={item.title}>
                  <DialogTrigger asChild>{card}</DialogTrigger>
                  <DialogContent className="sm:max-w-2xl border-primary/30 bg-gradient-to-br from-background via-background to-background/95">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-bold">
                        AI-Powered Automation Workflows
                      </DialogTitle>
                      <DialogDescription className="text-base">
                        AI conversation and routing systems built inside Go High Level.
                      </DialogDescription>
                    </DialogHeader>

                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      {aiWorkflows.map((workflow) => (
                        <div
                          key={workflow.name}
                          className="rounded-lg border border-border/70 bg-card/70 p-4 flex flex-col justify-between gap-3"
                        >
                          <div>
                            <h3 className="text-sm font-semibold text-foreground mb-1">
                              {workflow.name}
                            </h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              {workflow.description}
                            </p>
                          </div>
                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="justify-between text-xs"
                          >
                            <a
                              href={workflow.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              View Workflow
                              <ExternalLink className="ml-2 h-3 w-3" />
                            </a>
                          </Button>
                        </div>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              );
            }

            if (item.title === "n8n Integrations") {
              return (
                <Dialog key={item.title}>
                  <DialogTrigger asChild>{card}</DialogTrigger>
                  <DialogContent className="sm:max-w-2xl border-primary/30 bg-gradient-to-br from-background via-background to-background/95">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-bold">
                        n8n Automation Workflows
                      </DialogTitle>
                      <DialogDescription className="text-base">
                        Real-world n8n workflows that extend Go High Level into the rest of your tech stack.
                      </DialogDescription>
                    </DialogHeader>

                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      {n8nWorkflows.map((workflow) => (
                        <div
                          key={workflow.name}
                          className="rounded-lg border border-border/70 bg-card/70 p-4 flex flex-col justify-between gap-3"
                        >
                          <div>
                            <h3 className="text-sm font-semibold text-foreground mb-1">
                              {workflow.name}
                            </h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              {workflow.description}
                            </p>
                          </div>
                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="justify-between text-xs"
                          >
                            <a
                              href={workflow.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              View Workflow
                              <ExternalLink className="ml-2 h-3 w-3" />
                            </a>
                          </Button>
                        </div>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              );
            }

            return card;
          })}
=======
          {showcaseItems.map((item, index) => (
            <Card
              key={item.title}
              className={`bg-card/50 border-border hover:border-primary/60 transition-all duration-500 overflow-hidden group cursor-pointer hover:-translate-y-2 hover:shadow-[0_20px_50px_-15px_hsl(var(--primary)/0.3)] relative ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Glow overlay on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
              
              {/* Preview Area */}
              <div className="h-40 bg-gradient-to-br from-primary/10 via-secondary/20 to-accent/10 flex items-center justify-center border-b border-border relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.1)_0%,transparent_70%)] group-hover:bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.25)_0%,transparent_70%)] transition-all duration-500" />
                
                {/* Animated pulse ring */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full border border-primary/20 group-hover:border-primary/40 group-hover:scale-150 transition-all duration-700 opacity-0 group-hover:opacity-100" />
                </div>
                
                <div className="flex items-center gap-2 text-muted-foreground group-hover:text-foreground text-sm font-mono bg-background/50 group-hover:bg-background/70 px-4 py-2 rounded-full backdrop-blur-sm transition-all duration-300 relative z-10">
                  {item.preview}
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0 translate-x-2">
                  <ExternalLink className="w-5 h-5 text-primary" />
                </div>
              </div>

              <CardHeader className="relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_20px_hsl(var(--primary)/0.3)]">
                    <item.icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <CardTitle className="text-lg text-foreground group-hover:text-primary transition-colors duration-300">{item.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <CardDescription className="text-muted-foreground text-base leading-relaxed group-hover:text-muted-foreground/90 transition-colors duration-300">
                  {item.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
>>>>>>> 8c795cb65e706544dc7f37d26e1f49e65e8bb56d
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
