import React from 'react';

interface PromoBannerProps {
  onOpenMayorista: () => void;
}

export const PromoBanner: React.FC<PromoBannerProps> = ({ onOpenMayorista }) => {
  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <div className="bg-[#151922] rounded-2xl p-6 sm:p-10 border border-[#242B38] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <span className="text-[#00E599] text-xs font-semibold block">
            Beneficios bancarios y revendedores
          </span>

          <h2 className="text-headline-lg text-[#F8FAFC]">
            3 cuotas sin interés en toda la tienda o 15% OFF por transferencia
          </h2>

          <p className="text-[#94A3B8] text-sm leading-relaxed">
            Si tenés local, showroom o querés revender nuestras líneas de mates térmicos, soportes gamer y figuras de colección, accedé a listas mayoristas directas de fábrica.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="https://wa.me/541138226627?text=Hola!%20Quisiera%20solicitar%20la%20lista%20de%20precios%20mayorista%20de%20Cstore.3d%20.utm_source=cstore3d&utm_medium=whatsapp&utm_campaign=tools-artesano-lanzamiento"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 bg-[#4edea3] hover:bg-[#38cb8f] text-[#003824] font-semibold text-xs sm:text-sm rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[19px]">chat</span>
            <span>Consultar por WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={onOpenMayorista}
            className="flex items-center gap-2 px-5 py-3 bg-[#232A3A] hover:bg-[#2E374C] text-white font-semibold text-xs sm:text-sm rounded-lg border border-[#364054] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Requisitos mayoristas</span>
          </button>
        </div>
      </div>
    </section>
  );
};

