import React from 'react';

interface MobileBottomNavProps {
  cartCount: number;
  wishlistCount: number;
  onGoHome: () => void;
  onGoCatalog: () => void;
  onOpenCustomizer: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  cartCount,
  wishlistCount,
  onGoHome,
  onGoCatalog,
  onOpenCustomizer,
  onOpenWishlist,
  onOpenCart,
}) => {
  return (
    <nav
      aria-label="Navegación móvil"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-[#11141B]/95 backdrop-blur-xl border-t border-[#242B38] px-2 flex items-center justify-around"
    >
      <button
        type="button"
        onClick={onGoHome}
        className="flex flex-col items-center justify-center min-w-[56px] min-h-[44px] text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
      >
        <span className="material-symbols-outlined text-[20px]">home</span>
        <span className="text-[10px] font-medium mt-0.5">Inicio</span>
      </button>

      <button
        type="button"
        onClick={onGoCatalog}
        className="flex flex-col items-center justify-center min-w-[56px] min-h-[44px] text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
      >
        <span className="material-symbols-outlined text-[20px]">grid_view</span>
        <span className="text-[10px] font-medium mt-0.5">Catálogo</span>
      </button>

      <button
        type="button"
        onClick={onOpenCustomizer}
        className="flex flex-col items-center justify-center min-w-[60px] min-h-[44px] text-[#FF4D52] transition-colors cursor-pointer"
      >
        <span className="material-symbols-outlined text-[22px]">view_in_ar</span>
        <span className="text-[10px] font-semibold mt-0.5">Cotizar 3D</span>
      </button>

      <button
        type="button"
        onClick={onOpenWishlist}
        className="relative flex flex-col items-center justify-center min-w-[56px] min-h-[44px] text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
      >
        <span className="material-symbols-outlined text-[20px]">favorite</span>
        <span className="text-[10px] font-medium mt-0.5">Favoritos</span>
        {wishlistCount > 0 && (
          <span className="absolute top-1 right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#FF4D52] text-white text-[9px] font-bold font-mono tabular-nums flex items-center justify-center">
            {wishlistCount}
          </span>
        )}
      </button>

      <button
        type="button"
        onClick={onOpenCart}
        className="relative flex flex-col items-center justify-center min-w-[56px] min-h-[44px] text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
      >
        <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
        <span className="text-[10px] font-medium mt-0.5">Carrito</span>
        {cartCount > 0 && (
          <span className="absolute top-1 right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#00E599] text-[#052014] text-[9px] font-bold font-mono tabular-nums flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </button>
    </nav>
  );
};
