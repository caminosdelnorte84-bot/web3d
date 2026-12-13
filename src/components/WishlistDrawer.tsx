import React from 'react';
import { Product } from '../types.ts';
import { ProductImage } from './ProductImage.tsx';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onAddAllToCart: () => void;
  onClearWishlist: () => void;
  onQuickView: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  products,
  onRemoveFromWishlist,
  onAddToCart,
  onAddAllToCart,
  onClearWishlist,
  onQuickView,
}) => {
  if (!isOpen) return null;

  const totalValue = products.reduce((acc, p) => acc + p.price, 0);
  const itemsList = products
    .map((p) => `• ${p.name} ($${p.price.toLocaleString('es-AR')})`)
    .join('\n');
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(
    `¡Mirá mi lista de deseos en Cstore.3d!\n\n.utm_source=cstore3d&utm_medium=whatsapp&utm_campaign=impresion3d-lanzamiento\n\n${itemsList}\n\nTotal: $${totalValue.toLocaleString('es-AR')}`
  )}`;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-colors"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#161920] border-l border-[#262C38] flex flex-col shadow-2xl">
          {/* Header */}
          <div className="p-5 border-b border-[#262C38] flex items-center justify-between bg-[#1F242D]">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#ff5355] text-[24px]">
                favorite
              </span>
              <h2 className="text-base font-bold text-white font-['Space_Grotesk']">
                Lista de Deseos ({products.length})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-[#94A3B8] hover:text-white rounded-lg hover:bg-[#282E3A] transition-colors cursor-pointer"
              title="Cerrar lista de deseos"
            >
              <span className="material-symbols-outlined text-[22px]">close</span>
            </button>
          </div>

          {/* Quick Header Actions if items exist */}
          {products.length > 0 && (
            <div className="px-5 py-2.5 bg-[#1a1c1f] border-b border-[#262C38] flex items-center justify-between text-xs">
              <span className="text-[#94A3B8]">
                Guardados en tu dispositivo
              </span>
              <button
                onClick={onClearWishlist}
                className="text-[#ff5355] hover:text-[#ff3b3e] text-[11px] font-semibold cursor-pointer transition-colors"
              >
                Vaciar lista
              </button>
            </div>
          )}

          {/* Wishlist Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {products.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#1F242D] flex items-center justify-center text-[#ff5355]/60 border border-[#262C38]">
                  <span className="material-symbols-outlined text-[36px]">heart_broken</span>
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                    Tu lista de deseos está vacía
                  </h3>
                  <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                    Hacé clic en el ícono de corazón <span className="text-[#ff5355]">♥</span> en cualquier producto para guardarlo aquí y comprarlo después.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 bg-[#ff5355] text-white text-xs font-bold rounded-lg hover:bg-[#ff3b3e] transition-colors cursor-pointer font-['Space_Grotesk']"
                >
                  Explorar Catálogo
                </button>
              </div>
            ) : (
              products.map((product) => (
                <div
                  key={product.id}
                  className="flex gap-3.5 p-3 rounded-xl bg-[#1F242D] border border-[#262C38] hover:border-[#3A4356] transition-colors group"
                >
                  <div
                    onClick={() => {
                      onQuickView(product);
                      onClose();
                    }}
                    className="w-16 h-16 rounded-lg overflow-hidden bg-[#0D0F12] flex-shrink-0 cursor-pointer hover:opacity-90 transition-opacity"
                  >
                    <ProductImage
                      src={product.image}
                      alt={product.name}
                      fallbackLabel={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <div>
                        <span className="text-[10px] text-[#64748B] uppercase tracking-wider block">
                          {product.category}
                        </span>
                        <h4
                          onClick={() => {
                            onQuickView(product);
                            onClose();
                          }}
                          className="text-xs font-bold text-white truncate cursor-pointer hover:text-[#ff5355] transition-colors"
                        >
                          {product.name}
                        </h4>
                      </div>
                      <button
                        onClick={() => onRemoveFromWishlist(product.id)}
                        className="text-[#64748B] hover:text-[#ff5355] transition-colors p-1 cursor-pointer"
                        title="Quitar de la lista de deseos"
                      >
                        <span className="material-symbols-outlined text-[16px]">close</span>
                      </button>
                    </div>

                    <div className="flex items-baseline justify-between mt-1">
                      <span className="text-xs font-bold text-white font-['Space_Grotesk']">
                        ${product.price.toLocaleString('es-AR')},00
                      </span>
                      <span className="text-[10px] text-[#00E599]">
                        3 cuotas sin interés
                      </span>
                    </div>

                    <div className="mt-2.5 flex items-center gap-2">
                      <button
                        onClick={() => onAddToCart(product)}
                        className="flex-1 py-1.5 bg-[#ff5355] hover:bg-[#ff3b3e] text-white text-[11px] font-bold rounded-md transition-colors flex items-center justify-center gap-1 cursor-pointer font-['Space_Grotesk'] shadow-sm"
                      >
                        <span className="material-symbols-outlined text-[14px]">add_shopping_cart</span>
                        <span>Mover al Carrito</span>
                      </button>
                      <button
                        onClick={() => {
                          onQuickView(product);
                          onClose();
                        }}
                        className="p-1.5 bg-[#282E3A] hover:bg-[#333538] text-[#94A3B8] hover:text-white rounded-md transition-colors cursor-pointer"
                        title="Ver detalles"
                      >
                        <span className="material-symbols-outlined text-[16px]">visibility</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer with actions when items exist */}
          {products.length > 0 && (
            <div className="p-5 bg-[#1F242D] border-t border-[#262C38] space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#94A3B8]">Valor total de guardados:</span>
                <span className="text-base font-bold text-white font-['Space_Grotesk'] text-[#00E599]">
                  ${totalValue.toLocaleString('es-AR')},00
                </span>
              </div>

              <button
                onClick={onAddAllToCart}
                className="w-full py-3 bg-[#ff5355] hover:bg-[#ff3b3e] text-white font-bold text-xs sm:text-sm rounded-xl transition-colors shadow-lg shadow-[#ff5355]/25 flex items-center justify-center gap-2 cursor-pointer font-['Space_Grotesk']"
              >
                <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
                <span>Agregar Todos al Carrito</span>
              </button>

              <a
                href={shareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-[#282E3A] hover:bg-[#333538] text-[#4edea3] font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 border border-[#3A4356]"
              >
                <span className="material-symbols-outlined text-[18px]">share</span>
                <span>Compartir mi Lista por WhatsApp</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

