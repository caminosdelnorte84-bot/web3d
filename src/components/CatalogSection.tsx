import React from 'react';
import { Product } from '../types.ts';
import { CATEGORIES } from '../data/products.ts';
import { ProductCard } from './ProductCard.tsx';

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc';

interface CatalogSectionProps {
  products: Product[];
  activeCategory: string;
  onSelectCategory: (slug: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onlyFreeShipping: boolean;
  onToggleFreeShipping: () => void;
  onlyFavorites: boolean;
  onToggleOnlyFavorites: () => void;
  searchQuery: string;
  onClearFilters: () => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  wishlist: string[];
  onToggleFavorite: (product: Product) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  products,
  activeCategory,
  onSelectCategory,
  sortBy,
  onSortChange,
  onlyFreeShipping,
  onToggleFreeShipping,
  onlyFavorites,
  onToggleOnlyFavorites,
  searchQuery,
  onClearFilters,
  onAddToCart,
  onQuickView,
  wishlist,
  onToggleFavorite,
}) => {
  const hasActiveFilters =
    activeCategory !== 'inicio' ||
    Boolean(searchQuery.trim()) ||
    onlyFreeShipping ||
    onlyFavorites;

  return (
    <section
      className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 w-full"
      id="catalogo"
    >
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
        <div>
          <span className="text-[#FF4D52] text-xs font-semibold block">
            {searchQuery.trim()
              ? `Resultados para "${searchQuery}"`
              : 'Catálogo interactivo'}
          </span>
          <h2 className="text-headline-lg text-[#F8FAFC] mt-1">
            {activeCategory === 'inicio'
              ? 'Explorar Piezas 3D'
              : CATEGORIES.find((c) => c.slug === activeCategory)?.name || 'Catálogo'}
          </h2>
        </div>

        <div className="flex items-center gap-3 text-xs text-[#94A3B8]">
          <span className="font-mono tabular-nums">
            {products.length} {products.length === 1 ? 'producto' : 'productos'}
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="text-[#FF4D52] hover:underline font-medium cursor-pointer whitespace-nowrap"
            >
              Limpiar filtros
            </button>
          )}
        </div>
      </div>

      {/* App-Style Category Tabs + Filters Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-6 mb-6 border-b border-[#242B38]">
        {/* Scrollable Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filtrar por categoría"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.slug;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => onSelectCategory(cat.slug)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#FF4D52] text-white'
                    : 'bg-[#151922] text-[#94A3B8] hover:text-white border border-[#242B38]'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Filter Chips & Sort Control */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleFreeShipping}
            className={`px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
              onlyFreeShipping
                ? 'bg-[#00E599]/15 text-[#00E599] border-[#00E599]/40'
                : 'bg-[#151922] text-[#94A3B8] hover:text-white border-[#242B38]'
            }`}
          >
            <span className="material-symbols-outlined text-[15px]">local_shipping</span>
            <span>Envío gratis</span>
          </button>

          <button
            type="button"
            onClick={onToggleOnlyFavorites}
            className={`px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
              onlyFavorites
                ? 'bg-[#FF4D52]/15 text-[#FF4D52] border-[#FF4D52]/40'
                : 'bg-[#151922] text-[#94A3B8] hover:text-white border-[#242B38]'
            }`}
          >
            <span className="material-symbols-outlined text-[15px]">favorite</span>
            <span>Favoritos</span>
          </button>

          <div className="relative">
            <label htmlFor="catalog-sort" className="sr-only">
              Ordenar productos
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="h-[34px] pl-3 pr-8 bg-[#151922] border border-[#242B38] rounded-lg text-xs font-medium text-[#E6E9F0] focus:outline-none focus:border-[#FF4D52] cursor-pointer"
            >
              <option value="featured">Destacados</option>
              <option value="newest">Novedades</option>
              <option value="price-asc">Menor precio</option>
              <option value="price-desc">Mayor precio</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={(p) => onAddToCart(p)}
              onQuickView={(p) => onQuickView(p)}
              isFavorite={wishlist.includes(product.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center space-y-4 bg-[#151922] rounded-xl border border-[#242B38]">
          <div className="w-14 h-14 rounded-full bg-[#0F1218] text-[#64748B] flex items-center justify-center mx-auto border border-[#242B38]">
            <span className="material-symbols-outlined text-[28px]">search_off</span>
          </div>
          <div>
            <h3 className="text-base font-bold text-white">
              No encontramos productos con esos filtros
            </h3>
            <p className="text-xs text-[#94A3B8] mt-1">
              Probá limpiar la búsqueda o seleccionar otra categoría.
            </p>
          </div>
          <button
            type="button"
            onClick={onClearFilters}
            className="px-5 py-2.5 bg-[#FF4D52] hover:bg-[#e63c41] text-white text-xs font-semibold rounded-lg cursor-pointer transition-colors"
          >
            Ver todo el catálogo
          </button>
        </div>
      )}
    </section>
  );
};
