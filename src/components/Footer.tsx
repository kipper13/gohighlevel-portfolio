import { Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className="text-muted-foreground text-sm">
<<<<<<< HEAD
            © {currentYear} Kev&apos;nCreates. All rights reserved.
=======
            © {currentYear} Kevin. All rights reserved.
>>>>>>> 8c795cb65e706544dc7f37d26e1f49e65e8bb56d
          </p>

          {/* Email Link */}
          <a
<<<<<<< HEAD
            href="mailto:kevincreates13@gmail.com"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
          >
            <Mail className="w-4 h-4" />
            kevincreates13@gmail.com
=======
            href="mailto:hello@example.com"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
          >
            <Mail className="w-4 h-4" />
            hello@example.com
>>>>>>> 8c795cb65e706544dc7f37d26e1f49e65e8bb56d
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
