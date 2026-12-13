import React from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      <div className="relative bg-[#1F242D] border border-[#3A4356] rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-5 bg-[#161920] border-b border-[#262C38] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#4edea3] text-[22px]">contact_support</span>
            <h2 className="text-base font-bold text-white font-['Space_Grotesk']">
              Contacto y Showroom Cstore.3d
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#94A3B8] hover:text-white rounded-lg hover:bg-[#282E3A] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-xs">
          {/* Showroom Box */}
          <div className="p-4 bg-[#161920] rounded-xl border border-[#262C38] space-y-2">
            <h3 className="text-sm font-bold text-white font-['Space_Grotesk'] flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[#7df4ff] text-[18px]">storefront</span>
              Showroom Delta Tigre
            </h3>
            <p className="text-[#94A3B8] leading-relaxed">
              Vení a conocer en persona nuestras piezas gigantes de 1.30m, mates terminados y catálogo completo en Tigre, Buenos Aires.
            </p>
            <div className="pt-1 text-[#00E599] font-medium">
              Miércoles a Domingos: 10:00 a 19:00 hs
            </div>
          </div>

          {/* Quick FAQ Accordion items */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-['Space_Grotesk']">
              Preguntas Frecuentes
            </h4>

            <div className="p-3 bg-[#161920] rounded-lg border border-[#262C38]">
              <span className="font-bold text-white block mb-1">
                ¿Los mates son seguros para tomar mate caliente?
              </span>
              <p className="text-[#94A3B8] leading-relaxed">
                ¡Totalmente! Todos nuestros mates vienen con un vaso térmico interno de polipropileno inyectado (BPA Free) desmontable, apto para consumo de alimentos con agua hirviendo.
              </p>
            </div>

            <div className="p-3 bg-[#161920] rounded-lg border border-[#262C38]">
              <span className="font-bold text-white block mb-1">
                ¿Hacen envíos al interior del país?
              </span>
              <p className="text-[#94A3B8] leading-relaxed">
                Sí, enviamos a todas las provincias argentinas mediante Correo Argentino a domicilio o sucursal. Los embalajes cuentan con protección de burbuja triple y caja reforzada.
              </p>
            </div>

            <div className="p-3 bg-[#161920] rounded-lg border border-[#262C38]">
              <span className="font-bold text-white block mb-1">
                ¿Puedo encargar una figura personalizada que no esté en la web?
              </span>
              <p className="text-[#94A3B8] leading-relaxed">
                ¡Sí! Hacemos cotizaciones personalizadas a partir de archivos STL o imágenes de referencia tanto en filamento como en resina de alta definición.
              </p>
            </div>
          </div>

          {/* Direct WhatsApp CTA */}
          <a
            href="https://wa.me/541138226627?text=Hola%20Cstore.3d!%20Tengo%20una%20consulta%20técnica%20sobre%20impresión%203D .utm_source=cstore3d&utm_medium=whatsapp&utm_campaign=sublimacion-tazas"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 bg-[#4edea3] hover:bg-[#38cb8f] text-[#003824] font-bold rounded-xl flex items-center justify-center gap-2 transition-colors font-['Space_Grotesk']"
          >
            <span className="material-symbols-outlined text-[20px]">chat</span>
            <span>Chatear por WhatsApp (+54 9 11 3822-6627)</span>
          </a>
        </div>
      </div>
    </div>
  );
};





