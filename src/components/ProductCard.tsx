import React from 'react';
import { Product } from '../types.ts';
import { ProductImage } from './ProductImage.tsx';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number, selectedColor?: string, selectedSize?: string) => void;
  onQuickView: (product: Product) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onQuickView,
  isFavorite = false,
  onToggleFavorite,
}) => {
  return (
    <article className="flex flex-col bg-[#151922] rounded-xl p-3 border border-[#242B38] hover:border-[#364054] group hover:-translate-y-0.5 transition-colors duration-200">
      {/* 1:1 Image Frame */}
      <div
        onClick={() => onQuickView(product)}
        className="relative w-full aspect-square rounded-lg overflow-hidden bg-[#0B0D11] mb-3 cursor-pointer"
      >
        {product.badge && (
          <span className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded bg-[#0B0D11]/85 backdrop-blur-sm text-[#E6E9F0] text-[10px] font-semibold tracking-wider uppercase border border-[#364054]">
            {product.badge}
          </span>
        )}

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite?.(product);
          }}
          className={`absolute top-2 right-2 z-20 w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer backdrop-blur-md border ${
            isFavorite
              ? 'bg-[#FF4D52] text-white border-[#FF4D52]'
              : 'bg-[#0B0D11]/80 text-[#94A3B8] border-[#364054] hover:text-[#FF4D52]'
          }`}
          aria-label={isFavorite ? 'Quitar de lista de deseos' : 'Guardar en lista de deseos'}
          title={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
        >
          <span className="material-symbols-outlined text-[17px]">
            {isFavorite ? 'favorite' : 'favorite_border'}
          </span>
        </button>

        <ProductImage
          src={product.image}
          alt={product.altText}
          fallbackLabel={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Quick View Hover Pill */}
        <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <span className="px-2.5 py-1.5 bg-[#151922]/90 text-white rounded-md backdrop-blur text-[11px] font-semibold flex items-center gap-1 border border-[#364054]">
            <span className="material-symbols-outlined text-[15px]">visibility</span>
            Ver detalle
          </span>
        </div>
      </div>

      {/* Category & Title */}
      <span className="text-[#64748B] text-[11px] font-medium uppercase tracking-wider truncate block">
        {product.category}
      </span>
      <h3
        onClick={() => onQuickView(product)}
        className="text-[14px] text-[#F8FAFC] font-semibold line-clamp-1 mt-0.5 cursor-pointer hover:text-[#FF4D52] transition-colors"
        title={product.name}
      >
        {product.name}
      </h3>

      {/* Price & Installments */}
      <div className="mt-1.5 flex items-baseline gap-2">
        <p className="text-[#F8FAFC] text-[18px] font-bold font-mono tabular-nums">
          ${product.price.toLocaleString('es-AR')}
        </p>
        {product.originalPrice && (
          <span className="text-xs text-[#64748B] line-through font-mono tabular-nums">
            ${product.originalPrice.toLocaleString('es-AR')}
          </span>
        )}
      </div>

      <p className="text-[11px] text-[#00E599] font-medium mt-0.5 mb-3 truncate">
        {product.freeShipping ? 'Envío gratis · 3 cuotas s/i' : '3 cuotas sin interés'}
      </p>

      {/* Buy Button */}
      <button
        onClick={() => onAddToCart(product, 1, undefined, undefined)}
        className="mt-auto w-full py-2 px-3 bg-[#232A3A] hover:bg-[#FF4D52] text-[#F8FAFC] text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
        type="button"
      >
        <span className="material-symbols-outlined text-[17px]">add_shopping_cart</span>
        <span>Agregar</span>
      </button>
    </article>
  );
};
