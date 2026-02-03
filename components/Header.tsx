import React, { useState, useEffect } from 'react';

interface HeaderProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ isDark, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinkClass = "relative text-sm font-extrabold text-white/90 uppercase tracking-wider transition-all duration-300 hover:text-secondary after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-secondary after:transition-all after:duration-300 hover:after:w-full cursor-pointer";

  return (
    <header className={`fixed top-0 z-50 w-full transition-all duration-300 ${
      isScrolled || isMobileMenuOpen ? 'border-b border-white/10 bg-primary/95 backdrop-blur-xl shadow-lg' : 'border-b border-white/10 bg-black/20 backdrop-blur-sm'
    }`}>
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo Area */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex size-11 items-center justify-center rounded-xl bg-secondary text-white shadow-lg shadow-secondary/20">
            <span className="material-symbols-outlined text-[28px] font-bold">restaurant_menu</span>
          </div>
          <span className="text-2xl font-black tracking-tighter text-white drop-shadow-md">
            Norte <span className="text-secondary">Alimentos</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          <a href="#categorias" className={navLinkClass}>Categorías</a>
          <a href="#testimonios" className={navLinkClass}>Casos de Éxito</a>
          <a href="#logistica" className={navLinkClass}>Logística</a>
        </nav>

        {/* Actions Area */}
        <div className="flex items-center gap-4 sm:gap-6">
          <button 
            aria-label="Cambiar tema" 
            onClick={toggleTheme}
            className="group relative flex h-10 w-18 items-center rounded-full bg-white/10 p-1 transition-all hover:bg-white/20 border border-white/20 overflow-hidden"
          >
            <div className="flex w-full justify-between px-2 text-white/50 gap-2">
              <span className="material-symbols-outlined text-[18px]">light_mode</span>
              <span className="material-symbols-outlined text-[18px]">dark_mode</span>
            </div>
            <div className={`absolute left-1 top-1 h-8 w-8 rounded-full bg-secondary shadow-md transition-transform duration-300 flex items-center justify-center ${isDark ? 'translate-x-8' : ''}`}>
              <span className="material-symbols-outlined text-[18px] text-white">
                {isDark ? 'dark_mode' : 'light_mode'}
              </span>
            </div>
          </button>

          <a 
            href="https://wa.me/5491130654429" 
            target="_blank" 
            rel="noopener noreferrer"
            className="whatsapp-tooltip hidden sm:flex items-center gap-2 rounded-xl bg-whatsapp px-5 xl:px-7 py-3 text-sm font-extrabold text-white shadow-xl shadow-whatsapp/20 hover:scale-105 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-[20px]">chat</span>
            <span className="hidden xl:inline uppercase tracking-tight">Recibir asesoramiento</span>
          </a>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
             <span className="material-symbols-outlined text-3xl">
                {isMobileMenuOpen ? 'close' : 'menu'}
             </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-primary/95 backdrop-blur-xl border-t border-white/10 p-4 absolute w-full left-0 animate-fade-in-down">
          <nav className="flex flex-col gap-6 py-4 text-center">
            <a href="#categorias" onClick={() => setIsMobileMenuOpen(false)} className="text-white font-bold text-lg hover:text-secondary">Categorías</a>
            <a href="#testimonios" onClick={() => setIsMobileMenuOpen(false)} className="text-white font-bold text-lg hover:text-secondary">Casos de Éxito</a>
            <a href="#logistica" onClick={() => setIsMobileMenuOpen(false)} className="text-white font-bold text-lg hover:text-secondary">Logística</a>
            <a 
              href="https://wa.me/5491130654429" 
              className="flex items-center justify-center gap-2 bg-whatsapp text-white py-3 rounded-xl font-bold mx-8"
            >
              <span className="material-symbols-outlined">chat</span>
              Asesoramiento
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;