import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  Truck, 
  Store, 
  MessageCircle, 
  CreditCard,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { formatCLP, calculateCuotas } from '../utils/formatters';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onDirectWhatsAppOrder
}) {
  if (!isOpen) return null;

  const [deliveryMethod, setDeliveryMethod] = useState('pickup'); // 'pickup', 'rm', 'regiones'
  const FREE_SHIPPING_THRESHOLD = 50000;

  const subtotal = cartItems.reduce((acc, item) => {
    const price = item.variant ? item.variant.price : item.product.price;
    return acc + price * item.quantity;
  }, 0);

  const shippingCost = deliveryMethod === 'pickup' 
    ? 0 
    : subtotal >= FREE_SHIPPING_THRESHOLD 
    ? 0 
    : deliveryMethod === 'rm' 
    ? 3990 
    : 5990;

  const total = subtotal + shippingCost;
  const cuotasInfo = calculateCuotas(total, 6);
  const progressToFreeShipping = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        
        {/* Drawer Panel */}
        <div className="w-screen max-w-md bg-white shadow-2xl border-l border-stone-200 flex flex-col justify-between animate-slideLeft">
          
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-stone-200 flex items-center justify-between bg-stone-50">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-cherry-700 text-white flex items-center justify-center shadow">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-stone-900 leading-none">
                  Bolsa & Cotizador
                </h2>
                <span className="text-xs text-stone-500 font-medium">
                  {cartItems.length} {cartItems.length === 1 ? 'producto' : 'productos'} añadidos
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-200/80 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Meter */}
          {subtotal > 0 && (
            <div className="px-5 py-3 bg-cherry-50/70 border-b border-cherry-100 text-xs">
              <div className="flex justify-between items-center font-medium text-stone-700 mb-1.5">
                {subtotal >= FREE_SHIPPING_THRESHOLD ? (
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> ¡Genial! Tienes Envío Gratis en Santiago
                  </span>
                ) : (
                  <span>
                    Agrega <strong>{formatCLP(FREE_SHIPPING_THRESHOLD - subtotal)}</strong> más para Despacho Gratis en RM
                  </span>
                )}
              </div>
              <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${subtotal >= FREE_SHIPPING_THRESHOLD ? 'bg-emerald-500' : 'bg-cherry-700'}`}
                  style={{ width: `${progressToFreeShipping}%` }}
                />
              </div>
            </div>
          )}

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 px-4">
                <div className="w-16 h-16 rounded-full bg-stone-100 text-stone-300 flex items-center justify-center mx-auto mb-4 text-3xl">
                  🛍️
                </div>
                <h3 className="font-serif text-xl font-bold text-stone-800 mb-1">
                  Tu bolsa está vacía
                </h3>
                <p className="text-xs text-stone-500 mb-6">
                  Explora nuestras coberturas de chocolate, moldes y maquinaria profesional.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-full bg-stone-900 text-white font-bold text-xs uppercase tracking-wider hover:bg-cherry-800 transition-colors"
                >
                  Explorar Catálogo
                </button>
              </div>
            ) : (
              cartItems.map((item, idx) => {
                const price = item.variant ? item.variant.price : item.product.price;
                const originalPrice = item.variant ? item.variant.originalPrice : item.product.originalPrice;
                return (
                  <div 
                    key={`${item.product.id}-${item.variant?.id || 'default'}-${idx}`}
                    className="flex gap-3.5 pb-4 border-b border-stone-100 last:border-0 items-center"
                  >
                    {/* Image */}
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-18 h-18 rounded-2xl object-cover bg-stone-100 flex-shrink-0 border border-stone-200/60"
                    />

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] uppercase font-bold text-cherry-800 block">
                        {item.product.brand}
                      </span>
                      <h4 className="text-xs font-bold text-stone-900 truncate leading-snug">
                        {item.product.name}
                      </h4>
                      {item.variant && (
                        <span className="text-[11px] text-stone-500 font-medium block">
                          Formato: {item.variant.name}
                        </span>
                      )}

                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-xs font-bold text-stone-900 font-mono">
                          {formatCLP(price)}
                        </span>
                        {originalPrice && originalPrice > price && (
                          <span className="text-[10px] text-stone-400 line-through font-mono">
                            {formatCLP(originalPrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Quantity & Delete */}
                    <div className="flex flex-col items-end gap-2">
                      <button
                        onClick={() => onRemoveItem(item.product.id, item.variant?.id)}
                        className="text-stone-400 hover:text-red-600 p-1 transition-colors"
                        title="Eliminar producto"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center border border-stone-200 rounded-lg bg-stone-50">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.variant?.id, Math.max(1, item.quantity - 1))}
                          className="px-2 py-0.5 text-stone-600 hover:bg-stone-200 rounded-l"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold font-mono text-stone-900">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.variant?.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-stone-600 hover:bg-stone-200 rounded-r"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer & Checkout / WhatsApp Actions */}
          {cartItems.length > 0 && (
            <div className="p-5 sm:p-6 bg-stone-50 border-t border-stone-200 space-y-4">
              
              {/* Delivery method selector */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-stone-700 uppercase tracking-wider block">
                  Método de Entrega:
                </label>
                <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                  <button
                    onClick={() => setDeliveryMethod('pickup')}
                    className={`p-2 rounded-xl border text-center font-bold transition-all ${
                      deliveryMethod === 'pickup'
                        ? 'border-cherry-700 bg-cherry-50 text-cherry-900 shadow-xs'
                        : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
                    }`}
                  >
                    <Store className="w-3.5 h-3.5 mx-auto mb-0.5" />
                    <span>Retiro Tienda</span>
                    <span className="block text-[9px] text-emerald-600 font-semibold">GRATIS</span>
                  </button>

                  <button
                    onClick={() => setDeliveryMethod('rm')}
                    className={`p-2 rounded-xl border text-center font-bold transition-all ${
                      deliveryMethod === 'rm'
                        ? 'border-cherry-700 bg-cherry-50 text-cherry-900 shadow-xs'
                        : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5 mx-auto mb-0.5" />
                    <span>Envío RM</span>
                    <span className="block text-[9px] text-stone-500 font-semibold">
                      {subtotal >= FREE_SHIPPING_THRESHOLD ? 'GRATIS' : '$3.990'}
                    </span>
                  </button>

                  <button
                    onClick={() => setDeliveryMethod('regiones')}
                    className={`p-2 rounded-xl border text-center font-bold transition-all ${
                      deliveryMethod === 'regiones'
                        ? 'border-cherry-700 bg-cherry-50 text-cherry-900 shadow-xs'
                        : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5 mx-auto mb-0.5" />
                    <span>Regiones</span>
                    <span className="block text-[9px] text-stone-500 font-semibold">Por pagar</span>
                  </button>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1 text-xs text-stone-600 pt-2 border-t border-stone-200">
                <div className="flex justify-between">
                  <span>Subtotal Insumos:</span>
                  <span className="font-mono font-semibold">{formatCLP(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Despacho / Retiro:</span>
                  <span className="font-mono font-semibold">
                    {shippingCost === 0 ? <span className="text-emerald-700 font-bold">Gratis</span> : formatCLP(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between text-stone-400 text-[11px]">
                  <span>IVA (19%):</span>
                  <span>Incluido</span>
                </div>
                <div className="flex justify-between text-base font-bold text-stone-900 pt-1.5 border-t border-stone-200">
                  <span>Total Estimado:</span>
                  <span className="font-mono text-xl text-cherry-900">{formatCLP(total)}</span>
                </div>
                <div className="text-[11px] text-stone-500 font-medium text-right">
                  💳 o <strong>6 cuotas de {cuotasInfo.cuotaFormatted}</strong> sin interés
                </div>
              </div>

              {/* Dual Action Buttons */}
              <div className="space-y-2 pt-2">
                {/* Pay Online Button */}
                <button
                  onClick={() => {
                    onClose();
                    onProceedToCheckout(deliveryMethod, total, shippingCost);
                  }}
                  className="w-full py-3.5 px-4 rounded-2xl bg-stone-950 hover:bg-cherry-800 text-white font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Pagar con Webpay / Mercado Pago</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Direct WhatsApp Quoting */}
                <button
                  onClick={() => onDirectWhatsAppOrder(cartItems, deliveryMethod, total)}
                  className="w-full py-3 px-4 rounded-2xl border border-emerald-500 bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enviar Cotización a WhatsApp</span>
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
