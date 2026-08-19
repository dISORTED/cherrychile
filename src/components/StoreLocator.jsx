import React, { useMemo } from 'react';
import { 
  MapPin, 
  Clock, 
  Phone, 
  MessageCircle, 
  ExternalLink, 
  Store, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { STORES } from '../data/stores';

export default function StoreLocator() {
  // Determine if store is open based on Santiago local time
  const isStoreOpen = useMemo(() => {
    try {
      const now = new Date();
      // UTC to Chile offset (-3 or -4)
      const day = now.getDay(); // 0 is Sunday, 6 is Saturday
      const hour = now.getHours();
      const minute = now.getMinutes();
      const currentTime = hour + minute / 60;

      if (day === 0) return false; // Closed Sunday
      if (day === 6) return currentTime >= 10 && currentTime <= 14.5; // Saturday 10:00 - 14:30
      return currentTime >= 9.5 && currentTime <= 18.5; // Mon-Fri 09:30 - 18:30
    } catch {
      return true;
    }
  }, []);

  const handleWhatsAppStore = (store) => {
    const text = encodeURIComponent(
      `¡Hola Cherry Chile! Me comunico para consultar stock y cotizar en la sucursal de Manuel Montt #${store.number} (${store.specialty}).`
    );
    window.open(`https://api.whatsapp.com/send?phone=${store.whatsappRaw}&text=${text}`, '_blank');
  };

  return (
    <section id="tiendas" className="py-16 sm:py-20 bg-stone-900 text-white relative overflow-hidden">
      
      {/* Background Subtle Pattern */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cherry-950/80 border border-cherry-700/50 text-cherry-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Store className="w-3.5 h-3.5" />
            <span>Puntos de Venta & Retiro Inmediato</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Nuestras 3 Tiendas en Providencia
          </h2>
          <p className="text-stone-300 text-sm sm:text-base mt-3">
            Visítanos en Av. Manuel Montt para compras presenciales, retiro gratuito de pedidos web o asesoría personalizada.
          </p>
        </div>

        {/* 3 Store Cards Grid (Kitchen Center & Sur La Table inspired) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {STORES.map((store) => (
            <div
              key={store.id}
              className="bg-stone-800/90 backdrop-blur border border-stone-700 rounded-3xl p-6 sm:p-7 shadow-xl hover:border-cherry-600 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Top Number Badge & Live Status */}
                <div className="flex items-center justify-between pb-4 border-b border-stone-700 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-2xl bg-cherry-700 text-white font-serif font-bold text-lg flex items-center justify-center shadow-md">
                      #{store.number}
                    </span>
                    <div>
                      <h3 className="font-bold text-base text-white">
                        Manuel Montt #{store.number}
                      </h3>
                      <span className="text-xs text-stone-400">Providencia, Santiago</span>
                    </div>
                  </div>

                  {/* Open Status Tag */}
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                    isStoreOpen
                      ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-700/50'
                      : 'bg-stone-700 text-stone-300'
                  }`}>
                    <span className={`w-2 h-2 rounded-full ${isStoreOpen ? 'bg-emerald-400 animate-pulse' : 'bg-stone-400'}`} />
                    {isStoreOpen ? 'Abierto' : 'Cerrado ahora'}
                  </span>
                </div>

                {/* Specialty Banner */}
                <div className="p-3.5 bg-stone-900/80 rounded-2xl border border-stone-700/60 mb-5">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-gold-400 block mb-1">
                    Especialidad de la Tienda:
                  </span>
                  <p className="text-xs text-stone-200 font-medium leading-relaxed">
                    {store.specialty}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {store.tags.map((t, idx) => (
                    <span key={idx} className="text-[10px] px-2 py-0.5 rounded-lg bg-stone-700/70 text-stone-300 font-medium">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Hours & Contact */}
                <div className="space-y-2.5 text-xs text-stone-300 mb-6">
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-cherry-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-medium">{store.hoursWeek}</span>
                      <span className="block text-stone-400">{store.hoursSat}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-cherry-400 flex-shrink-0" />
                    <a href={`tel:${store.phoneRaw}`} className="hover:text-white transition-colors underline">
                      {store.phone}
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-cherry-400 flex-shrink-0" />
                    <span>{store.address}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-4 border-t border-stone-700/70">
                {/* WhatsApp Button */}
                <button
                  onClick={() => handleWhatsAppStore(store)}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Tienda #{store.number}</span>
                </button>

                {/* Google Maps Button */}
                <a
                  href={store.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl border border-stone-600 hover:border-stone-400 text-stone-300 hover:text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Ver en Google Maps</span>
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
