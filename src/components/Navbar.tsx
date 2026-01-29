import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
const navLinks = [{
  label: "Services",
  href: "#services"
}, {
  label: "Systems",
  href: "#systems"
}, {
  label: "Showcase",
  href: "#showcase"
}, {
  label: "About",
  href: "#about"
}];
const CALENDLY_URL = "https://calendly.com"; // Replace with actual Calendly link

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    element?.scrollIntoView({
      behavior: "smooth"
    });
  };
  return <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-background/95 backdrop-blur-md border-b border-border shadow-lg" : "bg-transparent"}`}>
      <div className="container mx-auto px-4 lg:px-8">
        <nav className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="text-xl lg:text-2xl font-bold text-foreground hover:text-primary transition-colors">Kev'nCreates<span className="text-primary">.</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => <button key={link.label} onClick={() => handleNavClick(link.href)} className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium">
                {link.label}
              </button>)}
            <Button asChild size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                Book a Free Audit
              </a>
            </Button>
          </div>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-border">
              <div className="flex flex-col gap-6 mt-8">
                {navLinks.map(link => <button key={link.label} onClick={() => handleNavClick(link.href)} className="text-lg text-muted-foreground hover:text-foreground transition-colors text-left">
                    {link.label}
                  </button>)}
                <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold mt-4">
                  <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                    Book a Free Audit
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </nav>
      </div>
    </header>;
};
export default Navbar;