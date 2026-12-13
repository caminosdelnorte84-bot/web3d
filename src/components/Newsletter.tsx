import React, { useState } from 'react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section className="w-full bg-[#0F1218] py-12 sm:py-14 mt-4 border-t border-[#242B38]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto text-center space-y-4">
          <span className="text-[#FF4D52] text-xs font-semibold block">
            Club Cstore.3d
          </span>
          <h2 className="text-headline-lg text-[#F8FAFC]">
            Recibí lanzamientos y ofertas exclusivas
          </h2>
          <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
            Enterate antes de los nuevos modelos FDM, figuras de resina 8K y promociones de temporada directo en tu correo.
          </p>

          {submitted ? (
            <div className="p-4 bg-[#00E599]/10 border border-[#00E599]/30 rounded-xl text-[#00E599] text-xs sm:text-sm font-medium max-w-md mx-auto flex items-center justify-center gap-2 animate-fadeIn">
              <span className="material-symbols-outlined text-[19px]">check_circle</span>
              ¡Gracias por unirte al Club Cstore.3d! Cupón de bienvenida enviado.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-2 max-w-md mx-auto pt-2">
              <div className="relative w-full">
                <span className="material-symbols-outlined absolute left-3.5 top-3 text-[#64748B] text-[19px]">
                  mail
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Tu correo electrónico..."
                  required
                  className="w-full h-11 pl-10 pr-4 rounded-lg bg-[#151922] text-[#F8FAFC] text-xs sm:text-sm placeholder:text-[#64748B] focus:outline-none focus:border-[#FF4D52] border border-[#242B38]"
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto h-11 px-5 bg-[#FF4D52] hover:bg-[#e63c41] text-white font-semibold text-xs sm:text-sm rounded-lg transition-colors flex items-center justify-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap"
              >
                <span>Suscribirme</span>
                <span className="material-symbols-outlined text-[17px]">send</span>
              </button>
            </form>
          )}

          <p className="text-[11px] text-[#64748B] pt-1">
            Sin spam. Solo modelos nuevos y reposiciones de stock.
          </p>
        </div>
      </div>
    </section>
  );
};
