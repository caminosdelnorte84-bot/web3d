import React, { useState, useEffect, useMemo } from 'react';
import { CartItem } from '../types.ts';
import { ProductImage } from './ProductImage.tsx';
import {
  calculateShippingQuotes,
  getSavedPostalCode,
  normalizePostalCode,
  savePostalCode,
} from '../utils/shipping.ts';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) => {
  const [postalCode, setPostalCode] = useState('');
  const [quotedCode, setQuotedCode] = useState('');
  const [shippingError, setShippingError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const saved = getSavedPostalCode();
    if (saved) {
      setPostalCode(saved);
      setQuotedCode(saved);
    }
    setShippingError(null);
  }, [isOpen]);

  const shippingQuote = useMemo(() => {
    if (!quotedCode || items.length === 0) return null;
    return calculateShippingQuotes({
      postalCode: quotedCode,
      items,
    });
  }, [quotedCode, items]);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountTransfer = subtotal * 0.15;
  const totalTransfer = subtotal - discountTransfer;
  const installmentAmount = subtotal / 3;

  const handleCalculateShipping = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = normalizePostalCode(postalCode);
    const result = calculateShippingQuotes({ postalCode: clean, items });
    if (!result.valid) {
      setShippingError(result.error || 'Ingresá un Código Postal válido.');
      return;
    }
    setShippingError(null);
    setPostalCode(result.normalizedCode);
    setQuotedCode(result.normalizedCode);
    savePostalCode(result.normalizedCode);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#161920] border-l border-[#262C38] flex flex-col shadow-2xl">
          {/* Header */}
          <div className="p-5 border-b border-[#262C38] flex items-center justify-between bg-[#1F242D]">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#ff5355] text-[24px]">
                shopping_bag
              </span>
              <h2 className="text-base font-bold text-white font-display">
                Carrito de Compras ({items.reduce((acc, i) => acc + i.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-[#94A3B8] hover:text-white rounded-lg hover:bg-[#282E3A] transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]">close</span>
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#1F242D] flex items-center justify-center text-[#64748B]">
                  <span className="material-symbols-outlined text-[36px]">remove_shopping_cart</span>
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Tu carrito está vacío</h3>
                  <p className="text-xs text-[#94A3B8] mt-1">
                    Explorá nuestras piezas de impresión 3D y agregá tus modelos favoritos.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 bg-[#ff5355] text-white text-xs font-bold rounded-lg hover:bg-[#ff3b3e] transition-colors cursor-pointer font-display"
                >
                  Explorar Catálogo
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-3.5 p-3 rounded-xl bg-[#1F242D] border border-[#262C38] group"
                >
                  <ProductImage
                    src={item.product.image}
                    alt={item.product.name}
                    fallbackLabel={item.product.name}
                    className="w-16 h-16 object-cover rounded-lg bg-[#0D0F12] flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="text-xs font-bold text-white truncate">{item.product.name}</h4>
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-[#64748B] hover:text-[#ff5355] transition-colors p-0.5 cursor-pointer"
                        title="Eliminar producto"
                      >
                        <span className="material-symbols-outlined text-[16px]">delete</span>
                      </button>
                    </div>

                    {item.selectedColor && (
                      <span className="text-[10px] text-[#7df4ff] block mt-0.5">
                        Color: {item.selectedColor}
                      </span>
                    )}

                    <div className="flex items-center justify-between mt-2.5">
                      {/* Quantity Controller */}
                      <div className="flex items-center border border-[#3A4356] rounded-md bg-[#161920]">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2 py-0.5 text-xs text-[#94A3B8] hover:text-white hover:bg-[#282E3A] cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-2 text-xs font-bold text-white font-mono tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-xs text-[#94A3B8] hover:text-white hover:bg-[#282E3A] cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <span className="text-xs font-bold text-white font-mono tabular-nums">
                        ${(item.product.price * item.quantity).toLocaleString('es-AR')},00
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}

            {/* Shipping Calculator */}
            {items.length > 0 && (
              <div className="p-3.5 bg-[#1F242D] rounded-xl border border-[#262C38] space-y-2.5 mt-4">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-[#4edea3]">local_shipping</span>
                  Calcular costo y tiempo de envío
                </span>
                <form onSubmit={handleCalculateShipping} className="flex gap-2">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={8}
                    value={postalCode}
                    onChange={(e) => {
                      setPostalCode(normalizePostalCode(e.target.value));
                      if (shippingError) setShippingError(null);
                    }}
                    placeholder="Tu Código Postal (Ej: 1648)"
                    className="flex-1 h-9 px-3 bg-[#161920] border border-[#3A4356] rounded-lg text-xs text-white font-mono tabular-nums placeholder:font-sans placeholder:text-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#ff5355]"
                  />
                  <button
                    type="submit"
                    className="px-3 bg-[#282E3A] hover:bg-[#333538] text-white text-xs font-bold rounded-lg cursor-pointer transition-colors whitespace-nowrap shrink-0"
                  >
                    Calcular
                  </button>
                </form>

                {shippingError && (
                  <p className="text-[11px] text-[#FF4D52]">{shippingError}</p>
                )}

                {shippingQuote?.valid && shippingQuote.zone && (
                  <div className="pt-2 border-t border-[#262C38] space-y-1.5">
                    <p className="text-[11px] text-[#7df4ff]">
                      CP <span className="font-mono tabular-nums">{shippingQuote.zone.code}</span> ·{' '}
                      {shippingQuote.zone.zoneName}
                    </p>
                    {shippingQuote.options.slice(0, 3).map((opt) => (
                      <div
                        key={opt.id}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <span className="text-[#94A3B8] truncate">
                          {opt.title} <span className="tabular-nums">({opt.eta})</span>
                        </span>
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
                )}
              </div>
            )}
          </div>

          {/* Footer Summary */}
          {items.length > 0 && (
            <div className="p-5 bg-[#1F242D] border-t border-[#262C38] space-y-3">
              {/* Payment Info */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#94A3B8]">
                  <span>Subtotal</span>
                  <span className="text-white font-semibold font-['Space_Grotesk']">
                    ${subtotal.toLocaleString('es-AR')},00
                  </span>
                </div>
                <div className="flex justify-between text-[#00E599]">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[15px]">credit_card</span>
                    3 Cuotas sin interés de
                  </span>
                  <span className="font-bold font-['Space_Grotesk']">
                    ${Math.round(installmentAmount).toLocaleString('es-AR')},00
                  </span>
                </div>
                <div className="flex justify-between text-[#7df4ff]">
                  <span>Pagando con Transferencia (15% OFF)</span>
                  <span className="font-bold font-['Space_Grotesk']">
                    ${Math.round(totalTransfer).toLocaleString('es-AR')},00
                  </span>
                </div>
              </div>

              {/* Checkout Action Button */}
              <button
                onClick={onCheckout}
                className="w-full py-3.5 bg-[#ff5355] hover:bg-[#ff3b3e] text-white font-bold text-sm rounded-xl transition-colors shadow-lg shadow-[#ff5355]/25 flex items-center justify-center gap-2 cursor-pointer font-['Space_Grotesk']"
              >
                <span>Iniciar Compra</span>
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </button>

              <a
                href={`https://wa.me/541138226627?text=Hola!%20Quiero%20finalizar%20mi%20pedido%20de%20Cstore.3d%20por%20.utm_source=cstore3d&utm_medium=whatsapp&utm_campaign=impresion3d-lanzamiento$${subtotal.toLocaleString(
                  'es-AR'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-[#282E3A] hover:bg-[#333538] text-[#4edea3] font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 border border-[#3A4356]"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                <span>Pedir directo por WhatsApp</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

