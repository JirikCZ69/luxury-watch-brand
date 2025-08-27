import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Mail, Phone, MapPin, Clock, Send, Facebook, Instagram, Twitter } from 'lucide-react';

const Contact = ({ currentLang }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const translations = {
    en: {
      title: 'Contact Us',
      subtitle: 'Get in Touch',
      formTitle: 'Send us a Message',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send Message',
      sending: 'Sending...',
      info: 'Contact Information',
      address: 'Prague, Czech Republic',
      hours: 'Mon-Fri: 9:00 AM - 6:00 PM',
      newsletter: 'Newsletter',
      newsletterDesc: 'Subscribe to receive updates about new vintage watches and restoration tips.',
      subscribe: 'Subscribe',
      subscribed: 'Subscribed!',
      social: 'Follow Us',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'your.email@example.com',
      messagePlaceholder: 'Tell us about your watch or what service you need...',
      newsletterPlaceholder: 'Enter your email'
    },
    cs: {
      title: 'Kontakt',
      subtitle: 'Spojte se s námi',
      formTitle: 'Pošlete nám zprávu',
      name: 'Jméno',
      email: 'Email',
      message: 'Zpráva',
      send: 'Odeslat zprávu',
      sending: 'Odesílání...',
      info: 'Kontaktní informace',
      address: 'Praha, Česká republika',
      hours: 'Po-Pá: 9:00 - 18:00',
      newsletter: 'Newsletter',
      newsletterDesc: 'Přihlaste se k odběru novinek o vintage hodinkách a tipech k restaurování.',
      subscribe: 'Přihlásit se',
      subscribed: 'Přihlášeno!',
      social: 'Sledujte nás',
      namePlaceholder: 'Vaše jméno',
      emailPlaceholder: 'vas.email@priklad.cz',
      messagePlaceholder: 'Řekněte nám o vašich hodinkách nebo jakou službu potřebujete...',
      newsletterPlaceholder: 'Zadejte váš email'
    }
  };

  const t = translations[currentLang];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: '', email: '', message: '' });
      alert(currentLang === 'en' ? 'Message sent successfully!' : 'Zpráva byla úspěšně odeslána!');
    }, 2000);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    setIsSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => setIsSubscribed(false), 3000);
  };

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6 text-primary" />,
      label: 'Email',
      value: 'info@aurivon.com',
      link: 'mailto:info@aurivon.com'
    },
    {
      icon: <Phone className="h-6 w-6 text-primary" />,
      label: 'Phone',
      value: '+420 123 456 789',
      link: 'tel:+420123456789'
    },
    {
      icon: <MapPin className="h-6 w-6 text-primary" />,
      label: 'Address',
      value: t.address,
      link: null
    },
    {
      icon: <Clock className="h-6 w-6 text-primary" />,
      label: 'Hours',
      value: t.hours,
      link: null
    }
  ];

  const socialLinks = [
    {
      icon: <Facebook className="h-5 w-5" />,
      label: 'Facebook',
      url: 'https://facebook.com/aurivon'
    },
    {
      icon: <Instagram className="h-5 w-5" />,
      label: 'Instagram',
      url: 'https://instagram.com/aurivon'
    },
    {
      icon: <Twitter className="h-5 w-5" />,
      label: 'Twitter',
      url: 'https://twitter.com/aurivon'
    }
  ];

  return (
    <section id="contact" className="contact-section py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-primary font-medium">
            {t.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="p-8">
            <h3 className="text-2xl font-serif font-semibold text-foreground mb-6">
              {t.formTitle}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  {t.name}
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder={t.namePlaceholder}
                  className="w-full"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  {t.email}
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder={t.emailPlaceholder}
                  className="w-full"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  {t.message}
                </label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder={t.messagePlaceholder}
                  className="w-full"
                />
              </div>
              
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full btn-primary"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    {t.sending}
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    {t.send}
                  </>
                )}
              </Button>
            </form>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="p-8">
              <h3 className="text-2xl font-serif font-semibold text-foreground mb-6">
                {t.info}
              </h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    {info.icon}
                    <div>
                      <p className="text-sm text-muted-foreground">{info.label}</p>
                      {info.link ? (
                        <a 
                          href={info.link} 
                          className="text-foreground hover:text-primary transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-foreground">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Newsletter */}
            <Card className="p-8">
              <h3 className="text-2xl font-serif font-semibold text-foreground mb-4">
                {t.newsletter}
              </h3>
              <p className="text-muted-foreground mb-6">
                {t.newsletterDesc}
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <Input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder={t.newsletterPlaceholder}
                  className="flex-1"
                />
                <Button type="submit" className="btn-primary">
                  {isSubscribed ? t.subscribed : t.subscribe}
                </Button>
              </form>
            </Card>

            {/* Social Media */}
            <Card className="p-8">
              <h3 className="text-2xl font-serif font-semibold text-foreground mb-6 text-center">
                {t.social}
              </h3>
              <div className="flex justify-center space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground rounded-full hover:bg-secondary hover:text-secondary-foreground transition-colors"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

