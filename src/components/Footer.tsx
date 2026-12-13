import React from 'react';

interface FooterProps {
  onSelectCategory: (categorySlug: string) => void;
  onOpenMayorista: () => void;
  onOpenContacto: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenMayorista,
  onOpenContacto,
}) => {
  return (
    <footer className="w-full bg-[#090B0E] text-[#94A3B8] border-t border-[#1E2430]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
        {/* Column 1: Brand & Lab info */}
        <div className="space-y-4">
          <div className="font-display font-extrabold tracking-tight text-xl leading-none">
            <span className="text-white">CSTORE.</span>
            <span className="text-[#FF4D52]">3D</span>
          </div>
          <p className="text-xs text-[#64748B] leading-relaxed">
            Laboratorio de impresión 3D, figuras coleccionables, mates térmicos poliméricos, macetas geométricas y accesorios gaming terminados a mano en Tigre, Buenos Aires.
          </p>
          <div className="flex items-center gap-2 text-[#4edea3] text-xs font-semibold">
            <span className="material-symbols-outlined text-[18px]">verified</span>
            <span>Calidad FDM & Resina 8K</span>
          </div>
        </div>

        {/* Column 2: Categorías */}
        <div className="space-y-3.5">
          <h3 className="text-xs font-bold text-[#F8FAFC] uppercase tracking-wider">
            Categorías
          </h3>
          <ul className="space-y-2 text-xs">
            <li>
              <button
                type="button"
                onClick={() => onSelectCategory('mates-3d')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Mates 3D Térmicos
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectCategory('figuras')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Figuras Anime & Gaming
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectCategory('soportes-y-stands')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Soportes Joysticks & Celulares
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectCategory('macetas')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Macetas Geométricas 3D
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectCategory('lamparas')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Lámparas LED
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectCategory('siluetas-de-pared')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Siluetas de Pared
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Atención & Local */}
        <div className="space-y-3.5">
          <h3 className="text-xs font-bold text-[#F8FAFC] uppercase tracking-wider">
            Atención & Showroom
          </h3>
          <ul className="space-y-2.5 text-xs">
            <li className="flex items-start gap-2">
              <span className="material-symbols-outlined text-[17px] text-[#7df4ff] shrink-0 mt-0.5">
                storefront
              </span>
              <span>Mercado del Delta, Tigre, Pcia. de Buenos Aires</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[17px] text-[#4edea3] shrink-0">
                call
              </span>
              <a
                href="https://wa.me/541138226627?utm_source=cstore3d&utm_medium=whatsapp&utm_campaign=impresion3d-lanzamiento"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors font-mono"
              >
                +54 9 11 3822-6627
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[17px] text-[#64748B] shrink-0">
                mail
              </span>
              <a href="mailto:hola@cstore3d.com.ar" className="hover:text-white transition-colors">
                hola@cstore3d.com.ar
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[17px] text-[#00E599] shrink-0">
                schedule
              </span>
              <span>Miércoles a Domingos · 10:00 a 19:00 hs</span>
            </li>
          </ul>
        </div>

        {/* Column 4: Medios de Pago */}
        <div className="space-y-3.5">
          <h3 className="text-xs font-bold text-[#F8FAFC] uppercase tracking-wider">
            Medios de Pago
          </h3>
          <div className="p-4 rounded-xl bg-[#151922] space-y-2 border border-[#242B38]">
            <div className="flex items-center gap-1.5 text-[#00E599] text-xs font-semibold">
              <span className="material-symbols-outlined text-[17px]">savings</span>
              <span>15% OFF Transferencia</span>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Aceptamos MercadoPago, tarjetas de crédito en 3 cuotas sin interés, débito y transferencia directa.
            </p>
            <div className="flex items-center gap-1.5 text-[#7df4ff] text-[11px] font-medium pt-2 border-t border-[#242B38]">
              <span className="material-symbols-outlined text-[15px]">lock</span>
              <span>Compra 100% Protegida</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#0B0D11] border-t border-[#1E2430] py-4">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#64748B]">
          <p>© 2026 Cstore.3d. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onOpenContacto}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Preguntas Frecuentes
            </button>
            <button
              type="button"
              onClick={onOpenMayorista}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Venta por Mayor
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
