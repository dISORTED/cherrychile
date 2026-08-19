import React from 'react';
import { CreditCard, Store, Truck, ShieldCheck, MessageCircle } from 'lucide-react';

export default function ValueProps({ onSelectStore }) {
  const props = [
    {
      icon: <CreditCard className="w-6 h-6 text-cherry-700" />,
      title: '6 Cuotas Sin Interés',
      subtitle: 'Con Mercado Pago y tarjetas bancarias en todo el catálogo.'
    },
    {
      icon: <Store className="w-6 h-6 text-cherry-700" />,
      title: 'Retiro Gratis en Tienda',
      subtitle: 'Disponible en nuestros 3 locales de Manuel Montt, Providencia.',
      action: onSelectStore
    },
    {
      icon: <Truck className="w-6 h-6 text-cherry-700" />,
      title: 'Envíos a Todo Chile',
      subtitle: 'Despacho seguro y protegido de insumos y maquinaria a regiones.'
    },
    {
      icon: <MessageCircle className="w-6 h-6 text-emerald-600" />,
      title: 'Venta Asistida WhatsApp',
      subtitle: 'Cotizaciones mayoristas y atención directa de nuestros expertos.'
    }
  ];

  return (
    <section className="bg-white border-b border-stone-200/80 py-6 sm:py-8 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {props.map((p, idx) => (
            <div 
              key={idx} 
              onClick={p.action}
              className={`flex items-start gap-4 p-3 rounded-2xl transition-all ${
                p.action ? 'cursor-pointer hover:bg-stone-50 group' : ''
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-cherry-50 border border-cherry-100 flex items-center justify-center flex-shrink-0 shadow-inner group-hover:scale-105 transition-transform">
                {p.icon}
              </div>
              <div className="flex flex-col">
                <h3 className="text-sm font-bold text-stone-900 flex items-center gap-1">
                  {p.title}
                </h3>
                <p className="text-xs text-stone-500 mt-0.5 leading-relaxed">
                  {p.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
