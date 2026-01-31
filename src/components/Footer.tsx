import { Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className="text-muted-foreground text-sm">
            © {currentYear} Kev&apos;nCreates. All rights reserved.
          </p>

          {/* Email Link */}
          <a
            href="mailto:kevincreates13@gmail.com"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
          >
            <Mail className="w-4 h-4" />
            kevincreates13@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
