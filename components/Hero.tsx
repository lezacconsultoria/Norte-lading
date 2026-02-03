import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[90vh] min-h-[700px] w-full overflow-hidden flex items-center justify-center bg-slate-900">
      <video 
        autoPlay 
        muted 
        loop 
        playsInline 
        poster="https://lh3.googleusercontent.com/aida-public/AB6AXuAfzzSBgYaGp7kdd4aLNrtvR6PbMPjotXEkdzwr1ZgsO5oH1YHbZRoSUpbDRN65Gk9qeKPxAHe_ICxJxiNgATqHktT_v8PCE2yy4aekmR88bhSRa4y98dAzHIKnv8BSQcA4sUP_HwU0PuzoWH30VNalOEBfwgVIXgGEDumbJ1c65w6bfZkmXj9vsHh6QAGgjIJnhv97OwPnbOvxwQY1JAdhSUf7tN-Vc-tZuNlEWC0k1I5fktvoSbaKDVwW4cNjuA3YuCu_Uf7dWQHE"
        className="absolute inset-0 h-full w-full object-cover opacity-60"
      >
        <source src="https://assets.mixkit.co/videos/preview/mixkit-chef-cooking-in-a-professional-kitchen-41870-large.mp4" type="video/mp4" />
        {/* Fallback image if video fails or is not supported */}
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfzzSBgYaGp7kdd4aLNrtvR6PbMPjotXEkdzwr1ZgsO5oH1YHbZRoSUpbDRN65Gk9qeKPxAHe_ICxJxiNgATqHktT_v8PCE2yy4aekmR88bhSRa4y98dAzHIKnv8BSQcA4sUP_HwU0PuzoWH30VNalOEBfwgVIXgGEDumbJ1c65w6bfZkmXj9vsHh6QAGgjIJnhv97OwPnbOvxwQY1JAdhSUf7tN-Vc-tZuNlEWC0k1I5fktvoSbaKDVwW4cNjuA3YuCu_Uf7dWQHE" 
          alt="Chef cooking background" 
          className="h-full w-full object-cover"
        />
      </video>
      
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent z-10"></div>
      
      <div className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-8 pt-20">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-white backdrop-blur-md shadow-lg animate-fade-in-up">
          <span className="material-symbols-outlined text-[18px] text-secondary">verified</span>
          DISTRIBUCIÓN GASTRONÓMICA PROFESIONAL
        </div>
        
        <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl lg:text-8xl leading-[1] drop-shadow-2xl max-w-4xl">
          Soluciones <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-orange-400">Premium</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-200 max-w-3xl mx-auto drop-shadow-md leading-relaxed font-medium">
          Socio estratégico para restaurantes y hoteles. Calidad certificada y logística propia de precisión.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center pt-8">
          <a 
            href="https://wa.me/5491130654429" 
            target="_blank" 
            rel="noopener noreferrer"
            className="whatsapp-tooltip group flex items-center justify-center gap-3 rounded-2xl bg-whatsapp px-10 py-5 text-lg font-black text-white shadow-[0_10px_30px_-10px_rgba(34,197,94,0.5)] hover:scale-105 transition-all"
          >
            <span className="material-symbols-outlined text-[24px]">chat</span>
            Asesoramiento Comercial
          </a>
          
          <a 
            href="https://wa.me/5491130654429" 
            target="_blank" 
            rel="noopener noreferrer"
            className="whatsapp-tooltip group flex items-center justify-center gap-3 rounded-2xl border-2 border-white/30 bg-white/10 backdrop-blur-md px-10 py-5 text-lg font-black text-white shadow-lg hover:bg-white/20 transition-all"
          >
            <span className="material-symbols-outlined text-[24px]">description</span>
            Catálogo PDF
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;