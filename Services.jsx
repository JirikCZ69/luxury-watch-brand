import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Wrench, RefreshCw, Sparkles, Shield, Mail, Phone } from 'lucide-react';

const Services = ({ currentLang }) => {
  const translations = {
    en: {
      title: 'Our Services',
      subtitle: 'Expert Watch Care & Restoration',
      repair: 'Watch Repair',
      repairDesc: 'Professional repair services for mechanical and automatic timepieces. From simple battery replacements to complex movement overhauls.',
      restoration: 'Vintage Restoration',
      restorationDesc: 'Complete restoration of vintage and antique watches, preserving original character while ensuring reliable functionality.',
      polishing: 'Polishing & Refinishing',
      polishingDesc: 'Expert case and bracelet polishing to restore your watch to its original luster without compromising its integrity.',
      authentication: 'Authentication',
      authenticationDesc: 'Professional authentication services to verify the authenticity and provenance of luxury and vintage timepieces.',
      cta: 'Contact me to repair your timepiece',
      ctaButton: 'Get Quote',
      features: 'Service Features',
      warranty: 'Warranty',
      warrantyDesc: '12-month warranty on all repair work',
      pickup: 'Pickup & Delivery',
      pickupDesc: 'Convenient pickup and delivery service available',
      consultation: 'Free Consultation',
      consultationDesc: 'Complimentary assessment and repair estimate',
      certified: 'Certified Technician',
      certifiedDesc: 'Factory-trained and certified watch technician'
    },
    cs: {
      title: 'Naše služby',
      subtitle: 'Odborná péče a restaurování hodinek',
      repair: 'Oprava hodinek',
      repairDesc: 'Profesionální opravy mechanických a automatických hodinek. Od jednoduchých výměn baterií po složité renovace strojků.',
      restoration: 'Vintage restaurování',
      restorationDesc: 'Kompletní restaurování vintage a antických hodinek, zachování původního charakteru při zajištění spolehlivé funkčnosti.',
      polishing: 'Leštění a renovace',
      polishingDesc: 'Odborné leštění pouzdra a náramku pro obnovení původního lesku bez kompromisů integrity.',
      authentication: 'Autentifikace',
      authenticationDesc: 'Profesionální služby autentifikace pro ověření pravosti a původu luxusních a vintage hodinek.',
      cta: 'Kontaktujte mě pro opravu vašich hodinek',
      ctaButton: 'Získat nabídku',
      features: 'Vlastnosti služeb',
      warranty: 'Záruka',
      warrantyDesc: '12měsíční záruka na všechny opravy',
      pickup: 'Vyzvednutí a doručení',
      pickupDesc: 'K dispozici pohodlné vyzvednutí a doručení',
      consultation: 'Bezplatná konzultace',
      consultationDesc: 'Bezplatné posouzení a odhad opravy',
      certified: 'Certifikovaný technik',
      certifiedDesc: 'Továrně vyškolený a certifikovaný hodinářský technik'
    }
  };

  const t = translations[currentLang];

  const services = [
    {
      icon: <Wrench className="h-12 w-12 text-primary" />,
      title: t.repair,
      description: t.repairDesc
    },
    {
      icon: <RefreshCw className="h-12 w-12 text-primary" />,
      title: t.restoration,
      description: t.restorationDesc
    },
    {
      icon: <Sparkles className="h-12 w-12 text-primary" />,
      title: t.polishing,
      description: t.polishingDesc
    },
    {
      icon: <Shield className="h-12 w-12 text-primary" />,
      title: t.authentication,
      description: t.authenticationDesc
    }
  ];

  const features = [
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: t.warranty,
      description: t.warrantyDesc
    },
    {
      icon: <Phone className="h-8 w-8 text-primary" />,
      title: t.pickup,
      description: t.pickupDesc
    },
    {
      icon: <Mail className="h-8 w-8 text-primary" />,
      title: t.consultation,
      description: t.consultationDesc
    },
    {
      icon: <Wrench className="h-8 w-8 text-primary" />,
      title: t.certified,
      description: t.certifiedDesc
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="services-section py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-primary font-medium">
            {t.subtitle}
          </p>
        </div>

        {/* Main Services */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
              <CardContent className="space-y-4">
                <div className="flex justify-center">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Service Features */}
        <div className="bg-card rounded-lg p-8">
          <h3 className="text-2xl font-serif font-semibold text-foreground text-center mb-8">
            {t.features}
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="text-center space-y-3">
                <div className="flex justify-center">
                  {feature.icon}
                </div>
                <h4 className="font-semibold text-foreground">
                  {feature.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

