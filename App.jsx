import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import VintageCollection from './components/VintageCollection';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [currentLang, setCurrentLang] = useState('cs'); // Default to Czech
  const [isDark, setIsDark] = useState(false);

  // Detect user's device language and set language accordingly
  useEffect(() => {
    const detectLanguage = () => {
      try {
        // Get user's device language
        const userLanguage = navigator.language || navigator.languages[0] || 'en';
        
        // If device language is Czech (cs or cs-CZ), use Czech, otherwise English
        if (userLanguage.toLowerCase().startsWith('cs')) {
          setCurrentLang('cs');
        } else {
          setCurrentLang('en');
        }
      } catch (error) {
        console.log('Language detection error:', error);
        // Fallback to Czech as default
        setCurrentLang('cs');
      }
    };

    // Check if language is already saved in localStorage
    const savedLang = localStorage.getItem('language');
    if (savedLang) {
      setCurrentLang(savedLang);
    } else {
      detectLanguage();
    }
  }, []);

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Save theme preference
  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Save language preference
  useEffect(() => {
    localStorage.setItem('language', currentLang);
    document.documentElement.lang = currentLang;
  }, [currentLang]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header 
        currentLang={currentLang} 
        setCurrentLang={setCurrentLang}
        isDark={isDark}
        setIsDark={setIsDark}
      />
      <main>
        <Hero currentLang={currentLang} />
        <About currentLang={currentLang} />
        <VintageCollection currentLang={currentLang} />
        <Services currentLang={currentLang} />
        <Contact currentLang={currentLang} />
      </main>
      <Footer currentLang={currentLang} />
    </div>
  );
}

export default App;
