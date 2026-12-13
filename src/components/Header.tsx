import React, { useState, useRef, useEffect } from 'react';
import { Product } from '../types.ts';
import { ProductImage } from './ProductImage.tsx';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  wishlistCount: number;
  onOpenWishlist: () => void;
  activeCategory: string;
  onSelectCategory: (categorySlug: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenMayorista: () => void;
  onOpenContacto: () => void;
  onOpenAccount: () => void;
  onOpenCustomizer: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  wishlistCount,
  onOpenWishlist,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onOpenMayorista,
  onOpenContacto,
  onOpenAccount,
  onOpenCustomizer,
  products,
  onSelectProduct,
  onAddToCart,
}) => {
  const [showPromoBar, setShowPromoBar] = useState(true);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const POPULAR_SEARCHES = [
    'Goku SS1 1.30m',
    'Mate Luffy',
    'Soporte Deadpool',
    'Maceta Bulbasaur',
    'Dummy 13',
    'Figura Chimuelo',
    'Lámpara Bellsprout',
  ];

  const CATEGORY_TAGS = [
    { label: 'Mates 3D', slug: 'mates-3d', icon: 'local_cafe' },
    { label: 'Figuras Gran Escala', slug: 'figuras-gran-escala', icon: 'view_in_ar' },
    { label: 'Soportes Gamer', slug: 'soportes-y-stands', icon: 'sports_esports' },
    { label: 'Macetas 3D', slug: 'macetas', icon: 'potted_plant' },
    { label: 'Lámparas LED', slug: 'lamparas', icon: 'lightbulb' },
    { label: 'Siluetas Pared', slug: 'siluetas-de-pared', icon: 'wallpaper' },
  ];

  const q = searchQuery.trim().toLowerCase();

  const filteredSuggestions = q
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
    : [];

  const displayedProducts = filteredSuggestions.slice(0, 5);

  const matchedCategories = q
    ? CATEGORY_TAGS.filter(
        (cat) =>
          cat.label.toLowerCase().includes(q) ||
          cat.slug.toLowerCase().includes(q)
      )
    : [];

  useEffect(() => {
    setSelectedIndex(-1);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSearchDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSearchDropdown) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev < displayedProducts.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev > 0 ? prev - 1 : displayedProducts.length - 1
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && selectedIndex < displayedProducts.length) {
        onSelectProduct(displayedProducts[selectedIndex]);
        setShowSearchDropdown(false);
      } else {
        setShowSearchDropdown(false);
        const el = document.getElementById('catalogo');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (e.key === 'Escape') {
      setShowSearchDropdown(false);
      inputRef.current?.blur();
    }
  };

  const highlightMatch = (text: string, query: string) => {
    if (!query.trim()) return text;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
    return (
      <>
        {parts.map((part, i) =>
          part.toLowerCase() === query.toLowerCase() ? (
            <mark
              key={i}
              className="bg-transparent text-[#FF4D52] font-bold underline decoration-[#FF4D52]/40"
            >
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </>
    );
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0B0D11]/95 backdrop-blur-xl border-b border-[#242B38]">
      {/* Slim Dismissible Promo Strip (<= 32px) */}
      {showPromoBar && (
        <div className="bg-[#11141B] h-8 px-4 sm:px-8 flex items-center justify-center relative border-b border-[#1E2430] text-[11px] font-medium text-[#94A3B8]">
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar whitespace-nowrap pr-6">
            <span>Envíos a todo el país</span>
            <span aria-hidden="true" className="text-[#364054]">·</span>
            <span className="text-[#00E599] font-semibold">3 cuotas sin interés</span>
            <span aria-hidden="true" className="text-[#364054]">·</span>
            <span className="hidden sm:inline">15% OFF transferencia</span>
            <span aria-hidden="true" className="hidden sm:inline text-[#364054]">·</span>
            <button
              type="button"
              onClick={onOpenMayorista}
              className="text-[#7df4ff] hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              Venta mayorista
            </button>
          </div>
          <button
            type="button"
            onClick={() => setShowPromoBar(false)}
            className="absolute right-3 text-[#64748B] hover:text-white p-1 cursor-pointer"
            aria-label="Cerrar aviso"
          >
            <span className="material-symbols-outlined text-[14px]">close</span>
          </button>
        </div>
      )}

      {/* Main App Bar */}
      <div className="h-[68px] max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            onSelectCategory('inicio');
            onSearchChange('');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 shrink-0 cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#FF4D52] rounded-md"
        >
          <span className="font-display font-extrabold tracking-tight text-xl sm:text-2xl leading-none whitespace-nowrap">
            <span className="text-white">CSTORE.</span>
            <span className="text-[#FF4D52]">3D</span>
          </span>
        </button>

        {/* Zone 2: Dynamic App Search Bar */}
        <div ref={searchRef} className="flex-1 max-w-xl relative">
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-3.5 text-[#64748B] text-[19px] pointer-events-none">
              search
            </span>
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setShowSearchDropdown(true);
              }}
              onFocus={() => setShowSearchDropdown(true)}
              onKeyDown={handleKeyDown}
              placeholder="Buscá figuras, mates 3D, macetas, soportes..."
              aria-label="Buscar productos 3D"
              className="w-full h-10 pl-10 pr-20 bg-[#151922] rounded-lg text-[13px] text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#FF4D52] border border-[#242B38] focus:border-[#FF4D52] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  inputRef.current?.focus();
                }}
                className="absolute right-16 text-[#64748B] hover:text-white p-1 cursor-pointer"
                title="Limpiar búsqueda"
                aria-label="Limpiar búsqueda"
              >
                <span className="material-symbols-outlined text-[16px]">close</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setShowSearchDropdown(false);
                const el = document.getElementById('catalogo');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="absolute right-1.5 px-2.5 py-1 bg-[#232A3A] hover:bg-[#FF4D52] text-[#94A3B8] hover:text-white text-[11px] font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              Buscar
            </button>
          </div>

          {/* Dynamic Search Suggestions Dropdown */}
          {showSearchDropdown && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-[#1A1F2B] border border-[#364054] rounded-xl shadow-2xl overflow-hidden z-50 max-h-[460px] flex flex-col animate-fadeIn">
              {!searchQuery.trim() ? (
                <div className="p-4 space-y-4 overflow-y-auto">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-white mb-2.5">
                      <span className="material-symbols-outlined text-[#FF4D52] text-[17px]">trending_up</span>
                      <span>Búsquedas populares</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {POPULAR_SEARCHES.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => {
                            onSearchChange(term);
                            setShowSearchDropdown(true);
                          }}
                          className="px-2.5 py-1 text-xs rounded-md bg-[#11141B] hover:bg-[#232A3A] text-[#94A3B8] hover:text-white border border-[#242B38] transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap"
                        >
                          <span className="material-symbols-outlined text-[13px] text-[#FF4D52]">search</span>
                          <span>{term}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#242B38]">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-white mb-2.5">
                      <span className="material-symbols-outlined text-[#7df4ff] text-[17px]">category</span>
                      <span>Explorar por categoría</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {CATEGORY_TAGS.map((cat) => (
                        <button
                          key={cat.slug}
                          type="button"
                          onClick={() => {
                            onSelectCategory(cat.slug);
                            setShowSearchDropdown(false);
                            const el = document.getElementById('catalogo');
                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="p-2 bg-[#11141B] hover:bg-[#232A3A] rounded-lg border border-[#242B38] flex items-center gap-2 text-xs text-[#E6E9F0] transition-colors cursor-pointer text-left"
                        >
                          <span className="material-symbols-outlined text-[16px] text-[#00E599] shrink-0">
                            {cat.icon}
                          </span>
                          <span className="truncate">{cat.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col flex-1 overflow-hidden">
                  <div className="px-3.5 py-2.5 bg-[#11141B] border-b border-[#242B38] flex items-center justify-between text-xs text-[#94A3B8]">
                    <span className="flex items-center gap-1.5 font-medium">
                      <span className="material-symbols-outlined text-[#FF4D52] text-[16px]">manage_search</span>
                      Resultados para <strong className="text-white">"{searchQuery}"</strong> ({filteredSuggestions.length})
                    </span>
                    <span className="text-[11px] text-[#64748B] hidden sm:inline">
                      ↑ ↓ navegar · Enter abrir
                    </span>
                  </div>

                  <div className="overflow-y-auto max-h-[340px]">
                    {matchedCategories.length > 0 && (
                      <div className="p-2.5 bg-[#151922] border-b border-[#242B38]">
                        <span className="text-[11px] font-semibold text-[#64748B] block mb-1.5 px-1">
                          Categorías coincidentes
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {matchedCategories.map((cat) => (
                            <button
                              key={cat.slug}
                              type="button"
                              onClick={() => {
                                onSelectCategory(cat.slug);
                                setShowSearchDropdown(false);
                                const el = document.getElementById('catalogo');
                                if (el) el.scrollIntoView({ behavior: 'smooth' });
                              }}
                              className="px-2.5 py-1 text-xs rounded-md bg-[#232A3A] hover:bg-[#FF4D52] hover:text-white text-[#7df4ff] border border-[#364054] transition-colors cursor-pointer flex items-center gap-1 font-medium whitespace-nowrap"
                            >
                              <span className="material-symbols-outlined text-[14px]">{cat.icon}</span>
                              <span>Ir a {cat.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {displayedProducts.length > 0 ? (
                      <div className="divide-y divide-[#242B38]">
                        {displayedProducts.map((product, index) => {
                          const isSelected = selectedIndex === index;
                          return (
                            <div
                              key={product.id}
                              className={`p-2.5 flex items-center gap-3 transition-colors text-left cursor-pointer group ${
                                isSelected ? 'bg-[#232A3A]' : 'hover:bg-[#232A3A]/70'
                              }`}
                              onClick={() => {
                                onSelectProduct(product);
                                setShowSearchDropdown(false);
                              }}
                            >
                              <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#11141B] shrink-0 border border-[#242B38]">
                                <ProductImage
                                  src={product.image}
                                  alt={product.name}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                />
                              </div>

                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-semibold text-white truncate group-hover:text-[#FF4D52] transition-colors">
                                  {highlightMatch(product.name, searchQuery)}
                                </p>
                                <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-[#94A3B8]">
                                  <span className="truncate">{product.category}</span>
                                  {product.freeShipping && (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span className="text-[#00E599] font-medium shrink-0">Envío gratis</span>
                                    </>
                                  )}
                                </div>
                              </div>

                              <div className="flex items-center gap-2.5 shrink-0">
                                <div className="text-right">
                                  <span className="text-xs sm:text-sm font-bold text-white font-mono tabular-nums block">
                                    ${product.price.toLocaleString('es-AR')}
                                  </span>
                                  <span className="text-[10px] text-[#00E599] block">
                                    3 cuotas sin interés
                                  </span>
                                </div>

                                {onAddToCart && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onAddToCart(product);
                                    }}
                                    className="w-9 h-9 rounded-lg bg-[#11141B] hover:bg-[#FF4D52] text-[#94A3B8] hover:text-white flex items-center justify-center transition-colors cursor-pointer border border-[#364054]"
                                    title="Agregar al carrito"
                                    aria-label={`Agregar ${product.name} al carrito`}
                                  >
                                    <span className="material-symbols-outlined text-[18px]">
                                      add_shopping_cart
                                    </span>
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="p-6 text-center space-y-3">
                        <div className="w-11 h-11 rounded-full bg-[#11141B] text-[#64748B] flex items-center justify-center mx-auto border border-[#242B38]">
                          <span className="material-symbols-outlined text-[22px]">search_off</span>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">
                            No encontramos artículos para "{searchQuery}"
                          </p>
                          <p className="text-[11px] text-[#94A3B8] mt-1">
                            Probá con "Goku", "Mate", "Maceta", "Soporte" o "Dummy 13".
                          </p>
                        </div>
                        <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                          {['Goku', 'Mate Luffy', 'Maceta', 'Soporte', 'Dummy 13'].map((chip) => (
                            <button
                              key={chip}
                              type="button"
                              onClick={() => {
                                onSearchChange(chip);
                                inputRef.current?.focus();
                              }}
                              className="px-2.5 py-1 text-[11px] rounded bg-[#11141B] hover:bg-[#232A3A] text-[#7df4ff] border border-[#242B38] cursor-pointer"
                            >
                              {chip}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {filteredSuggestions.length > 0 && (
                    <div className="p-2.5 bg-[#11141B] border-t border-[#242B38]">
                      <button
                        type="button"
                        onClick={() => {
                          setShowSearchDropdown(false);
                          const el = document.getElementById('catalogo');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="w-full py-2 px-3 rounded-lg bg-[#232A3A] hover:bg-[#FF4D52] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>Ver todos los {filteredSuggestions.length} resultados en el catálogo</span>
                        <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Zone 3: App Navigation Links & Actions */}
        <div className="flex items-center gap-2 lg:gap-4 shrink-0">
          <nav className="hidden xl:flex items-center gap-5 text-xs font-medium text-[#94A3B8] mr-1">
            <button
              type="button"
              onClick={() => {
                onSelectCategory('inicio');
                const el = document.getElementById('catalogo');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Catálogo
            </button>
            <button
              type="button"
              onClick={onOpenCustomizer}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Cotizador 3D
            </button>
            <button
              type="button"
              onClick={onOpenMayorista}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Mayorista
            </button>
            <button
              type="button"
              onClick={onOpenContacto}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Showroom
            </button>
          </nav>

          {/* Primary Action: Cotizar STL (desktop/tablet) */}
          <button
            type="button"
            onClick={onOpenCustomizer}
            className="hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FF4D52] hover:bg-[#e63c41] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[17px]">view_in_ar</span>
            <span>Pedido 3D</span>
          </button>

          {/* Wishlist Button */}
          <button
            type="button"
            onClick={onOpenWishlist}
            className="hidden sm:flex relative items-center justify-center w-10 h-10 rounded-lg bg-[#151922] hover:bg-[#232A3A] text-white transition-colors border border-[#242B38] cursor-pointer group shrink-0"
            aria-label="Ver lista de deseos"
            title="Lista de Deseos"
          >
            <span
              className={`material-symbols-outlined text-[20px] transition-colors ${
                wishlistCount > 0 ? 'text-[#FF4D52]' : 'text-[#94A3B8] group-hover:text-[#FF4D52]'
              }`}
            >
              {wishlistCount > 0 ? 'favorite' : 'favorite_border'}
            </span>
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF4D52] text-white text-[10px] font-bold font-mono tabular-nums flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Button */}
          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-[#151922] hover:bg-[#232A3A] text-white transition-colors border border-[#242B38] cursor-pointer shrink-0"
            aria-label="Abrir carrito"
            title="Carrito de Compras"
          >
            <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#00E599] text-[#052014] text-[10px] font-bold font-mono tabular-nums flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Account Button */}
          <button
            type="button"
            onClick={onOpenAccount}
            className="hidden sm:flex items-center justify-center w-10 h-10 rounded-lg bg-[#151922] hover:bg-[#232A3A] text-[#94A3B8] hover:text-white transition-colors border border-[#242B38] cursor-pointer shrink-0"
            aria-label="Mi cuenta"
            title="Mi Cuenta"
          >
            <span className="material-symbols-outlined text-[20px]">person</span>
          </button>
        </div>
      </div>
    </header>
  );
};
