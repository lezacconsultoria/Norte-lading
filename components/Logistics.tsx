import React from 'react';

const Logistics: React.FC = () => {
  return (
    <section className="py-24 bg-primary text-white overflow-hidden" id="logistica">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          
          <div className="w-full lg:w-1/2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary text-white text-[10px] font-black uppercase tracking-[0.3em] mb-8">
              Eficiencia en Movimiento
            </span>
            <h2 className="text-5xl font-black mb-10 tracking-tight">Cobertura Logística Integral</h2>
            <p className="text-xl text-slate-300 mb-12 leading-relaxed font-medium">
              Entendemos los tiempos de la gastronomía. Nuestra flota propia está equipada para garantizar la cadena de frío total.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-5 group">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-secondary/20 text-secondary border border-secondary/30 transition-colors group-hover:bg-secondary group-hover:text-white">
                  <span className="material-symbols-outlined text-[28px]">calendar_today</span>
                </div>
                <div>
                  <h4 className="font-black text-2xl mb-1">Entregas Programadas</h4>
                  <p className="text-slate-400 font-medium leading-relaxed">Cronograma fijo de visitas para stock permanente.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-5 group">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-secondary/20 text-secondary border border-secondary/30 transition-colors group-hover:bg-secondary group-hover:text-white">
                  <span className="material-symbols-outlined text-[28px]">ac_unit</span>
                </div>
                <div>
                  <h4 className="font-black text-2xl mb-1">Cadena de Frío Garantizada</h4>
                  <p className="text-slate-400 font-medium leading-relaxed">Control térmico digital constante en toda la flota.</p>
                </div>
              </div>
            </div>
            
            <a 
              href="https://wa.me/5491130654429?text=Hola,%20quiero%20consultar%20frecuencia%20de%20entrega%20en%20mi%20zona" 
              target="_blank" 
              rel="noopener noreferrer"
              className="whatsapp-tooltip mt-16 inline-flex items-center gap-3 rounded-2xl bg-whatsapp px-10 py-5 text-lg font-black text-white shadow-[0_10px_30px_-10px_rgba(34,197,94,0.5)] hover:scale-105 transition-all"
            >
              <span className="material-symbols-outlined text-[24px]">local_shipping</span>
              Consultar zona de entrega
            </a>
          </div>
          
          <div className="w-full lg:w-1/2 relative">
            <div className="aspect-square rounded-[3rem] bg-slate-800/50 border border-white/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] relative overflow-hidden group">
              <div className="absolute inset-0 map-overlay"></div>
              
              {/* Decorative map elements */}
              <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px'}}></div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="relative">
                  <div className="absolute inset-0 animate-ping rounded-full bg-secondary opacity-75"></div>
                  <div className="relative size-8 bg-secondary rounded-full border-4 border-primary"></div>
                </div>
                <span className="mt-3 text-[10px] font-black uppercase tracking-[0.2em] bg-secondary px-3 py-1 rounded-full shadow-lg z-10">DEPÓSITO CENTRAL</span>
              </div>

               {/* Simulated Moving Truck */}
               <div className="absolute top-1/2 left-1/2 -translate-y-1/2 translate-x-12 animate-pulse">
                 <span className="material-symbols-outlined text-white/50 text-2xl transform rotate-90">local_shipping</span>
               </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Logistics;