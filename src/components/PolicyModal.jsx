import React from 'react';
import { X, Truck, RotateCcw, HelpCircle, ShieldCheck } from 'lucide-react';

export default function PolicyModal({ type, onClose }) {
  if (!type) return null;

  const contentMap = {
    envios: {
      icon: <Truck className="w-6 h-6 text-cherry-700" />,
      title: 'Envíos, Despachos & Retiro en Tienda',
      text: (
        <div className="space-y-4 text-xs sm:text-sm text-stone-600 leading-relaxed">
          <p>
            En <strong>Cherry Chile</strong> disponemos de tres modalidades de entrega para adaptarnos a tus requerimientos:
          </p>
          <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
            <h4 className="font-bold text-stone-900">1. Retiro Gratuito en Tiendas Manuel Montt</h4>
            <p>
              Puedes retirar tus compras sin costo adicional en nuestras 3 sucursales de Providencia (Manuel Montt #062, #077 o #088) en horario continuado de Lunes a Viernes de 09:30 a 18:30 hrs y Sábados de 10:00 a 14:30 hrs.
            </p>
          </div>
          <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
            <h4 className="font-bold text-stone-900">2. Despacho Express en Región Metropolitana</h4>
            <p>
              Entrega en 24 a 48 horas hábiles en todas las comunas del Gran Santiago. Envío gratis en compras superiores a $50.000 CLP.
            </p>
          </div>
          <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
            <h4 className="font-bold text-stone-900">3. Envíos a Todo Chile (Regiones)</h4>
            <p>
              Despachamos mediante Starken, Blue Express, Chilexpress y transportes de carga para compras mayoristas. El chocolate viaja con embalaje térmico protector durante meses calurosos.
            </p>
          </div>
        </div>
      )
    },
    cambios: {
      icon: <RotateCcw className="w-6 h-6 text-cherry-700" />,
      title: 'Políticas de Cambios & Devoluciones',
      text: (
        <div className="space-y-4 text-xs sm:text-sm text-stone-600 leading-relaxed">
          <p>
            Tu satisfacción y tranquilidad al comprar insumos profesionales es nuestra prioridad:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Plazo de 30 Días:</strong> Tienes hasta 30 días corridos para solicitar cambio de productos de menaje, maquinaria o moldes que no hayan sido utilizados y mantengan su empaque original.
            </li>
            <li>
              <strong>Garantía Técnica de Maquinaria:</strong> Batidoras KitchenAid, licuadoras Vitamix y templadoras cuentan con garantía oficial de servicio técnico autorizado de 1 a 2 años según el fabricante.
            </li>
            <li>
              <strong>Insumos Alimentarios:</strong> Por normativas sanitarias del SEREMI de Salud, chocolates, coberturas y materias primas abiertas o manipuladas no admiten devolución salvo falla de fábrica debidamente acreditada.
            </li>
          </ul>
        </div>
      )
    },
    faq: {
      icon: <HelpCircle className="w-6 h-6 text-cherry-700" />,
      title: 'Preguntas Frecuentes (FAQ)',
      text: (
        <div className="space-y-4 text-xs sm:text-sm text-stone-600 leading-relaxed">
          <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
            <h4 className="font-bold text-stone-900 mb-1">¿Emiten Factura para empresas o emprendedores?</h4>
            <p>Sí. Al momento de realizar tu compra o cotización por WhatsApp, puedes solicitar Factura ingresando el RUT y razón social de tu empresa.</p>
          </div>
          <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
            <h4 className="font-bold text-stone-900 mb-1">¿Tienen precios por mayor para cajas cerradas?</h4>
            <p>Sí, contamos con precios especiales para pastelerías y chocolaterías en cajas de chocolate de 10 kg a 20 kg y packs de empaques por 100 y 500 unidades.</p>
          </div>
          <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
            <h4 className="font-bold text-stone-900 mb-1">¿Cómo pago en cuotas sin interés?</h4>
            <p>Selecciona Mercado Pago o Webpay al pagar y elige hasta 6 cuotas con tus tarjetas de crédito bancarias.</p>
          </div>
        </div>
      )
    }
  };

  const current = contentMap[type] || contentMap.envios;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl p-6 sm:p-8 border border-stone-200 animate-scaleIn max-h-[85vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-stone-100">
          <div className="p-3 rounded-2xl bg-cherry-50 border border-cherry-100 shadow-inner">
            {current.icon}
          </div>
          <h3 className="font-serif text-2xl font-bold text-stone-900">
            {current.title}
          </h3>
        </div>

        {current.text}

        <div className="mt-8 pt-4 border-t border-stone-100 text-center">
          <button
            onClick={onClose}
            className="px-8 py-2.5 rounded-xl bg-stone-900 text-white font-bold text-xs uppercase tracking-wider hover:bg-cherry-800 transition-colors"
          >
            Entendido, Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
