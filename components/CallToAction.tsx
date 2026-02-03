import React from 'react';

const CallToAction: React.FC = () => {
  return (
    <>
      {/* Pickup Discount Promo */}
      <section className="py-16 bg-white dark:bg-slate-950 transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-10 rounded-[2.5rem] bg-secondary p-10 md:p-16 shadow-2xl overflow-hidden border border-amber-400/50">
            <div className="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
              <span className="material-symbols-outlined text-[400px]">warehouse</span>
            </div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-10 w-full">
              <div className="flex size-24 shrink-0 items-center justify-center rounded-3xl bg-primary text-secondary shadow-2xl ring-8 ring-white/10">
                <span className="material-symbols-outlined text-[56px] font-bold">warehouse</span>
              </div>
              <div className="text-center md:text-left flex-1">
                <h2 className="text-4xl font-black text-primary mb-4 tracking-tight">Retirá tu pedido y ahorrá</h2>
                <p className="text-primary/90 font-extrabold text-xl leading-snug max-w-xl">
                  Obtené un <span className="text-primary text-4xl font-black underline decoration-4 underline-offset-4">10% OFF</span> directo retirando tu pedido en nuestro depósito.
                </p>
              </div>
              <div className="flex shrink-0 w-full md:w-auto">
                <a 
                  href="https://wa.me/5491130654429" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="whatsapp-tooltip w-full flex items-center justify-center gap-4 rounded-2xl bg-primary px-10 py-6 text-lg font-black text-white shadow-2xl hover:scale-105 transition-all"
                >
                  <span className="material-symbols-outlined">schedule</span>
                  Consultar horarios WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Request CTA */}
      <section className="py-24 sm:py-32" id="oferta">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="blue-card-gradient rounded-[3rem] p-12 sm:p-20 text-center shadow-[0_50px_100px_-20px_rgba(15,23,42,0.5)] relative overflow-hidden border border-white/10">
            <div className="relative z-10 flex flex-col items-center">
              <span className="inline-block px-5 py-2 rounded-full bg-secondary text-white text-[10px] font-black uppercase tracking-[0.3em] mb-10 shadow-lg">
                EXCLUSIVO GASTRONÓMICOS
              </span>
              <h2 className="text-4xl sm:text-6xl font-black text-white mb-8 tracking-tighter">
                ¿Querés probar nuestra calidad?
              </h2>
              <p className="text-xl sm:text-2xl text-blue-100/90 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
                Solicitá una muestra sin costo y comprobá por qué somos los elegidos por las cocinas más exigentes.
              </p>
              <a 
                href="https://wa.me/5491130654429" 
                target="_blank" 
                rel="noopener noreferrer"
                className="whatsapp-tooltip group flex items-center justify-center gap-4 rounded-2xl bg-whatsapp px-12 py-6 text-xl font-black text-white shadow-[0_20px_40px_-10px_rgba(34,197,94,0.6)] hover:scale-105 transition-all"
              >
                <span className="material-symbols-outlined text-[28px]">chat</span>
                Solicitar Muestra por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CallToAction;