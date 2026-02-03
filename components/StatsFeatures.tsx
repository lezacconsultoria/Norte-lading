import React from 'react';

const StatsFeatures: React.FC = () => {
  const stats = [
    { icon: 'groups', value: '+2.000', label: 'Clientes Activos' },
    { icon: 'local_shipping', value: '+15', label: 'Camionetas Propias' },
    { icon: 'inventory_2', value: '+250', label: 'Soluciones' },
  ];

  const features = [
    { icon: 'inventory_2', title: 'Mix Integral', subtitle: 'Congelados y secos' },
    { icon: 'ac_unit', title: 'Logística Dual', subtitle: 'Cadena de frío total' },
    { icon: 'support_agent', title: 'Asesoría B2B', subtitle: 'Atención personalizada' },
    { icon: 'verified', title: 'Marcas Líderes', subtitle: 'Calidad certificada' },
  ];

  return (
    <>
      {/* Stats Section */}
      <section className="relative -mt-24 z-30 px-4 sm:px-6 lg:px-8 mb-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="group relative flex flex-col items-center justify-center rounded-[2.5rem] p-10 text-center transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              >
                {/* Liquid Glass Background (Light Mode) / Solid Card (Dark Mode) */}
                <div className="absolute inset-0 bg-white/70 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] transition-all duration-500 group-hover:bg-white/80 dark:bg-slate-800 dark:border-slate-700 dark:backdrop-blur-none dark:shadow-xl dark:group-hover:bg-slate-700"></div>
                
                {/* Content */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="mb-6 flex size-24 items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-orange-400 to-secondary text-white shadow-lg shadow-secondary/30 group-hover:scale-110 transition-transform duration-500">
                    <span className="material-symbols-outlined text-[48px] drop-shadow-md">{stat.icon}</span>
                  </div>
                  <div className="text-5xl font-black tracking-tighter text-slate-800 dark:text-white mb-3 drop-shadow-sm">{stat.value}</div>
                  <div className="text-sm font-black uppercase tracking-[0.25em] text-secondary">{stat.label}</div>
                </div>

                {/* Shine Effect - Light Mode Only */}
                <div className="absolute -top-[100%] -left-[100%] w-[200%] h-[200%] bg-gradient-to-br from-transparent via-white/20 to-transparent rotate-45 transition-all duration-1000 group-hover:top-[100%] group-hover:left-[100%] dark:hidden"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-white py-20 dark:bg-slate-950 border-y border-slate-100 dark:border-slate-900 transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-5 rounded-2xl bg-slate-50 p-8 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 transition-all hover:shadow-lg hover:-translate-y-1">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-white text-secondary shadow-sm border border-slate-100 dark:bg-slate-800 dark:border-slate-700">
                  <span className="material-symbols-outlined text-[32px] font-bold">{feature.icon}</span>
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 dark:text-white text-lg">{feature.title}</h3>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mt-1">{feature.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default StatsFeatures;