import React, { useState } from 'react';
import { 
  X, 
  Check, 
  CreditCard, 
  ShieldCheck, 
  Truck, 
  Store, 
  ArrowLeft, 
  ArrowRight, 
  Printer, 
  MessageCircle,
  Sparkles,
  Building
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { formatCLP, calculateCuotas } from '../utils/formatters';

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  deliveryMethod,
  total,
  shippingCost,
  onClearCart
}) {
  if (!isOpen) return null;

  const [step, setStep] = useState(1); // 1: Datos, 2: Pago, 3: Confirmación
  const [formData, setFormData] = useState({
    nombre: '',
    apellidos: '',
    rut: '',
    email: '',
    telefono: '',
    direccion: '',
    comuna: '',
    region: 'Metropolitana de Santiago',
    storePickup: '088',
    metodoPago: 'webpay',
    cuotas: 6
  });

  const [orderNumber, setOrderNumber] = useState('');

  const cuotasInfo = calculateCuotas(total, formData.cuotas);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    if (!formData.nombre || !formData.email || !formData.telefono || !formData.rut) {
      alert('Por favor completa todos los campos obligatorios.');
      return;
    }
    setStep(2);
  };

  const handleFinishPayment = () => {
    const generatedOrder = `CH-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(generatedOrder);
    setStep(3);

    // Launch celebratory confetti
    try {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // safe fallback
    }

    onClearCart();
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  const handleSendWhatsAppConfirmation = () => {
    const text = encodeURIComponent(
      `¡Hola Cherry Chile! Acabo de realizar el pedido ${orderNumber} por un total de ${formatCLP(total)} a nombre de ${formData.nombre} ${formData.apellidos}. Adjunto mis datos para coordinar la entrega.`
    );
    window.open(`https://api.whatsapp.com/send?phone=56998185589&text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      
      {/* Checkout Box */}
      <div 
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-stone-200 animate-scaleIn my-8 max-h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="p-6 bg-stone-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🍒</span>
            <div>
              <h2 className="font-serif text-2xl font-bold leading-none">
                Checkout Seguro Cherry Chile
              </h2>
              <span className="text-xs text-stone-400 font-medium">
                {step === 1 && 'Paso 1: Datos de Facturación y Despacho'}
                {step === 2 && 'Paso 2: Selección de Método de Pago'}
                {step === 3 && '¡Pedido Confirmado con Éxito!'}
              </span>
            </div>
          </div>

          {step !== 3 && (
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-stone-800 text-stone-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Step Progress Bar */}
        <div className="grid grid-cols-3 bg-stone-100 border-b border-stone-200 text-xs font-bold text-center">
          <div className={`py-2.5 border-r border-stone-200 ${step >= 1 ? 'bg-cherry-50 text-cherry-900' : 'text-stone-400'}`}>
            1. Despacho & Datos
          </div>
          <div className={`py-2.5 border-r border-stone-200 ${step >= 2 ? 'bg-cherry-50 text-cherry-900' : 'text-stone-400'}`}>
            2. Pago Seguro
          </div>
          <div className={`py-2.5 ${step === 3 ? 'bg-emerald-50 text-emerald-900' : 'text-stone-400'}`}>
            3. Confirmación
          </div>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 sm:p-8 flex-1">
          
          {/* STEP 1: CUSTOMER & DELIVERY DATA */}
          {step === 1 && (
            <form onSubmit={handleProceedToPayment} className="space-y-6">
              
              {/* Personal Data */}
              <div>
                <h3 className="font-serif text-xl font-bold text-stone-900 mb-4 pb-2 border-b border-stone-100">
                  Información Personal & Contacto
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-1">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      name="nombre"
                      required
                      placeholder="Ej. Francisca"
                      value={formData.nombre}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:border-cherry-700 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-1">
                      Apellidos *
                    </label>
                    <input
                      type="text"
                      name="apellidos"
                      required
                      placeholder="Ej. González Soto"
                      value={formData.apellidos}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:border-cherry-700 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-1">
                      RUT o Pasaporte *
                    </label>
                    <input
                      type="text"
                      name="rut"
                      required
                      placeholder="Ej. 18.765.432-1"
                      value={formData.rut}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:border-cherry-700 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-1">
                      Teléfono WhatsApp *
                    </label>
                    <input
                      type="tel"
                      name="telefono"
                      required
                      placeholder="Ej. +56 9 1234 5678"
                      value={formData.telefono}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:border-cherry-700 focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-1">
                      Correo Electrónico (Para envío de comprobante y boleta/factura) *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="tu.correo@ejemplo.cl"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:border-cherry-700 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Details */}
              <div>
                <h3 className="font-serif text-xl font-bold text-stone-900 mb-4 pb-2 border-b border-stone-100">
                  Modalidad de Entrega
                </h3>

                {deliveryMethod === 'pickup' ? (
                  <div className="p-4 bg-cherry-50/70 rounded-2xl border border-cherry-200">
                    <label className="text-xs font-bold text-cherry-900 uppercase tracking-wider block mb-2">
                      Seleccionar Sucursal de Retiro (Manuel Montt, Providencia):
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {[
                        { id: '062', name: 'Local #062', desc: 'Repostería & Insumos' },
                        { id: '077', name: 'Local #077', desc: 'Empaques & Plásticos' },
                        { id: '088', name: 'Local #088', desc: 'Chocolates & Eléctricos' }
                      ].map((store) => (
                        <button
                          key={store.id}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, storePickup: store.id }))}
                          className={`p-3 rounded-xl border text-left transition-all ${
                            formData.storePickup === store.id
                              ? 'border-cherry-700 bg-white shadow-md text-cherry-900'
                              : 'border-stone-200 bg-white/70 text-stone-600'
                          }`}
                        >
                          <span className="font-bold text-xs block">{store.name}</span>
                          <span className="text-[10px] text-stone-500">{store.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-1">
                        Dirección Completa (Calle, Número, Depto/Oficina) *
                      </label>
                      <input
                        type="text"
                        name="direccion"
                        required
                        placeholder="Ej. Av. Providencia 1234, Dpto 502"
                        value={formData.direccion}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:border-cherry-700 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-1">
                        Comuna *
                      </label>
                      <input
                        type="text"
                        name="comuna"
                        required
                        placeholder="Ej. Providencia, Las Condes, Viña del Mar..."
                        value={formData.comuna}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:border-cherry-700 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-1">
                        Región
                      </label>
                      <select
                        name="region"
                        value={formData.region}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:border-cherry-700 focus:outline-none bg-white"
                      >
                        <option value="Metropolitana de Santiago">Región Metropolitana</option>
                        <option value="Valparaíso">Región de Valparaíso</option>
                        <option value="Biobío">Región del Biobío</option>
                        <option value="Otras Regiones">Otras Regiones de Chile</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-stone-200 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 rounded-xl border border-stone-300 font-bold text-xs uppercase text-stone-600 hover:bg-stone-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 rounded-xl bg-stone-950 hover:bg-cherry-800 text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-2 shadow-lg"
                >
                  <span>Continuar al Pago</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </form>
          )}

          {/* STEP 2: PAYMENT METHOD SELECTION */}
          {step === 2 && (
            <div className="space-y-6">
              
              <h3 className="font-serif text-xl font-bold text-stone-900 pb-2 border-b border-stone-100">
                Selecciona tu Método de Pago
              </h3>

              <div className="space-y-3">
                {/* Webpay Plus */}
                <label className={`flex items-start gap-4 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                  formData.metodoPago === 'webpay' ? 'border-cherry-700 bg-cherry-50/50 shadow-sm' : 'border-stone-200 bg-stone-50 hover:border-stone-300'
                }`}>
                  <input
                    type="radio"
                    name="metodoPago"
                    value="webpay"
                    checked={formData.metodoPago === 'webpay'}
                    onChange={handleInputChange}
                    className="mt-1 text-cherry-700 focus:ring-cherry-600"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-stone-900">Webpay Plus (Transbank)</span>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">Recomendado</span>
                    </div>
                    <p className="text-xs text-stone-500 mt-1">
                      Paga con Tarjeta de Crédito, Débito Redcompra o Prepago de forma segura con encriptación bancaria.
                    </p>
                  </div>
                </label>

                {/* Mercado Pago 6 Cuotas */}
                <label className={`flex items-start gap-4 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                  formData.metodoPago === 'mercadopago' ? 'border-cherry-700 bg-cherry-50/50 shadow-sm' : 'border-stone-200 bg-stone-50 hover:border-stone-300'
                }`}>
                  <input
                    type="radio"
                    name="metodoPago"
                    value="mercadopago"
                    checked={formData.metodoPago === 'mercadopago'}
                    onChange={handleInputChange}
                    className="mt-1 text-cherry-700 focus:ring-cherry-600"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-stone-900">Mercado Pago</span>
                      <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded">Hasta 6 Cuotas Sin Interés</span>
                    </div>
                    <p className="text-xs text-stone-500 mt-1">
                      Paga en <strong>6 cuotas de {cuotasInfo.cuotaFormatted}</strong> usando saldo en cuenta o tarjetas de crédito participantes.
                    </p>
                  </div>
                </label>

                {/* Transferencia Bancaria */}
                <label className={`flex items-start gap-4 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                  formData.metodoPago === 'transferencia' ? 'border-cherry-700 bg-cherry-50/50 shadow-sm' : 'border-stone-200 bg-stone-50 hover:border-stone-300'
                }`}>
                  <input
                    type="radio"
                    name="metodoPago"
                    value="transferencia"
                    checked={formData.metodoPago === 'transferencia'}
                    onChange={handleInputChange}
                    className="mt-1 text-cherry-700 focus:ring-cherry-600"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-stone-900">Transferencia Electrónica Directa</span>
                      <span className="text-xs font-bold text-stone-600 bg-stone-200 px-2 py-0.5 rounded">Banco de Chile / BCI</span>
                    </div>
                    <p className="text-xs text-stone-500 mt-1">
                      Envía el comprobante bancario por WhatsApp para despacho prioritario.
                    </p>
                  </div>
                </label>
              </div>

              {/* Total Order Summary */}
              <div className="p-4 bg-stone-100 rounded-2xl border border-stone-200 space-y-1.5 text-xs">
                <div className="flex justify-between text-stone-600">
                  <span>Destinatario:</span>
                  <span className="font-bold text-stone-900">{formData.nombre} {formData.apellidos} ({formData.rut})</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Entrega:</span>
                  <span className="font-bold text-stone-900">
                    {deliveryMethod === 'pickup' ? `Retiro en Tienda Manuel Montt #${formData.storePickup}` : `Despacho a ${formData.comuna}`}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-stone-900 pt-2 border-t border-stone-300">
                  <span>Total Final a Pagar:</span>
                  <span className="text-xl font-mono text-cherry-900">{formatCLP(total)}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-stone-200 flex justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-3 rounded-xl border border-stone-300 font-bold text-xs uppercase text-stone-600 hover:bg-stone-100 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Volver</span>
                </button>
                <button
                  type="button"
                  onClick={handleFinishPayment}
                  className="px-8 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-2 shadow-lg cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Confirmar & Pagar {formatCLP(total)}</span>
                </button>
              </div>

            </div>
          )}

          {/* STEP 3: ORDER CONFIRMATION & RECEIPT */}
          {step === 3 && (
            <div className="text-center py-4 space-y-6">
              
              {/* Success Badge */}
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-4xl shadow-inner animate-scaleIn">
                ✓
              </div>

              <div>
                <h3 className="font-serif text-3xl font-bold text-stone-900">
                  ¡Gracias por tu compra, {formData.nombre}!
                </h3>
                <p className="text-stone-600 text-sm mt-1">
                  Tu orden ha sido procesada con éxito y está siendo preparada en bodega.
                </p>
                <div className="inline-block mt-3 px-4 py-1.5 rounded-full bg-stone-900 text-gold-300 font-mono text-sm font-bold tracking-wider">
                  N° de Orden: {orderNumber}
                </div>
              </div>

              {/* Detailed Printable Receipt Box */}
              <div id="comprobante" className="max-w-md mx-auto p-6 bg-stone-50 rounded-2xl border border-stone-200 text-left text-xs space-y-3 font-mono">
                <div className="text-center pb-2 border-b border-stone-300">
                  <span className="font-bold text-stone-900 text-sm block">CHERRY CHILE IMPORTADORA SPA</span>
                  <span className="text-[10px] text-stone-500">RUT: 76.543.210-K • Providencia, Santiago</span>
                </div>

                <div className="space-y-1">
                  <div><strong>Cliente:</strong> {formData.nombre} {formData.apellidos}</div>
                  <div><strong>RUT:</strong> {formData.rut}</div>
                  <div><strong>Email:</strong> {formData.email}</div>
                  <div><strong>Teléfono:</strong> {formData.telefono}</div>
                  <div><strong>Método:</strong> {formData.metodoPago.toUpperCase()}</div>
                  <div><strong>Entrega:</strong> {deliveryMethod === 'pickup' ? `Retiro en Tienda Manuel Montt #${formData.storePickup}` : `Despacho a ${formData.direccion}, ${formData.comuna}`}</div>
                </div>

                <div className="pt-2 border-t border-stone-300 flex justify-between font-bold text-sm text-stone-900">
                  <span>TOTAL PAGADO:</span>
                  <span>{formatCLP(total)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4 border-t border-stone-200">
                <button
                  onClick={handleSendWhatsAppConfirmation}
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enviar Resumen a WhatsApp</span>
                </button>

                <button
                  onClick={handlePrintReceipt}
                  className="px-6 py-3 rounded-xl border border-stone-300 font-bold text-xs uppercase text-stone-700 hover:bg-stone-100 flex items-center justify-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  <span>Imprimir Comprobante</span>
                </button>

                <button
                  onClick={onClose}
                  className="px-6 py-3 rounded-xl bg-stone-950 hover:bg-cherry-800 text-white font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  Seguir Comprando
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
