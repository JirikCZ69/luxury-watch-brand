import React from 'react';
import { Button } from './ui/button';
import { ArrowDown } from 'lucide-react';
import luxuryWatchesImage from '../assets/images/luxury_watches_2.jpg';

const Hero = ({ currentLang }) => {
  const translations = {
    en: {
      title: 'Aurivon',
      slogan: 'Precision in Motion',
      description: 'Aurivon specializes in precision watch repair and carefully curated vintage timepieces.',
      cta: 'Explore Collection'
    },
    cs: {
      title: 'Aurivon',
      slogan: 'Precision in Motion',
      description: 'Aurivon se specializuje na precizní opravy hodinek a pečlivě vybrané vintage hodinky.',
      cta: 'Prozkoumat kolekci'
    }
  };

  const t = translations[currentLang];

  const scrollToCollection = () => {
    const element = document.getElementById('collection');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center hero-section">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={luxuryWatchesImage} 
          alt="Luxury watches" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/80"></div>
      </div>

      {/* Content */}
      <div className="section-content relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="fade-in">
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-foreground mb-4">
            {t.title}
          </h1>
          <p className="text-xl md:text-2xl text-primary font-medium mb-6 tracking-wide">
            {t.slogan}
          </p>
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            {t.description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={scrollToCollection}
              size="lg" 
              className="btn-premium px-8 py-3 text-lg font-medium w-full sm:w-48"
            >
              {t.cta}
            </Button>
            <Button 
              onClick={scrollToAbout}
              variant="outline" 
              size="lg" 
              className="px-8 py-3 text-lg font-medium border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full sm:w-48"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

