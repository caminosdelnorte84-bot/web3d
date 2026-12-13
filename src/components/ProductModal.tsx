import React, { useState, useEffect, useMemo } from 'react';
import { Product } from '../types.ts';
import { ProductImage } from './ProductImage.tsx';
import {
  calculateShippingQuotes,
  getSavedPostalCode,
  normalizePostalCode,
  savePostalCode,
} from '../utils/shipping.ts';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, selectedColor?: string, selectedSize?: string) => void;
  onDirectBuy: (product: Product, quantity: number, selectedColor?: string, selectedSize?: string) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onDirectBuy,
  isFavorite = false,
  onToggleFavorite,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(undefined);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [addedToast, setAddedToast] = useState(false);
  const [postalInput, setPostalInput] = useState('');
  const [quotedPostalCode, setQuotedPostalCode] = useState('');
  const [shippingError, setShippingError] = useState<string | null>(null);

  useEffect(() => {
    setQuantity(1);
    setAddedToast(false);
    setSelectedColor(
      product?.colors && product.colors.length > 0 ? product.colors[0] : undefined
    );
    setSelectedSize(
      product?.sizes && product.sizes.length > 0 ? product.sizes[0] : undefined
    );
    const saved = getSavedPostalCode();
    setPostalInput(saved);
    setQuotedPostalCode(saved);
    setShippingError(null);
  }, [product]);

  const shippingQuote = useMemo(() => {
    if (!product || !quotedPostalCode) return null;
    return calculateShippingQuotes({
      postalCode: quotedPostalCode,
      singleProduct: { product, quantity },
    });
  }, [product, quantity, quotedPostalCode]);

  if (!product) return null;

  const installmentAmount = product.price / 3;
  const transferPrice = product.price * 0.85;

  const handleAdd = () => {
    if (!selectedColor && product.colors && product.colors.length > 0) {
      setShippingError(import.meta.env.VITE_COPY_TALLE_REQUERIDO || 'Por favor, elegí un color para el producto.');
      return;
    }
    if (!selectedSize && product.sizes && product.sizes.length > 0) {
      setShippingError(import.meta.env.VITE_COPY_TALLE_REQUERIDO || 'Por favor, elegí un talle para el producto.');
      return;
    }
    onAddToCart(product, quantity, selectedColor, selectedSize);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  const handleCalculateShipping = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = normalizePostalCode(postalInput);
    const result = calculateShippingQuotes({
      postalCode: clean,
      singleProduct: { product, quantity },
    });
    if (!result.valid) {
      setShippingError(result.error || 'Ingresá un Código Postal válido.');
      return;
    }
    setShippingError(null);
    setPostalInput(result.normalizedCode);
    setQuotedPostalCode(result.normalizedCode);
    savePostalCode(result.normalizedCode);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Dialog */}
      <div className="relative bg-[#1F242D] border border-[#3A4356] rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col md:flex-row">
        {/* Actions top right: Wishlist & Close */}
        <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleFavorite?.(product)}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer border border-[#3A4356] shadow ${
              isFavorite
                ? 'bg-[#ff5355] text-white hover:bg-[#ff3b3e] scale-105'
                : 'bg-[#161920]/80 text-[#94A3B8] hover:text-[#ff5355] hover:bg-[#161920]'
            }`}
            aria-label={isFavorite ? 'Quitar de lista de deseos' : 'Guardar en lista de deseos'}
            title={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
          >
            <span className={`material-symbols-outlined text-[18px] transition-transform ${isFavorite ? 'scale-110' : ''}`}>
              {isFavorite ? 'favorite' : 'favorite_border'}
            </span>
          </button>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#161920]/80 hover:bg-[#ff5355] text-white flex items-center justify-center transition-colors cursor-pointer border border-[#3A4356]"
            title="Cerrar ventana"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Left Column: Image Showcase */}
        <div className="md:w-1/2 bg-[#161920] relative flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-[#262C38]">
          {product.badge && (
            <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded bg-[#ff5355] text-white text-[11px] font-bold uppercase shadow">
              {product.badge}
            </span>
          )}
          <ProductImage
            src={product.image}
            alt={product.altText}
            fallbackLabel={product.name}
            className="w-full h-72 md:h-full max-h-[380px] object-contain rounded-lg"
          />
        </div>

        {/* Right Column: Details & Actions */}
        <div className="md:w-1/2 p-6 flex flex-col overflow-y-auto">
          <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
            {product.category}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white font-display mt-1">
            {product.name}
          </h2>

          {/* Pricing Box */}
          <div className="mt-3 p-3 bg-[#161920] rounded-xl border border-[#262C38] space-y-1">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white font-mono tabular-nums">
                ${product.price.toLocaleString('es-AR')},00
              </span>
              {product.originalPrice && (
                <span className="text-xs text-[#64748B] line-through font-mono tabular-nums">
                  ${product.originalPrice.toLocaleString('es-AR')},00
                </span>
              )}
            </div>

            <p className="text-xs text-[#00E599] font-semibold flex items-center gap-1 tabular-nums">
              <span className="material-symbols-outlined text-[15px]">credit_card</span>
              Hasta 3 cuotas fijas de ${Math.round(installmentAmount).toLocaleString('es-AR')},00
            </p>

            <p className="text-xs text-[#7df4ff] font-semibold flex items-center gap-1 tabular-nums">
              <span className="material-symbols-outlined text-[15px]">savings</span>
              ${Math.round(transferPrice).toLocaleString('es-AR')},00 abonando por transferencia (-15%)
            </p>
          </div>

          <p className="text-xs text-[#94A3B8] mt-3 leading-relaxed">
            {product.description}
          </p>

          {/* Technical Specs */}
          {product.specs && (
            <div className="mt-4 pt-3 border-t border-[#262C38] space-y-1.5 text-xs">
              <h4 className="text-[11px] font-bold text-white uppercase tracking-wider">
                Especificaciones Técnicas
              </h4>
              {product.specs.height && (
                <div className="flex justify-between text-[#94A3B8]">
                  <span>Altura / Escala:</span>
                  <span className="text-white font-medium">{product.specs.height}</span>
                </div>
              )}
              {product.specs.material && (
                <div className="flex justify-between text-[#94A3B8]">
                  <span>Material:</span>
                  <span className="text-white font-medium">{product.specs.material}</span>
                </div>
              )}
              {product.specs.finish && (
                <div className="flex justify-between text-[#94A3B8]">
                  <span>Terminación:</span>
                  <span className="text-white font-medium">{product.specs.finish}</span>
                </div>
              )}
              {product.specs.printTech && (
                <div className="flex justify-between text-[#94A3B8]">
                  <span>Tecnología:</span>
                  <span className="text-white font-medium">{product.specs.printTech}</span>
                </div>
              )}
            </div>
          )}

          {/* Color variants if present */}
          {product.colors && product.colors.length > 0 && (
            <div className="mt-4 pt-3 border-t border-[#262C38]">
              <span className="text-xs font-semibold text-white block mb-1.5">
                Elegí la combinación de color:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedColor(c)}
                    className={`px-2.5 py-1 text-xs rounded-md border transition-colors cursor-pointer ${
                      selectedColor === c
                        ? 'bg-[#ff5355] text-white border-[#ff5355] font-bold'
                        : 'bg-[#161920] text-[#94A3B8] border-[#3A4356] hover:text-white'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size selection if product has sizes */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mt-4 pt-3 border-t border-[#262C38]">
              <span className="text-xs font-semibold text-white block mb-1.5">
                Elegí el talle:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`px-2.5 py-1 text-xs rounded-md border transition-colors cursor-pointer ${
                      selectedSize === s
                        ? 'bg-[#00E599] text-[#151921] border-[#00E599] font-bold'
                        : 'bg-[#161920] text-[#94A3B8] border-[#3A4356] hover:text-white'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Postal Code Shipping Cost & Time Calculator */}
          <div className="mt-4 pt-3 border-t border-[#262C38]">
            <div className="p-3.5 bg-[#161920] rounded-xl border border-[#262C38] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[17px] text-[#4edea3]">
                    local_shipping
                  </span>
                  Calcular costo y tiempo de envío
                </span>
                {product.freeShipping && (
                  <span className="text-[11px] font-semibold text-[#00E599] whitespace-nowrap">
                    Envío gratis
                  </span>
                )}
              </div>

              <form onSubmit={handleCalculateShipping} className="flex gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={8}
                  value={postalInput}
                  onChange={(e) => {
                    setPostalInput(normalizePostalCode(e.target.value));
                    if (shippingError) setShippingError(null);
                  }}
                  placeholder="Tu Código Postal (Ej: 1648)"
                  aria-label="Código Postal para calcular envío"
                  className="flex-1 h-9 px-3 bg-[#1F242D] border border-[#3A4356] rounded-lg text-xs text-white font-mono tabular-nums placeholder:font-sans placeholder:text-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#ff5355]"
                />
                <button
                  type="submit"
                  className="px-3.5 h-9 bg-[#282E3A] hover:bg-[#333B4A] text-white text-xs font-bold rounded-lg border border-[#3A4356] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Calcular
                </button>
              </form>

              {shippingError && (
                <p className="text-[11px] text-[#FF4D52] flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">error</span>
                  <span>{shippingError}</span>
                </p>
              )}

              {shippingQuote && shippingQuote.valid && shippingQuote.zone ? (
                <div className="pt-2 border-t border-[#262C38] space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-[#94A3B8] flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px] text-[#7df4ff]">
                        location_on
                      </span>
                      <span className="text-white font-semibold">
                        CP <span className="font-mono tabular-nums">{shippingQuote.zone.code}</span>
                      </span>
                      <span>· {shippingQuote.zone.zoneName}</span>
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    {shippingQuote.options.map((opt) => (
                      <div
                        key={opt.id}
                        className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg bg-[#1F242D]/80 border border-[#262C38] text-xs"
                      >
                        <div className="min-w-0">
                          <p className="text-white font-semibold truncate">{opt.title}</p>
                          <p className="text-[11px] text-[#94A3B8] tabular-nums">
                            Llega en {opt.eta}
                          </p>
                        </div>
                        <span
                          className={`font-mono font-bold tabular-nums shrink-0 ${
                            opt.cost === 0 ? 'text-[#00E599]' : 'text-white'
                          }`}
                        >
                          {opt.cost === 0 ? 'Gratis' : `$${opt.cost.toLocaleString('es-AR')},00`}
                        </span>
                      </div>
                    ))}
                  </div>

                  {!shippingQuote.qualifiesFreeShipping && shippingQuote.amountForFreeShipping > 0 && (
                    <p className="text-[11px] text-[#94A3B8] tabular-nums">
                      Sumando{' '}
                      <strong className="text-[#00E599] font-mono">
                        ${shippingQuote.amountForFreeShipping.toLocaleString('es-AR')},00
                      </strong>{' '}
                      más en tu compra tenés envío estándar gratis.
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-[11px] text-[#94A3B8] flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[14px] text-[#64748B]">
                    storefront
                  </span>
                  <span>
                    Retiro gratis en Showroom Tigre (CP <span className="font-mono tabular-nums">1648</span>) · 24 a 48 hs hábiles.
                  </span>
                </p>
              )}
            </div>
          </div>

          {/* Quantity and Actions */}
          <div className="mt-4 pt-3 border-t border-[#262C38] space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-xs text-[#94A3B8]">Cantidad:</span>
              <div className="flex items-center border border-[#3A4356] rounded-lg bg-[#161920]">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 text-sm text-[#94A3B8] hover:text-white cursor-pointer"
                >
                  -
                </button>
                <span className="px-3 text-xs font-bold text-white font-mono tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1 text-sm text-[#94A3B8] hover:text-white cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleAdd}
                className="py-3 bg-[#282E3A] hover:bg-[#333538] text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer border border-[#3A4356]"
              >
                <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
                <span>{addedToast ? '¡Agregado!' : 'Al Carrito'}</span>
              </button>

              <button
                type="button"
                onClick={() => onDirectBuy(product, quantity, selectedColor, selectedSize)}
                className="py-3 bg-[#ff5355] hover:bg-[#ff3b3e] text-white text-xs font-bold rounded-xl transition-colors shadow-lg shadow-[#ff5355]/25 flex items-center justify-center gap-1.5 cursor-pointer font-display"
              >
                <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
                <span>Comprar Ya</span>
              </button>
            </div>

            <a
              href={`https://wa.me/541138226627?text=Hola!%20Quería%20consultar%20por%20${encodeURIComponent(
                product.name
              )}%20($${product.price.toLocaleString('es-AR')})%20.utm_source=cstore3d&utm_medium=whatsapp&utm_campaign=neurodivergentes-lanzamiento`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 bg-[#161920] hover:bg-[#282E3A] text-[#4edea3] text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 border border-[#262C38]"
            >
              <span className="material-symbols-outlined text-[16px]">chat</span>
              <span>Consultar personalizaciones por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
