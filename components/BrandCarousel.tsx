import React from 'react';

const BrandCarousel: React.FC = () => {
  const brands = [
    { name: "Molino Cañuelas", style: "text-xl font-extrabold" },
    { name: "SIMPLOT", style: "text-2xl font-black" },
    { name: "Milkaut", style: "text-xl font-bold" },
    { name: "Cremachel", style: "text-xl font-bold" },
    { name: "McCain", style: "text-2xl font-black italic" },
    { name: "Hellmann's", style: "text-xl font-black uppercase" },
    { name: "Unión Ganadera", style: "text-xl font-bold" },
    { name: "Backen", style: "text-xl font-bold" },
    { name: "FritoMac", style: "text-xl font-bold" },
    { name: "Fudy", style: "text-2xl font-black uppercase" },
  ];

  // Duplicate the array to ensure seamless scrolling
  const displayBrands = [...brands, ...brands, ...brands];

  return (
    <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mb-16">
        <h2 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.4em] mb-4">Nuestras Marcas</h2>
        <div className="h-1.5 w-12 bg-secondary mx-auto rounded-full"></div>
      </div>

      <div className="relative flex overflow-x-hidden group">
        <div
          className="flex animate-scroll hover:[animation-play-state:paused]"
          style={{ width: `calc(200px * ${displayBrands.length})` }}
        >
          {displayBrands.map((brand, index) => (
            <div key={`${brand.name}-${index}`} className="w-[200px] flex items-center justify-center px-4 shrink-0">
              <span className={`${brand.style} text-slate-300 dark:text-slate-700 transition-colors hover:text-secondary dark:hover:text-secondary cursor-default whitespace-nowrap`}>
                {brand.name}
              </span>
            </div>
          ))}
        </div>

        {/* Gradients to fade edges */}
        <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-white dark:from-slate-950 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-white dark:from-slate-950 to-transparent z-10 pointer-events-none"></div>
      </div>
    </section>
  );
};

export default BrandCarousel;