import { Mail, Globe } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/50 border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Wellnex Systems
            </h3>
            <p className="text-muted-foreground">Empowering Wellness Through Technology</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 items-center">
            <a 
              href="mailto:info@wellnexsystems.com" 
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-smooth"
            >
              <Mail className="w-5 h-5" />
              <span>info@wellnexsystems.com</span>
            </a>
            <a 
              href="https://www.wellnexsystems.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-smooth"
            >
              <Globe className="w-5 h-5" />
              <span>www.wellnexsystems.com</span>
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Wellnex Systems. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
