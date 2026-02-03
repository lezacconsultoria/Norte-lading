import React from 'react';

const Products: React.FC = () => {
  const categories = [
    {
      title: "Papas Premium",
      desc: "Variedad de cortes para gastronomía de alto rendimiento.",
      img: "/papas.jpg"
    },
    {
      title: "Panificados",
      desc: "Medialunas, panes y pastelería ultracongelada.",
      img: "/panes.jpg"
    },
    {
      title: "Vegetales IQF",
      desc: "Mixes y pulpas listas para cocinar sin desperdicio.",
      img: "/vegetales.jpg"
    },
    {
      title: "Almacén",
      desc: "Aceites, aderezos y harinas de primeras marcas.",
      img: "/almacen.jpg"
    }
  ];

  return (
    <section className="bg-slate-50 py-24 lg:py-32 dark:bg-slate-900 transition-colors" id="categorias">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-20 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-xs font-black uppercase tracking-[0.2em] mb-6">
            Catálogo Profesional
          </span>
          <h2 className="text-4xl font-black tracking-tight text-primary dark:text-white sm:text-5xl">
            Categorías Destacadas
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, index) => (
            <div key={index} className="group flex flex-col overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition-all hover:shadow-2xl dark:border-slate-800 dark:bg-slate-800 hover:-translate-y-2">
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 relative">
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300"></div>
              </div>
              <div className="flex flex-1 flex-col p-8 text-center relative">
                <h3 className="text-2xl font-extrabold text-primary dark:text-white group-hover:text-secondary transition-colors">{cat.title}</h3>
                <p className="mt-3 text-sm font-medium text-slate-500 dark:text-slate-400 leading-relaxed">{cat.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="https://wa.me/5491130654429"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-tooltip inline-flex items-center gap-3 bg-whatsapp px-10 py-5 rounded-2xl text-white font-black text-lg shadow-xl hover:scale-105 transition-all"
          >
            <span className="material-symbols-outlined">description</span>
            Solicitar lista de precios WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;