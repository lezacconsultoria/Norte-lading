import React from 'react';

const SocialProof: React.FC = () => {
  const testimonials = [
    {
      name: "Alejandro M.",
      role: "Bistro San Telmo",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB70FWIzOqrvehqJKB_5l1SQOLpRfUPo7WzNcMC_vbHgVLl9anXwokQbRSSF1oJWv9cCnM5GUqlpj7RPBceKz5dDHskFed4vs8f14MK1_QiUBV_KMIPVS7tdOc6B98_lt3XbBBzphVsLpfVTkfo6a7W-XXdQ-V3AQRRYTxsh2FWmrykWmD4PwvLjqpLIS26iSJ1UbT7G9Kkn11T-2x1ZujokF8dLdj6jehAdL8sj56AyDFemaoRE2upbu77ZxpVcbBzWtRyi551Whtk",
      quote: "Excelente calidad y puntualidad siempre. Es la tranquilidad que toda cocina profesional necesita para operar."
    },
    {
      name: "Valeria G.",
      role: "Delicias Gourmet",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBCwSVMAu95t_xrF8zoGZvv0o7qSXoidJmrMCUkce2G1Z37lJK1omvGzuNTOOJMK63awmy6exIQXurLGqE8laZBGO8wqrYAjzb_CoQEhgUlPPR4t9FnTDcb-ef5pvJfolkz49QYALOVLStIG_W4SmsyUI4ZNxRgJm8d0Zjx9tqPu0wlIybMrBI_gLqyO577kOb3D4wma6u642j-Bq6u3p_XiW3dQQ4Wr_r0s4B3CNTzbAr_Ik0EaTUGxLKtalZJ7Kl0eBkDVTEUFpss",
      quote: "El socio que mi cocina necesitaba. El catálogo es completísimo y el asesoramiento comercial es de primer nivel."
    },
    {
      name: "Ricardo J.",
      role: "Hotel Grand Plaza",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8AlRjLLNwvwBiN4k29gv2ojwwLocHSLrWqdWgEesBKcJCbHgGGd6HG1Lg9ghUAJsl3QLqD1q0JTe01usz-Yx_NWL8kWop95v_pcDD8q3hEvAIEXItOtUR2AxlDDNWQEHHKCeBRuPo5XX6xcHnG7Imn5lJYzDq0RCeOObO-L1Ji2aWGbBQYKp5JxOb4s4y8sRfyfAQWcV6Hxn-udQNVBwrpyEKIPLYzNdxVhifOeJAug5LrZA0fMcyjl4oBvTvoqkumwddwyr5EGgK",
      quote: "Logística impecable. La cadena de frío se respeta a rajatabla, algo vital para nuestros productos congelados."
    },
    {
      name: "Marcos P.",
      role: "Terrace Garden",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8Httz1dJ_FJQRNfHuq8LOoapPdGS1iqJGlHtPmVr0IsT4aEMRxbE8hoXerTuhw_qR7Q79rPsPOdZQ1UtAmPJjcUwiZPjyJFAzeRZa8P4rSSxvEqKemY184BnYdPtRXA5wQ8Yg2IF1BUXH-ho3D6-295um60u3G9j0OwMK-etCPPFJwbyEacISHzgeyIWTQhsbA1J0sIf1-B7tO2wHZsJUM2Epryl4nFhzY3dz42pefWANXg_3D96o1-vtMdO0c7Eqc1ZExUeRkEuu",
      quote: "La frescura de los vegetales IQF me permite mantener la calidad de mis platos todo el año sin desperdicio."
    }
  ];

  return (
    <section className="py-24 bg-white dark:bg-slate-950 transition-colors" id="testimonios">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-xs font-black uppercase tracking-[0.2em] mb-6">
            Testimonios B2B
          </span>
          <h2 className="text-4xl font-black tracking-tight text-primary dark:text-white sm:text-5xl">
            Nuestros clientes nos recomiendan
          </h2>
        </div>
        
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:grid-cols-4">
          {testimonials.map((item, index) => (
            <div 
              key={index} 
              className={`flex flex-col bg-slate-50 dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-lg hover:shadow-xl transition-shadow relative ${index === 3 ? 'hidden lg:flex' : ''}`}
            >
              <div className="absolute -top-4 right-8 text-secondary/20">
                <span className="material-symbols-outlined text-[64px]">format_quote</span>
              </div>
              <div className="flex items-center gap-4 mb-6">
                <div className="size-16 rounded-full overflow-hidden border-2 border-secondary shadow-md shrink-0">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-extrabold text-primary dark:text-white text-lg leading-tight">{item.name}</h4>
                  <p className="text-xs font-bold text-secondary uppercase tracking-wider">{item.role}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-4 text-secondary">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="material-symbols-outlined text-[18px] fill-[1]">star</span>
                ))}
              </div>
              <p className="text-slate-600 dark:text-slate-300 font-medium italic leading-relaxed">
                "{item.quote}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;