import React from 'react';
import { Product } from '../types.ts';
import { ProductImage } from './ProductImage.tsx';

interface FeaturedMuseumProps {
  museumProducts: Product[];
  deskProducts: Product[];
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onDirectBuy: (product: Product) => void;
  isFavorite?: (id: string) => boolean;
  onToggleFavorite?: (product: Product) => void;
}

export const FeaturedMuseum: React.FC<FeaturedMuseumProps> = ({
  museumProducts,
  deskProducts,
  onAddToCart,
  onQuickView,
  onDirectBuy,
  isFavorite = () => false,
  onToggleFavorite,
}) => {
  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 w-full" id="destacados">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <span className="text-[#00E599] text-xs font-semibold block">
            Colección de Élite
          </span>
          <h2 className="text-headline-lg text-[#F8FAFC] mt-1">
            Destacados & Piezas de Museo
          </h2>
        </div>
        <p className="text-xs text-[#94A3B8]">
          Hasta <strong className="text-white">3 cuotas sin recargo</strong> con todas las tarjetas · Envío gratis asegurado
        </p>
      </div>

      {/* 3 Museum Scale Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {museumProducts.map((item) => (
          <article
            key={item.id}
            className="bg-[#151922] rounded-xl overflow-hidden flex flex-col border border-[#242B38] hover:border-[#364054] group transition-colors"
          >
            <div
              onClick={() => onQuickView(item)}
              className="relative aspect-[4/3] bg-[#0B0D11] overflow-hidden cursor-pointer"
            >
              {item.badge && (
                <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded bg-[#0B0D11]/85 backdrop-blur-sm text-white text-[10px] font-semibold uppercase tracking-wider border border-[#364054]">
                  {item.badge}
                </span>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite?.(item);
                }}
                className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer backdrop-blur-md border ${
                  isFavorite(item.id)
                    ? 'bg-[#FF4D52] text-white border-[#FF4D52]'
                    : 'bg-[#0B0D11]/80 text-[#94A3B8] border-[#364054] hover:text-[#FF4D52]'
                }`}
                aria-label={isFavorite(item.id) ? 'Quitar de favoritos' : 'Guardar en favoritos'}
              >
                <span className="material-symbols-outlined text-[17px]">
                  {isFavorite(item.id) ? 'favorite' : 'favorite_border'}
                </span>
              </button>
              <ProductImage
                src={item.image}
                alt={item.altText}
                fallbackLabel={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <span className="text-[#64748B] text-[11px] font-medium uppercase tracking-wider block">
                {item.category}
              </span>
              <h3
                onClick={() => onQuickView(item)}
                className="text-lg font-bold text-[#F8FAFC] mt-1 cursor-pointer hover:text-[#FF4D52] transition-colors"
              >
                {item.name}
              </h3>
              <p className="text-xs text-[#94A3B8] mt-1.5 leading-relaxed line-clamp-2">
                {item.description}
              </p>

              <div className="mt-4 pt-3 bg-[#0F1218] p-3 rounded-lg border border-[#242B38]">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xl font-bold text-[#F8FAFC] font-mono tabular-nums">
                    ${item.price.toLocaleString('es-AR')}
                  </span>
                  <span className="text-[11px] font-semibold text-[#00E599]">
                    Envío gratis
                  </span>
                </div>
                <p className="text-xs text-[#00E599] font-medium mt-1">
                  {item.installments}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  onClick={() => onDirectBuy(item)}
                  type="button"
                  className="flex-1 py-2.5 px-4 bg-[#FF4D52] hover:bg-[#e63c41] text-white text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[17px]">shopping_bag</span>
                  <span>Comprar ahora</span>
                </button>
                <a
                  href={`https://wa.me/541138226627?text=Hola!%20Me%20interesa%20la%20pieza%20de%20museo%20${encodeURIComponent(
                    item.name
                  )}%20($${item.price.toLocaleString('es-AR')})}&utm_source=cstore3d&utm_medium=whatsapp&utm_campaign=impresion3d-lanzamiento`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-[#232A3A] hover:bg-[#2E374C] text-[#4edea3] rounded-lg transition-colors border border-[#364054] flex items-center justify-center shrink-0"
                  title="Consultar detalles por WhatsApp"
                  aria-label="Consultar por WhatsApp"
                >
                  <span className="material-symbols-outlined text-[19px]">chat</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Secondary Desk Pieces Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        {deskProducts.map((mini) => (
          <article
            key={mini.id}
            className="p-3 bg-[#151922] rounded-xl flex flex-col border border-[#242B38] hover:border-[#364054] group hover:-translate-y-0.5 transition-colors duration-200"
          >
            <div
              onClick={() => onQuickView(mini)}
              className="relative w-full aspect-square rounded-lg overflow-hidden bg-[#0B0D11] mb-2.5 cursor-pointer"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite?.(mini);
                }}
                className={`absolute top-2 right-2 z-20 w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer backdrop-blur-md border ${
                  isFavorite(mini.id)
                    ? 'bg-[#FF4D52] text-white border-[#FF4D52]'
                    : 'bg-[#0B0D11]/80 text-[#94A3B8] border-[#364054] hover:text-[#FF4D52]'
                }`}
                aria-label={isFavorite(mini.id) ? 'Quitar de favoritos' : 'Guardar en favoritos'}
              >
                <span className="material-symbols-outlined text-[15px]">
                  {isFavorite(mini.id) ? 'favorite' : 'favorite_border'}
                </span>
              </button>

              <ProductImage
                src={mini.image}
                alt={mini.altText}
                fallbackLabel={mini.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
            </div>
            <span className="text-[11px] font-medium text-[#64748B] uppercase tracking-wider block truncate">
              {mini.category}
            </span>
            <h4
              onClick={() => onQuickView(mini)}
              className="text-xs sm:text-sm text-[#F8FAFC] font-semibold truncate mt-0.5 cursor-pointer hover:text-[#FF4D52] transition-colors"
            >
              {mini.name}
            </h4>
            <p className="text-base sm:text-lg font-bold text-white font-mono tabular-nums mt-1">
              ${mini.price.toLocaleString('es-AR')}
            </p>
            <span className="text-[11px] text-[#00E599] mt-0.5">Envío gratis</span>
            <button
              onClick={() => onAddToCart(mini)}
              type="button"
              className="mt-2.5 w-full py-2 bg-[#232A3A] hover:bg-[#FF4D52] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Agregar
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};





