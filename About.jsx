import React from 'react';
import { Card, CardContent } from './ui/card';
import { Clock, Wrench, Heart, Award } from 'lucide-react';
import watchMovementImage from '../assets/images/watch_movement_1.jpg';
import vintageWatchImage from '../assets/images/vintage_watch_closeup.jpg';

const About = ({ currentLang }) => {
  const translations = {
    en: {
      title: 'About Aurivon',
      subtitle: 'Passion for Horology',
      story: 'My journey with timepieces began over two decades ago, sparked by the intricate beauty of mechanical movements and the stories each watch carries. What started as a fascination with vintage pocket watches evolved into a deep expertise in restoration, repair, and curation of exceptional timepieces.',
      mission: 'At Aurivon, every watch tells a story. My mission is to preserve these stories through meticulous restoration and to help collectors discover pieces that resonate with their personal journey through time.',
      craftsmanship: 'Craftsmanship',
      craftsmanshipDesc: 'Every repair is performed with precision tools and traditional techniques',
      authenticity: 'Authenticity',
      authenticityDesc: 'Each vintage piece is carefully authenticated and documented',
      passion: 'Passion',
      passionDesc: 'Driven by love for horology and respect for timepiece heritage',
      expertise: 'Expertise',
      expertiseDesc: '20+ years of experience in watch restoration and repair'
    },
    cs: {
      title: 'O Aurivon',
      subtitle: 'Vášeň pro hodinářství',
      story: 'Má cesta s hodinkami začala před více než dvaceti lety, inspirována složitou krásou mechanických strojků a příběhy, které každé hodinky nesou. To, co začalo jako fascinace vintage kapesními hodinkami, se vyvinulo v hlubokou expertizu v restaurování, opravách a kurátorství výjimečných hodinek.',
      mission: 'V Aurivon každé hodinky vyprávějí příběh. Mým posláním je zachovat tyto příběhy prostřednictvím pečlivé restaurace a pomoci sběratelům objevit kusy, které rezonují s jejich osobní cestou časem.',
      craftsmanship: 'Řemeslnost',
      craftsmanshipDesc: 'Každá oprava je provedena precizními nástroji a tradičními technikami',
      authenticity: 'Autenticita',
      authenticityDesc: 'Každý vintage kus je pečlivě ověřen a zdokumentován',
      passion: 'Vášeň',
      passionDesc: 'Poháněn láskou k hodinářství a úctou k dědictví hodinek',
      expertise: 'Odbornost',
      expertiseDesc: '20+ let zkušeností v restaurování a opravách hodinek'
    }
  };

  const t = translations[currentLang];

  const features = [
    {
      icon: <Wrench className="h-8 w-8 text-primary" />,
      title: t.craftsmanship,
      description: t.craftsmanshipDesc
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: t.authenticity,
      description: t.authenticityDesc
    },
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: t.passion,
      description: t.passionDesc
    },
    {
      icon: <Clock className="h-8 w-8 text-primary" />,
      title: t.expertise,
      description: t.expertiseDesc
    }
  ];

  return (
    <section id="about" className="about-section py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-primary font-medium">
            {t.subtitle}
          </p>
        </div>

        <div className="text-center mb-16">
          <div className="space-y-6 max-w-4xl mx-auto">
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t.story}
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t.mission}
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

