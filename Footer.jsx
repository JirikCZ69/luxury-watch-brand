import React from 'react';
import { Clock, Mail, Phone, MapPin } from 'lucide-react';

const Footer = ({ currentLang }) => {
  const translations = {
    en: {
      slogan: 'Precision in Motion',
      description: 'Expert watch repair and carefully curated vintage timepieces.',
      quickLinks: 'Quick Links',
      home: 'Home',
      about: 'About',
      collection: 'Vintage Collection',
      services: 'Services',
      contact: 'Contact',
      contactInfo: 'Contact Info',
      address: 'Prague, Czech Republic',
      hours: 'Mon-Fri: 9:00 AM - 6:00 PM',
      rights: 'All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service'
    },
    cs: {
      slogan: 'Precision in Motion',
      description: 'Odborné opravy hodinek a pečlivě vybrané vintage hodinky.',
      quickLinks: 'Rychlé odkazy',
      home: 'Domů',
      about: 'O nás',
      collection: 'Vintage kolekce',
      services: 'Služby',
      contact: 'Kontakt',
      contactInfo: 'Kontaktní informace',
      address: 'Praha, Česká republika',
      hours: 'Po-Pá: 9:00 - 18:00',
      rights: 'Všechna práva vyhrazena.',
      privacy: 'Zásady ochrany osobních údajů',
      terms: 'Podmínky služby'
    }
  };

  const t = translations[currentLang];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { label: t.home, id: 'home' },
    { label: t.about, id: 'about' },
    { label: t.collection, id: 'collection' },
    { label: t.services, id: 'services' },
    { label: t.contact, id: 'contact' }
  ];

  const contactInfo = [
    {
      icon: <Mail className="h-4 w-4" />,
      text: 'info@aurivon.com',
      link: 'mailto:info@aurivon.com'
    },
    {
      icon: <Phone className="h-4 w-4" />,
      text: '+420 123 456 789',
      link: 'tel:+420123456789'
    },
    {
      icon: <MapPin className="h-4 w-4" />,
      text: t.address,
      link: null
    },
    {
      icon: <Clock className="h-4 w-4" />,
      text: t.hours,
      link: null
    }
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center justify-center space-x-2">
              <Clock className="h-6 w-6 text-primary" />
              <div>
                <h3 className="text-xl font-serif font-bold text-foreground">Aurivon</h3>
                <p className="text-xs text-muted-foreground">{t.slogan}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t.description}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">{t.quickLinks}</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">{t.contactInfo}</h4>
            <ul className="space-y-3">
              {contactInfo.map((info, index) => (
                <li key={index} className="flex items-center justify-center space-x-3">
                  <span className="text-primary">{info.icon}</span>
                  {info.link ? (
                    <a 
                      href={info.link}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {info.text}
                    </a>
                  ) : (
                    <span className="text-sm text-muted-foreground">{info.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter/Additional Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Aurivon</h4>
            <p className="text-sm text-muted-foreground">
              {currentLang === 'en' 
                ? 'Preserving the art of timekeeping through expert craftsmanship and passion for horology.'
                : 'Zachování umění měření času prostřednictvím odborného řemesla a vášně pro hodinářství.'
              }
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-center">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Aurivon. {t.rights}
            </p>
            <div className="flex space-x-6">
              <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t.privacy}
              </button>
              <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t.terms}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

