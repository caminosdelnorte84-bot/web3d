import React, { useState } from 'react';

interface WholesaleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WholesaleModal: React.FC<WholesaleModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-colors"
      />

      {/* Modal Dialog */}
      <div className="relative bg-[#1F242D] border border-[#3A4356] rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-5 bg-[#161920] border-b border-[#262C38] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#7df4ff] text-[24px]">storefront</span>
            <h2 className="text-lg font-bold text-white font-['Space_Grotesk']">
              Canal de Venta Mayorista Cstore.3d
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#94A3B8] hover:text-white rounded-lg hover:bg-[#282E3A] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 bg-[#161920] rounded-xl border border-[#262C38]">
              <span className="text-xl font-bold text-[#00E599] font-['Space_Grotesk']">Hasta 50%</span>
              <p className="text-xs text-[#94A3B8] mt-0.5">Margen de ganancia para tu negocio</p>
            </div>
            <div className="p-3.5 bg-[#161920] rounded-xl border border-[#262C38]">
              <span className="text-xl font-bold text-[#7df4ff] font-['Space_Grotesk']">10 Unidades</span>
              <p className="text-xs text-[#94A3B8] mt-0.5">Mínimo accesible con modelos surtidos</p>
            </div>
            <div className="p-3.5 bg-[#161920] rounded-xl border border-[#262C38]">
              <span className="text-xl font-bold text-[#ff5355] font-['Space_Grotesk']">Envíos País</span>
              <p className="text-xs text-[#94A3B8] mt-0.5">Embalaje reforzado anti-roturas</p>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-white font-['Space_Grotesk']">
              ¿Por qué sumar Cstore.3d a tu tienda?
            </h3>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Somos fabricantes directos con taller en Tigre. Proveemos a comiquerías, locales de regalería geek, showrooms de gaming y bazares con mates poliméricos de alta demanda, soportes de mandos gamer y figuras de colección pintadas a mano.
            </p>
          </div>

          {sent ? (
            <div className="p-5 bg-[#00E599]/10 border border-[#00E599]/30 rounded-xl text-center space-y-2">
              <span className="material-symbols-outlined text-[32px] text-[#00E599]">check_circle</span>
              <h4 className="text-sm font-bold text-white">¡Solicitud recibida correctamente!</h4>
              <p className="text-xs text-[#94A3B8]">
                Nos comunicaremos al {phone} por WhatsApp para enviarte el catálogo en PDF con lista de precios por bulto.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 pt-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-[#94A3B8] block mb-1">
                    Nombre / Nombre del Negocio
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej: Tienda Delta Gamer"
                    className="w-full h-10 px-3 bg-[#161920] border border-[#3A4356] rounded-lg text-xs text-white placeholder:text-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#00E599]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-[#94A3B8] block mb-1">
                    WhatsApp (con código de área)
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej: +54 9 11 1234-5678"
                    className="w-full h-10 px-3 bg-[#161920] border border-[#3A4356] rounded-lg text-xs text-white placeholder:text-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#00E599]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#94A3B8] block mb-1">
                  Ciudad / Provincia
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Ej: Rosario, Santa Fe"
                  className="w-full h-10 px-3 bg-[#161920] border border-[#3A4356] rounded-lg text-xs text-white placeholder:text-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#00E599]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-[#00E599] hover:bg-[#00c984] text-[#002113] font-bold text-xs sm:text-sm rounded-xl transition-colors cursor-pointer font-['Space_Grotesk'] shadow-lg"
                >
                  Solicitar Catálogo Mayorista PDF
                </button>

                <a
                  href={`https://wa.me/541138226627?text=Hola%20Cstore.3d!%20Quisiera%20solicitar%20la%20lista%20de%20precios%20mayoristas%20para%20mi%20local%20.utm_source=cstore3d&utm_medium=whatsapp&utm_campaign=tools-artesano-lanzamiento`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 bg-[#282E3A] hover:bg-[#333538] text-[#4edea3] font-semibold text-xs rounded-xl transition-colors flex items-center justify-center gap-2 border border-[#3A4356]"
                >
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  <span>Hablar directo por WhatsApp</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
