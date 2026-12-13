import React, { useState, useEffect, useMemo } from 'react';
import { CartItem } from '../types.ts';
import {
  calculateShippingQuotes,
  getSavedPostalCode,
  getSavedShippingMethod,
  normalizePostalCode,
  savePostalCode,
  saveShippingMethod,
  ShippingMethodId,
  ShippingQuoteOption,
} from '../utils/shipping.ts';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onClearCart: () => void;
}

interface ConfirmedOrderSnapshot {
  orderId: string;
  customerName: string;
  paymentMethod: 'transfer' | 'card' | 'mercadopago';
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
  shippingTitle: string;
  shippingEta: string;
  postalCode: string;
  zoneName?: string;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onClearCart,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'transfer' | 'card' | 'mercadopago'>('transfer');
  const [paymentAttempted, setPaymentAttempted] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    dni: '',
  });
  const [quotedPostalCode, setQuotedPostalCode] = useState('');
  const [selectedShippingId, setSelectedShippingId] = useState<ShippingMethodId>('correo-domicilio');
  const [shippingError, setShippingError] = useState<string | null>(null);
  const [orderComplete, setOrderComplete] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrderSnapshot | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const savedCp = getSavedPostalCode();
    const savedMethod = getSavedShippingMethod();
    if (savedCp) {
      setFormData((prev) => ({
        ...prev,
        postalCode: prev.postalCode || savedCp,
      }));
      setQuotedPostalCode((prev) => prev || savedCp);
    }
    if (savedMethod) {
      setSelectedShippingId(savedMethod);
    }
    setShippingError(null);
  }, [isOpen]);

  const subtotal = useMemo(
    () => items.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
    [items]
  );

  const shippingQuote = useMemo(() => {
    if (!quotedPostalCode) return null;
    return calculateShippingQuotes({
      postalCode: quotedPostalCode,
      items,
    });
  }, [quotedPostalCode, items]);

  const showroomFallbackOption: ShippingQuoteOption = useMemo(
    () => ({
      id: 'retiro-showroom',
      title: 'Retiro en Showroom Tigre',
      subtitle: 'Mercado del Delta · Tigre (CP 1648)',
      eta: items.some((i) => i.product.isMuseum)
        ? 'Coordinar retiro (48 a 72 hs)'
        : 'Listo en 24 a 48 hs hábiles',
      cost: 0,
      isFree: true,
      requiresAddress: false,
    }),
    [items]
  );

  const selectedOption: ShippingQuoteOption | null = useMemo(() => {
    if (shippingQuote?.valid && shippingQuote.options.length > 0) {
      const found = shippingQuote.options.find((opt) => opt.id === selectedShippingId);
      if (found) return found;
      return shippingQuote.options.find((opt) => opt.recommended) || shippingQuote.options[0];
    }
    if (selectedShippingId === 'retiro-showroom') {
      return showroomFallbackOption;
    }
    return null;
  }, [shippingQuote, selectedShippingId, showroomFallbackOption]);

  if (!isOpen) return null;

  const discount = paymentMethod === 'transfer' ? subtotal * 0.15 : 0;
  const shippingCost = selectedOption ? selectedOption.cost : 0;
  const total = subtotal - discount + shippingCost;
  const requiresAddress = selectedOption ? selectedOption.requiresAddress : true;

  const applyPostalQuote = (rawCode: string, showInvalidError: boolean) => {
    const clean = normalizePostalCode(rawCode);
    if (clean.length < 4) {
      if (showInvalidError) {
        setShippingError('Ingresá un Código Postal argentino de 4 dígitos (ej: 1648).');
      }
      return false;
    }
    const check = calculateShippingQuotes({ postalCode: clean, items });
    if (!check.valid) {
      setShippingError(check.error || 'Código Postal inválido.');
      return false;
    }
    setShippingError(null);
    setQuotedPostalCode(check.normalizedCode);
    savePostalCode(check.normalizedCode);

    const hasCurrent = check.options.some((opt) => opt.id === selectedShippingId);
    if (!hasCurrent) {
      const nextDefault = check.options.find((opt) => opt.recommended) || check.options[0];
      if (nextDefault) {
        setSelectedShippingId(nextDefault.id);
        saveShippingMethod(nextDefault.id);
      }
    }
    return true;
  };

  const handlePostalCodeChange = (rawValue: string) => {
    const clean = normalizePostalCode(rawValue);
    setFormData((prev) => ({ ...prev, postalCode: clean }));
    if (clean.length === 4) {
      applyPostalQuote(clean, true);
    } else {
      setShippingError(null);
      if (clean.length === 0) {
        setQuotedPostalCode('');
      }
    }
  };

  const handleSelectShipping = (id: ShippingMethodId) => {
    setSelectedShippingId(id);
    saveShippingMethod(id);
    if (id === 'retiro-showroom') {
      setShippingError(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentAttempted(true);

    let resolvedOption = selectedOption;
    if (!resolvedOption) {
      const valid = applyPostalQuote(formData.postalCode, true);
      if (!valid) return;
      const freshQuote = calculateShippingQuotes({ postalCode: formData.postalCode, items });
      resolvedOption =
        freshQuote.options.find((o) => o.id === selectedShippingId) ||
        freshQuote.options.find((o) => o.recommended) ||
        freshQuote.options[0] ||
        null;
    }

    if (!resolvedOption) {
      setShippingError('Cotizá tu Código Postal o seleccioná retiro en Showroom Tigre.');
      return;
    }

    // Payment attempted flag - can be checked for COPY_PAGO_FALLO
    if (paymentAttempted && !resolvedOption) {
      setPaymentError(import.meta.env.VITE_COPY_PAGO_FALLO || 'Ocurrió un error procesando el pago. Por favor, intentá nuevamente.');
      return;
    }

    const generatedId = `CST-${Math.floor(100000 + Math.random() * 900000)}`;
    const finalShippingCost = resolvedOption.cost;
    const finalTotal = subtotal - discount + finalShippingCost;

    setConfirmedOrder({
      orderId: generatedId,
      customerName: formData.name,
      paymentMethod,
      subtotal,
      discount,
      shippingCost: finalShippingCost,
      total: finalTotal,
      shippingTitle: resolvedOption.title,
      shippingEta: resolvedOption.eta,
      postalCode:
        resolvedOption.id === 'retiro-showroom'
          ? formData.postalCode || '1648'
          : quotedPostalCode || formData.postalCode,
      zoneName:
        resolvedOption.id === 'retiro-showroom'
          ? 'Showroom Tigre · Mercado del Delta'
          : shippingQuote?.zone?.zoneName,
    });
    setOrderComplete(true);
    onClearCart();
  };

  const handleCloseAll = () => {
    setOrderComplete(false);
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={handleCloseAll}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      <div className="relative bg-[#1F242D] border border-[#3A4356] rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-5 bg-[#161920] border-b border-[#262C38] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#ff5355] text-[24px]">verified</span>
            <h2 className="text-base sm:text-lg font-bold text-white font-display">
              {orderComplete ? '¡Orden Confirmada!' : 'Finalizar Compra Segura'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleCloseAll}
            className="p-1 text-[#94A3B8] hover:text-white rounded-lg hover:bg-[#282E3A] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5">
          {orderComplete && confirmedOrder ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#00E599]/20 text-[#00E599] flex items-center justify-center mx-auto">
                <span className="material-symbols-outlined text-[40px]">check_circle</span>
              </div>

              <div>
                <span className="text-xs text-[#64748B] uppercase font-bold tracking-widest block">
                  Código de Pedido
                </span>
                <h3 className="text-2xl font-black font-mono tabular-nums mt-1 text-[#ff5355]">
                  {confirmedOrder.orderId}
                </h3>
                <p className="text-xs text-[#94A3B8] mt-2 max-w-md mx-auto">
                  ¡Gracias por tu compra en Cstore.3d! Registramos tu pedido a nombre de{' '}
                  <strong className="text-white">{confirmedOrder.customerName}</strong>. Enviaremos las actualizaciones de despacho por correo y WhatsApp.
                </p>
              </div>

              {/* Confirmed Shipping Summary */}
              <div className="p-4 bg-[#161920] rounded-xl border border-[#262C38] text-left max-w-md mx-auto space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#94A3B8]">Método de entrega:</span>
                  <span className="text-white font-semibold">{confirmedOrder.shippingTitle}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#94A3B8]">Destino / CP:</span>
                  <span className="text-white font-mono tabular-nums">
                    CP {confirmedOrder.postalCode}
                    {confirmedOrder.zoneName ? ` · ${confirmedOrder.zoneName}` : ''}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#94A3B8]">Tiempo estimado:</span>
                  <span className="text-[#7df4ff] font-medium tabular-nums">
                    {confirmedOrder.shippingEta}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-1.5 border-t border-[#262C38]">
                  <span className="text-[#94A3B8]">Costo de envío:</span>
                  <span
                    className={`font-mono font-bold tabular-nums ${
                      confirmedOrder.shippingCost === 0 ? 'text-[#00E599]' : 'text-white'
                    }`}
                  >
                    {confirmedOrder.shippingCost === 0
                      ? 'Gratis'
                      : `$${confirmedOrder.shippingCost.toLocaleString('es-AR')},00`}
                  </span>
                </div>
              </div>

              {confirmedOrder.paymentMethod === 'transfer' && (
                <div className="p-4 bg-[#161920] rounded-xl border border-[#262C38] text-left max-w-md mx-auto space-y-2 text-xs">
                  <span className="text-xs font-bold text-[#00E599] block">
                    Datos Bancarios para Transferencia (-15% OFF en productos):
                  </span>
                  <div className="space-y-1 text-[#94A3B8]">
                    <p>
                      Monto final (con envío):{' '}
                      <strong className="text-white font-mono tabular-nums">
                        ${Math.round(confirmedOrder.total).toLocaleString('es-AR')},00
                      </strong>
                    </p>
                    <p>
                      Banco: <strong className="text-white">Santander Río</strong>
                    </p>
                    <p>
                      Alias: <strong className="text-[#7df4ff]">CSTORE.3D.DELTA</strong>
                    </p>
                    <p>
                      CBU: <strong className="text-white font-mono">0720123456789012345678</strong>
                    </p>
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                <a
                  href={`https://wa.me/541138226627?text=${encodeURIComponent(
                    `Hola! Acabo de hacer el pedido ${confirmedOrder.orderId} a nombre de ${
                      confirmedOrder.customerName
                    }. Entrega: ${confirmedOrder.shippingTitle} (CP ${
                      confirmedOrder.postalCode
                    }). Total: $${Math.round(confirmedOrder.total).toLocaleString('es-AR')}`
                  )}&utm_source=cstore3d&utm_medium=whatsapp&utm_campaign=impresion3d-lanzamiento`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-5 bg-[#4edea3] hover:bg-[#38cb8f] text-[#003824] font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  <span>Notificar pago por WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCloseAll}
                  className="py-3 px-5 bg-[#282E3A] hover:bg-[#333538] text-white font-semibold text-xs rounded-xl transition-colors cursor-pointer"
                >
                  Volver a la Tienda
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Items Mini Summary */}
              <div className="p-3.5 bg-[#161920] rounded-xl border border-[#262C38] flex items-center justify-between text-xs">
                <div>
                  <span className="text-white font-semibold block tabular-nums">
                    {items.reduce((acc, i) => acc + i.quantity, 0)} artículos en tu pedido
                  </span>
                  <span className="text-[11px] text-[#94A3B8]">
                    {shippingQuote?.qualifiesFreeShipping
                      ? 'Tenés envío estándar bonificado a todo el país'
                      : 'Cotizá abajo el envío según tu Código Postal'}
                  </span>
                </div>
                <span className="text-base font-bold text-white font-mono tabular-nums">
                  ${subtotal.toLocaleString('es-AR')},00
                </span>
              </div>

              {/* Postal Code Shipping Calculator & Method Selector */}
              <div className="p-4 bg-[#161920] rounded-xl border border-[#262C38] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="checkout-postal-code"
                    className="text-xs font-bold text-white flex items-center gap-1.5 font-display"
                  >
                    <span className="material-symbols-outlined text-[18px] text-[#4edea3]">
                      local_shipping
                    </span>
                    Cotizador y Método de Envío
                  </label>
                  {shippingQuote?.valid && shippingQuote.zone && (
                    <span className="text-[11px] text-[#7df4ff] font-medium">
                      CP <span className="font-mono tabular-nums">{shippingQuote.zone.code}</span> ·{' '}
                      {shippingQuote.zone.zoneName}
                    </span>
                  )}
                </div>

                <div className="flex gap-2">
                  <input
                    id="checkout-postal-code"
                    type="text"
                    inputMode="numeric"
                    maxLength={8}
                    required={selectedOption?.id !== 'retiro-showroom'}
                    placeholder="Tu Código Postal (Ej: 1648)"
                    value={formData.postalCode}
                    onChange={(e) => handlePostalCodeChange(e.target.value)}
                    className="flex-1 h-10 px-3 bg-[#1F242D] border border-[#3A4356] rounded-lg text-xs text-white font-mono tabular-nums placeholder:font-sans placeholder:text-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#ff5355]"
                  />
                  <button
                    type="button"
                    onClick={() => applyPostalQuote(formData.postalCode, true)}
                    className="px-4 h-10 bg-[#282E3A] hover:bg-[#333B4A] text-white text-xs font-bold rounded-lg border border-[#3A4356] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Cotizar envío
                  </button>
                </div>

                {shippingError && (
                  <p className="text-[11px] text-[#FF4D52] flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">error</span>
                    <span>{shippingError}</span>
                  </p>
                )}

                {paymentAttempted && paymentError && (
                  <p className="text-[11px] text-[#FF4D52] flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">error</span>
                    <span>{paymentError}</span>
                  </p>
                )}

                {shippingQuote?.valid && shippingQuote.options.length > 0 ? (
                  <div className="space-y-2 pt-1">
                    {shippingQuote.options.map((opt) => {
                      const isSelected = selectedOption?.id === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectShipping(opt.id)}
                          className={`w-full p-3 rounded-xl border text-left transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                            isSelected
                              ? 'bg-[#1F242D] border-[#00E599] ring-1 ring-[#00E599]'
                              : 'bg-[#1F242D]/50 border-[#262C38] hover:border-[#3A4356]'
                          }`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span
                              className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                isSelected ? 'border-[#00E599]' : 'border-[#64748B]'
                              }`}
                            >
                              {isSelected && (
                                <span className="w-2 h-2 rounded-full bg-[#00E599]" />
                              )}
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-xs font-bold text-white">{opt.title}</span>
                                <span className="text-[11px] text-[#7df4ff] tabular-nums">
                                  · {opt.eta}
                                </span>
                              </div>
                              <span className="text-[11px] text-[#94A3B8] block mt-0.5">
                                {opt.subtitle}
                              </span>
                            </div>
                          </div>

                          <span
                            className={`text-xs font-mono font-bold tabular-nums shrink-0 ${
                              opt.cost === 0 ? 'text-[#00E599]' : 'text-white'
                            }`}
                          >
                            {opt.cost === 0 ? 'Gratis' : `$${opt.cost.toLocaleString('es-AR')},00`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-2 pt-1">
                    <p className="text-[11px] text-[#94A3B8]">
                      Ingresá tu Código Postal de 4 dígitos para calcular envío a domicilio, sucursal o moto express.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSelectShipping('retiro-showroom')}
                      className={`w-full p-3 rounded-xl border text-left transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                        selectedShippingId === 'retiro-showroom'
                          ? 'bg-[#1F242D] border-[#00E599] ring-1 ring-[#00E599]'
                          : 'bg-[#1F242D]/50 border-[#262C38] hover:border-[#3A4356]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span
                          className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            selectedShippingId === 'retiro-showroom'
                              ? 'border-[#00E599]'
                              : 'border-[#64748B]'
                          }`}
                        >
                          {selectedShippingId === 'retiro-showroom' && (
                            <span className="w-2 h-2 rounded-full bg-[#00E599]" />
                          )}
                        </span>
                        <div>
                          <span className="text-xs font-bold text-white block">
                            {showroomFallbackOption.title}
                          </span>
                          <span className="text-[11px] text-[#94A3B8] block">
                            {showroomFallbackOption.subtitle} · {showroomFallbackOption.eta}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#00E599] shrink-0">
                        Gratis
                      </span>
                    </button>
                  </div>
                )}
              </div>

              {/* Payment Method Selector */}
              <div>
                <label className="text-xs font-bold text-white block mb-2 font-display">
                  Seleccioná tu forma de pago:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('transfer')}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      paymentMethod === 'transfer'
                        ? 'bg-[#161920] border-[#00E599] ring-1 ring-[#00E599]'
                        : 'bg-[#161920] border-[#262C38] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white">Transferencia / Efectivo</span>
                      <span className="text-[10px] font-bold text-[#00E599] shrink-0">
                        15% OFF
                      </span>
                    </div>
                    <span className="text-[11px] text-[#94A3B8] block mt-1">
                      Aboná con CBU o Alias bancario inmediato
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-[#161920] border-[#ff5355] ring-1 ring-[#ff5355]'
                        : 'bg-[#161920] border-[#262C38] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white">Tarjetas de Crédito</span>
                      <span className="text-[10px] font-bold text-[#7df4ff] shrink-0">
                        3 Cuotas s/i
                      </span>
                    </div>
                    <span className="text-[11px] text-[#94A3B8] block mt-1">
                      Todas las tarjetas bancarias y MercadoPago
                    </span>
                  </button>
                </div>
              </div>

              {/* Customer Contact & Delivery Form */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-white font-display">
                  Datos de Contacto y Entrega:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Nombre y Apellido completo"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full h-10 px-3 bg-[#161920] border border-[#3A4356] rounded-lg text-xs text-white placeholder:text-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#ff5355]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Correo Electrónico"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full h-10 px-3 bg-[#161920] border border-[#3A4356] rounded-lg text-xs text-white placeholder:text-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#ff5355]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="tel"
                    required
                    placeholder="WhatsApp (Ej: 11 1234-5678)"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full h-10 px-3 bg-[#161920] border border-[#3A4356] rounded-lg text-xs text-white placeholder:text-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#ff5355]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="DNI (para guía o retiro)"
                    value={formData.dni}
                    onChange={(e) => setFormData({ ...formData, dni: e.target.value })}
                    className="w-full h-10 px-3 bg-[#161920] border border-[#3A4356] rounded-lg text-xs text-white font-mono tabular-nums placeholder:font-sans placeholder:text-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#ff5355]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required={requiresAddress}
                    placeholder={
                      requiresAddress
                        ? 'Dirección (Calle, Número, Piso/Depto)'
                        : 'Dirección (opcional para retiro en sucursal/showroom)'
                    }
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full h-10 px-3 bg-[#161920] border border-[#3A4356] rounded-lg text-xs text-white placeholder:text-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#ff5355]"
                  />
                  <input
                    type="text"
                    required={requiresAddress}
                    placeholder={
                      requiresAddress
                        ? 'Localidad / Provincia'
                        : 'Localidad (opcional para retiro)'
                    }
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full h-10 px-3 bg-[#161920] border border-[#3A4356] rounded-lg text-xs text-white placeholder:text-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#ff5355]"
                  />
                </div>
              </div>

              {/* Order Summary Breakdown & Submit */}
              <div className="pt-4 border-t border-[#262C38] space-y-3">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#94A3B8]">
                    <span>Subtotal productos</span>
                    <span className="text-white font-mono tabular-nums">
                      ${subtotal.toLocaleString('es-AR')},00
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#00E599]">
                      <span>Descuento transferencia (15% OFF)</span>
                      <span className="font-mono font-semibold tabular-nums">
                        -${Math.round(discount).toLocaleString('es-AR')},00
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#94A3B8]">
                    <span>
                      {selectedOption
                        ? `Envío (${selectedOption.title} · ${selectedOption.eta})`
                        : 'Envío (ingresá tu CP)'}
                    </span>
                    <span
                      className={`font-mono font-semibold tabular-nums ${
                        selectedOption && selectedOption.cost === 0
                          ? 'text-[#00E599]'
                          : 'text-white'
                      }`}
                    >
                      {!selectedOption
                        ? 'A cotizar'
                        : selectedOption.cost === 0
                        ? 'Gratis'
                        : `$${selectedOption.cost.toLocaleString('es-AR')},00`}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#262C38]/60 gap-4">
                  <div>
                    <span className="text-xs text-[#94A3B8] block">Total a pagar:</span>
                    <span className="text-xl font-bold font-mono tabular-nums text-[#00E599]">
                      ${Math.round(total).toLocaleString('es-AR')},00
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3.5 bg-[#ff5355] hover:bg-[#ff3b3e] text-white font-bold text-xs sm:text-sm rounded-xl transition-colors shadow-lg shadow-[#ff5355]/25 cursor-pointer font-display whitespace-nowrap shrink-0"
                  >
                    Confirmar y Pagar
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

