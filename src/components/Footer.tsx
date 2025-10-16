import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram,
  BookOpen,
  Shield,
  Users,
  ExternalLink,
  AlertCircle
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";

const Footer = () => {
  const { t } = useLanguage();
  
  const handleLinkClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: t('nav_constitution'), href: "/constitution" },
    { name: t('nav_legal_aid'), href: "/legal-aid" },
    { name: t('nav_about'), href: "/about" }
  ];

  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand Section */}
          <div>
            <Link to="/" onClick={handleLinkClick} className="flex items-center space-x-2 mb-6">
              <span className="text-2xl font-bold">ZimRights Navigator</span>
            </Link>
            <div className="text-white/80 mb-6 leading-relaxed space-y-1">
              <p className="font-semibold text-white">{t('footer_contact_us')}</p>
              <p>14 Deary Avenue, Belgravia</p>
              <p>Harare, Zimbabwe</p>
              <p>info@zlhr.org.zw</p>
              <p>+263 24 270 5898</p>
            </div>
            <div className="flex space-x-3">
              <Button variant="floating" size="icon" asChild>
                <a href="https://facebook.com/ZLHR" target="_blank" rel="noopener noreferrer">
                  <Facebook className="w-4 h-4" />
                </a>
              </Button>
              <Button variant="floating" size="icon" asChild>
                <a href="https://twitter.com/ZLHRLawyers" target="_blank" rel="noopener noreferrer">
                  <Twitter className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6 flex items-center justify-center md:justify-start">
              <Shield className="w-5 h-5 mr-2" />
              {t('footer_quick_links')}
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    onClick={handleLinkClick}
                    className="text-white/80 hover:text-white transition-smooth hover:translate-x-1 inline-block font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Emergency Legal Aid */}
          <div>
            <Alert className="bg-accent/20 border-accent/40 backdrop-blur-sm">
              <AlertCircle className="h-5 w-5 text-accent mx-auto" />
              <AlertDescription className="text-white text-center">
                <p className="font-semibold mb-2">{t('footer_emergency_legal')}</p>
                <p className="text-sm text-white/80 mb-3">
                  {t('footer_emergency_desc')}
                </p>
                <Button 
                  variant="default" 
                  size="sm" 
                  asChild
                  className="w-full"
                >
                  <Link to="/emergency" onClick={handleLinkClick}>
                    <Phone className="w-4 h-4 mr-2" />
                    {t('footer_emergency_button')}
                  </Link>
                </Button>
              </AlertDescription>
            </Alert>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="text-white/70 text-sm text-center">
            © 2025 {t('footer_copyright')}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;