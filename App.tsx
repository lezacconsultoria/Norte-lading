import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import StatsFeatures from './components/StatsFeatures';
import BrandCarousel from './components/BrandCarousel';
import Products from './components/Products';
import SocialProof from './components/SocialProof';
import Logistics from './components/Logistics';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import WhatsAppBtn from './components/WhatsAppBtn';

const App: React.FC = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check system preference on mount
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
    }
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div className="relative min-h-screen">
      <Header isDark={isDark} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <StatsFeatures />
        <BrandCarousel />
        <Products />
        <SocialProof />
        <Logistics />
        <CallToAction />
      </main>
      <Footer />
      <WhatsAppBtn />
    </div>
  );
};

export default App;