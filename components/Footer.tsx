import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white pt-24 pb-12 border-t border-white/5 transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-white">
                <span className="material-symbols-outlined">restaurant</span>
              </div>
              <span className="text-2xl font-black tracking-tight">Norte Alimentos</span>
            </div>
            <p className="text-slate-400 font-medium leading-relaxed">
              Distribución integral de alimentos para el canal HORECA. Calidad, servicio y compromiso logístico desde 1998.
            </p>
          </div>

          <div>
            <h3 className="font-black text-lg mb-8 text-secondary uppercase tracking-widest">Productos</h3>
            <ul className="space-y-4 text-slate-400 font-bold">
              <li><a href="#categorias" className="hover:text-white transition-colors">Papas y Rebozados</a></li>
              <li><a href="#categorias" className="hover:text-white transition-colors">Panificados Congelados</a></li>
              <li><a href="#categorias" className="hover:text-white transition-colors">Almacén Profesional</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-black text-lg mb-8 text-secondary uppercase tracking-widest">Contacto</h3>
            <ul className="space-y-5 text-slate-400 font-bold">
              <li>
                <a href="https://wa.me/5491130654429" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-secondary">chat</span>
                  <span>WhatsApp: 11 3065-4429</span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary">call</span>
                <span>549 11 3065 4429</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary">mail</span>
                <span>info@nortedistribucion.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-black text-lg mb-8 text-secondary uppercase tracking-widest">Depósito</h3>
            <p className="text-slate-400 font-bold leading-relaxed">
              Zona Norte, Buenos Aires<br/>
              Lun a Vie: 09:00 - 17:00hs
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-bold text-slate-500 uppercase tracking-widest">
          <p>© 2024 Norte Alimentos. Todos los derechos reservados.</p>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-white transition-colors">Términos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;