import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { X, ChevronLeft, ChevronRight, Mail } from 'lucide-react';

// Import new 1:1 aspect ratio images
import omegaSeamaster1 from '../assets/images/omega_seamaster_1960s_1.jpg';
import omegaSeamaster2 from '../assets/images/omega_seamaster_1960s_2.jpg';
import rolexSubmariner1 from '../assets/images/rolex_submariner_1970s_1.jpg';
import rolexSubmariner2 from '../assets/images/rolex_submariner_1970s_2.jpg';
import patekCalatrava1 from '../assets/images/patek_philippe_calatrava_1950s_1.jpg';
import patekCalatrava2 from '../assets/images/patek_philippe_calatrava_1950s_2.jpg';
import hamiltonPocket1 from '../assets/images/hamilton_pocket_watch_1920s_1.jpg';
import hamiltonPocket2 from '../assets/images/hamilton_pocket_watch_1920s_2.jpg';

const VintageCollection = ({ currentLang }) => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedWatch, setSelectedWatch] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const translations = {
    en: {
      title: 'Vintage Collection',
      subtitle: 'Carefully Curated Timepieces',
      filterAll: 'All',
      filterBrand: 'By Brand',
      filterDecade: 'By Decade',
      filterPrice: 'By Price',
      viewDetails: 'View Details',
      contact: 'Contact for Purchase',
      condition: 'Condition',
      history: 'History',
      price: 'Price',
      closeDetails: 'Close',
      excellent: 'Excellent',
      good: 'Good',
      restored: 'Restored',
      original: 'Original'
    },
    cs: {
      title: 'Vintage kolekce',
      subtitle: 'Pečlivě vybrané hodinky',
      filterAll: 'Vše',
      filterBrand: 'Podle značky',
      filterDecade: 'Podle dekády',
      filterPrice: 'Podle ceny',
      viewDetails: 'Zobrazit detaily',
      contact: 'Kontakt pro nákup',
      condition: 'Stav',
      history: 'Historie',
      price: 'Cena',
      closeDetails: 'Zavřít',
      excellent: 'Výborný',
      good: 'Dobrý',
      restored: 'Restaurovaný',
      original: 'Originální'
    }
  };

  const t = translations[currentLang] || translations.en;

  const watches = [
    {
      id: 1,
      name: 'Omega Seamaster 1960s',
      brand: 'Omega',
      decade: '1960s',
      price: '$2,850',
      condition: t.excellent,
      image: omegaSeamaster1,
      images: [omegaSeamaster1, omegaSeamaster2],
      history: currentLang === 'en' 
        ? 'This pristine Omega Seamaster from the 1960s features the original dial and hands. Recently serviced with authentic Omega parts.'
        : 'Tento pristine Omega Seamaster ze 60. let má originální ciferník a ručičky. Nedávno servisován s autentickými díly Omega.',
      category: 'luxury'
    },
    {
      id: 2,
      name: 'Rolex Submariner 1970s',
      brand: 'Rolex',
      decade: '1970s',
      price: '$8,500',
      condition: t.good,
      image: rolexSubmariner1,
      images: [rolexSubmariner1, rolexSubmariner2],
      history: currentLang === 'en'
        ? 'Classic Rolex Submariner with original bracelet and bezel. Shows beautiful patina consistent with age.'
        : 'Klasický Rolex Submariner s originálním náramkem a lunettou. Vykazuje krásnou patinu odpovídající věku.',
      category: 'luxury'
    },
    {
      id: 3,
      name: 'Patek Philippe Calatrava 1950s',
      brand: 'Patek Philippe',
      decade: '1950s',
      price: '$15,000',
      condition: t.restored,
      image: patekCalatrava1,
      images: [patekCalatrava1, patekCalatrava2],
      history: currentLang === 'en'
        ? 'Rare Patek Philippe Calatrava, fully restored by certified watchmaker. Includes original box and papers.'
        : 'Vzácný Patek Philippe Calatrava, plně restaurován certifikovaným hodinářem. Včetně originální krabičky a papírů.',
      category: 'luxury'
    },
    {
      id: 4,
      name: 'Vintage Pocket Watch 1920s',
      brand: 'Hamilton',
      decade: '1920s',
      price: '$1,200',
      condition: t.original,
      image: hamiltonPocket1,
      images: [hamiltonPocket1, hamiltonPocket2],
      history: currentLang === 'en'
        ? 'Beautiful Art Deco pocket watch with original chain. Movement recently cleaned and calibrated.'
        : 'Krásné Art Deco kapesní hodinky s originálním řetízkem. Strojek nedávno vyčištěn a kalibrován.',
      category: 'vintage'
    }
  ];

  const filters = [
    { key: 'all', label: t.filterAll },
    { key: 'Omega', label: 'Omega' },
    { key: 'Rolex', label: 'Rolex' },
    { key: 'Patek Philippe', label: 'Patek Philippe' },
    { key: 'Hamilton', label: 'Hamilton' }
  ];

  const filteredWatches = selectedFilter === 'all' 
    ? watches 
    : watches.filter(watch => watch.brand === selectedFilter);

  const openWatchDetails = (watch) => {
    setSelectedWatch(watch);
    setCurrentImageIndex(0);
  };

  const closeWatchDetails = () => {
    setSelectedWatch(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (selectedWatch && selectedWatch.images) {
      setCurrentImageIndex((prev) => 
        prev === selectedWatch.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedWatch && selectedWatch.images) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedWatch.images.length - 1 : prev - 1
      );
    }
  };

  // Touch handlers for swipe functionality
  const handleTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextImage();
    } else if (isRightSwipe) {
      prevImage();
    }
  };

  const contactForPurchase = (watchName) => {
    const subject = `Interest in ${watchName}`;
    const body = `Hello, I am interested in purchasing the ${watchName}. Please provide more details.`;
    window.location.href = `mailto:info@aurivon.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="collection" className="collection-section py-20">
      <div className="container mx-auto px-4 section-content">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <Button
              key={filter.key}
              variant={selectedFilter === filter.key ? "default" : "outline"}
              onClick={() => setSelectedFilter(filter.key)}
              className="transition-all duration-300"
            >
              {filter.label}
            </Button>
          ))}
        </div>

        {/* Watch Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredWatches.map((watch) => (
            <Card 
              key={watch.id} 
              className="watch-card overflow-hidden cursor-pointer"
              onClick={() => openWatchDetails(watch)}
            >
              <div className="relative">
                <img 
                  src={watch.image} 
                  alt={watch.name}
                  className="w-full aspect-square object-cover"
                />
                <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">
                  {watch.condition}
                </Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-serif font-bold text-foreground mb-2">
                  {watch.name}
                </h3>
                <p className="text-2xl font-bold text-primary mb-4">
                  {watch.price}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Watch Details Modal */}
        {selectedWatch && (
          <div className="modal-backdrop fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-card rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="relative">
                {/* Image Slideshow */}
                <div className="relative aspect-video overflow-hidden rounded-t-lg bg-gray-100">
                  <img 
                    src={selectedWatch.images[currentImageIndex]} 
                    alt={`${selectedWatch.name} - Image ${currentImageIndex + 1}`}
                    className="w-full h-full object-contain"
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                  />
                  
                  {/* Navigation Arrows - Better positioned */}
                  {selectedWatch.images.length > 1 && (
                    <>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={prevImage}
                        className="slideshow-arrow absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/60 text-white hover:bg-black/80 rounded-full w-10 h-10 p-0 backdrop-blur-sm"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={nextImage}
                        className="slideshow-arrow absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/60 text-white hover:bg-black/80 rounded-full w-10 h-10 p-0 backdrop-blur-sm"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </Button>
                    </>
                  )}
                  
                  {/* Image Counter */}
                  {selectedWatch.images.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/60 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                      {currentImageIndex + 1} / {selectedWatch.images.length}
                    </div>
                  )}
                </div>
                
                {/* Close Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={closeWatchDetails}
                  className="absolute top-2 right-2 bg-black/50 text-white hover:bg-black/70"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-serif font-bold text-foreground mb-4">
                  {selectedWatch.name}
                </h3>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <p className="text-sm text-muted-foreground">{t.condition}</p>
                    <p className="font-semibold">{selectedWatch.condition}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{t.price}</p>
                    <p className="font-semibold text-primary text-xl">{selectedWatch.price}</p>
                  </div>
                </div>
                
                <div className="mb-6">
                  <p className="text-sm text-muted-foreground mb-2">{t.history}</p>
                  <p className="text-foreground leading-relaxed">{selectedWatch.history}</p>
                </div>
                
                <Button 
                  onClick={() => contactForPurchase(selectedWatch.name)}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  {t.contact}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default VintageCollection;

