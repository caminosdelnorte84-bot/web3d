import React, { useState } from 'react';
import { Product } from '../types.ts';
import { ProductImage } from './ProductImage.tsx';
import heroCyberpunkBanner from '../assets/images/hero_cyberpunk_banner_1797173329409.jpg';

interface HeroProps {
  onExploreClick: () => void;
  onOpenCustomizer: () => void;
  onQuickView: (product: Product) => void;
  showcaseProducts: Product[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (product: Product) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreClick,
  onOpenCustomizer,
  onQuickView,
  showcaseProducts,
  isFavorite,
  onToggleFavorite,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentProduct = showcaseProducts[activeSlide] || showcaseProducts[0];

  if (!currentProduct) return null;

  const isFav = isFavorite(currentProduct.id);

  return (
    <section className="relative w-full overflow-hidden bg-[#0B0D11] border-b border-[#242B38]">
      {/* Desktop Full-Bleed AI Hero Banner Backdrop */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none select-none">
        <ProductImage
          src={heroCyberpunkBanner}
          alt="Coleccionables e impresiones 3D cyberpunk en alta resolución: máscara oni ciberpunk, busto mecha y diorama urbano en estudio"
          loading="eager"
          fallbackLabel="Cstore.3d · Coleccionables 3D Cyberpunk"
          className="w-full h-full object-cover object-right"
        />
        {/* Measured contrast scrims preserving legibility on the left and showcasing figures on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D11] via-[#0B0D11]/90 via-45% to-[#0B0D11]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D11] via-transparent to-[#0B0D11]/45" />
      </div>

      {/* Mobile / Tablet 16:9 Banner Showcase */}
      <div className="lg:hidden relative w-full aspect-[16/9] max-h-[320px] overflow-hidden bg-[#0B0D11]">
        <ProductImage
          src={heroCyberpunkBanner}
          alt="Coleccionables e impresiones 3D cyberpunk en alta resolución: máscara oni ciberpunk, busto mecha y diorama urbano en estudio"
          loading="eager"
          fallbackLabel="Cstore.3d · Coleccionables 3D Cyberpunk"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D11] via-[#0B0D11]/20 to-transparent" />
      </div>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-6 sm:py-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left Column: Editorial Headline & Primary Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              {/* Unboxed Clean Metadata Line */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                <span className="text-[#00E599] font-semibold">3 cuotas sin interés</span>
                <span aria-hidden="true" className="text-[#364054]">·</span>
                <span>15% OFF transferencia</span>
                <span aria-hidden="true" className="text-[#364054]">·</span>
                <span>Envíos a todo el país</span>
              </div>

              <h1 className="text-display-hero text-[#F8FAFC] max-w-2xl">
                Objetos y figuras 3D con <span className="text-[#FF4D52]">acabado de estudio</span>
              </h1>

              <p className="text-[#CBD5E1] text-base sm:text-[17px] max-w-xl leading-relaxed">
                Coleccionables cyberpunk, figuras a gran escala, mates térmicos y piezas personalizadas impresas en resina 8K y filamento de alta densidad.
              </p>

              {/* Primary & Secondary Action Cluster */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onExploreClick}
                  className="flex items-center justify-center gap-2 px-6 py-3.5 bg-[#FF4D52] hover:bg-[#e63c41] text-white font-semibold text-sm rounded-lg transition-colors cursor-pointer whitespace-nowrap shadow-lg shadow-[#FF4D52]/20"
                >
                  <span>Explorar catálogo</span>
                  <span className="material-symbols-outlined text-[19px]">arrow_forward</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenCustomizer}
                  className="flex items-center justify-center gap-2 px-5 py-3.5 bg-[#151922]/90 backdrop-blur-md hover:bg-[#1E2432] text-[#F8FAFC] font-semibold text-sm rounded-lg border border-[#364054] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[#7df4ff] text-[19px]">view_in_ar</span>
                  <span>Cotizar pieza a medida</span>
                </button>
              </div>
            </div>

            {/* Clean Architectural Metrics Row */}
            <div className="pt-5 border-t border-[#242B38]/90 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <span className="block text-xl sm:text-2xl font-bold text-[#F8FAFC] font-mono tabular-nums">
                  +500
                </span>
                <span className="text-xs text-[#94A3B8]">Modelos en archivo</span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-bold text-[#00E599] font-mono tabular-nums">
                  1.30m
                </span>
                <span className="text-xs text-[#94A3B8]">Escala máxima</span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-bold text-[#F8FAFC] font-display">
                  Tigre, BA
                </span>
                <span className="text-xs text-[#94A3B8]">Showroom Delta</span>
              </div>
            </div>
          </div>

          {/* Right Column: Compact Floating Featured Drop Switcher leaving banner artwork open above */}
          <div className="lg:col-span-5 flex flex-col justify-end lg:pt-48">
            <div className="bg-[#0B0D11]/85 backdrop-blur-md rounded-xl p-3.5 border border-[#364054]/90 shadow-2xl space-y-3">
              {/* Active Drop Preview Row */}
              <div className="flex items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onQuickView(currentProduct)}
                  className="w-20 h-20 rounded-lg overflow-hidden bg-[#151922] border border-[#242B38] shrink-0 cursor-pointer group"
                >
                  <ProductImage
                    src={currentProduct.image}
                    alt={currentProduct.altText}
                    loading="eager"
                    fallbackLabel={currentProduct.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#7df4ff] truncate">
                      {currentProduct.badge || 'Destacado'} · {currentProduct.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(currentProduct)}
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                        isFav
                          ? 'bg-[#FF4D52] text-white'
                          : 'bg-[#151922] text-[#94A3B8] hover:text-[#FF4D52] border border-[#242B38]'
                      }`}
                      aria-label={isFav ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                    >
                      <span className="material-symbols-outlined text-[15px]">
                        {isFav ? 'favorite' : 'favorite_border'}
                      </span>
                    </button>
                  </div>

                  <p className="text-sm sm:text-base font-bold text-white truncate mt-0.5">
                    {currentProduct.name}
                  </p>

                  <div className="flex items-center justify-between gap-2 mt-1.5">
                    <span className="text-[#00E599] text-base sm:text-lg font-bold font-mono tabular-nums">
                      ${currentProduct.price.toLocaleString('es-AR')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onQuickView(currentProduct)}
                      className="px-3 py-1.5 rounded-lg bg-[#1F2533] hover:bg-[#FF4D52] text-white text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer shrink-0 border border-[#364054]"
                    >
                      <span className="material-symbols-outlined text-[15px]">visibility</span>
                      <span>Ver ficha</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Interactive Drop Switcher Tabs */}
              {showcaseProducts.length > 1 && (
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#242B38]">
                  {showcaseProducts.slice(0, 3).map((item, idx) => {
                    const active = idx === activeSlide;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        className={`p-2 rounded-lg text-left transition-colors cursor-pointer border ${
                          active
                            ? 'bg-[#1F2533] border-[#FF4D52] text-white'
                            : 'bg-[#151922]/80 border-[#242B38] text-[#94A3B8] hover:text-white'
                        }`}
                      >
                        <span className="text-[10px] font-mono tabular-nums text-[#64748B] block">
                          0{idx + 1}
                        </span>
                        <span className="text-[11px] font-semibold block truncate">
                          {item.name.replace('Figura ', '').replace('Diorama ', '')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
