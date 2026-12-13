import React from 'react';

interface TrustStripProps {
  onOpenMayorista: () => void;
  onCustomModelClick: () => void;
}

export const TrustStrip: React.FC<TrustStripProps> = ({
  onOpenMayorista,
  onCustomModelClick,
}) => {
  return (
    <section className="w-full bg-[#0F1218] py-5 border-b border-[#242B38]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="flex items-center gap-3.5 p-3.5 bg-[#151922] rounded-xl border border-[#242B38]">
            <div className="w-10 h-10 rounded-lg bg-[#1F2533] flex items-center justify-center text-[#FF4D52] shrink-0">
              <span className="material-symbols-outlined text-[22px]">local_shipping</span>
            </div>
            <div className="min-w-0">
              <h2 className="text-xs sm:text-sm font-semibold text-[#F8FAFC] truncate">Envíos a todo el país</h2>
              <p className="text-xs text-[#64748B] truncate">A domicilio o sucursal Correo Argentino</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCustomModelClick}
            className="flex items-center gap-3.5 p-3.5 bg-[#151922] rounded-xl border border-[#242B38] hover:border-[#7df4ff]/40 transition-colors text-left cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-[#1F2533] flex items-center justify-center text-[#7df4ff] shrink-0">
              <span className="material-symbols-outlined text-[22px]">view_in_ar</span>
            </div>
            <div className="min-w-0">
              <h2 className="text-xs sm:text-sm font-semibold text-[#F8FAFC] group-hover:text-[#7df4ff] transition-colors truncate">
                Cotizador STL a Medida
              </h2>
              <p className="text-xs text-[#64748B] truncate">Subí tu archivo o pedí escala custom</p>
            </div>
          </button>

          <div className="flex items-center gap-3.5 p-3.5 bg-[#151922] rounded-xl border border-[#242B38]">
            <div className="w-10 h-10 rounded-lg bg-[#1F2533] flex items-center justify-center text-[#4edea3] shrink-0">
              <span className="material-symbols-outlined text-[22px]">verified_user</span>
            </div>
            <div className="min-w-0">
              <h2 className="text-xs sm:text-sm font-semibold text-[#F8FAFC] truncate">Compra Protegida</h2>
              <p className="text-xs text-[#64748B] truncate">3 cuotas sin interés o 15% OFF</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenMayorista}
            className="flex items-center gap-3.5 p-3.5 bg-[#151922] rounded-xl border border-[#242B38] hover:border-[#00E599]/40 transition-colors text-left cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-[#1F2533] flex items-center justify-center text-[#00E599] shrink-0">
              <span className="material-symbols-outlined text-[22px]">storefront</span>
            </div>
            <div className="min-w-0">
              <h2 className="text-xs sm:text-sm font-semibold text-[#F8FAFC] group-hover:text-[#00E599] transition-colors truncate">
                Venta Mayorista
              </h2>
              <p className="text-xs text-[#64748B] truncate">Listas especiales para locales</p>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
