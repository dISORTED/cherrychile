import React, { useState } from 'react';
import { X, Sparkles, Truck, CreditCard, Store } from 'lucide-react';

export default function AnnouncementBar({ onSelectStore }) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-stone-900 text-stone-100 text-xs sm:text-sm font-medium relative border-b border-stone-800 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between">
        
        {/* Left hidden on small mobile */}
        <div className="hidden md:flex items-center gap-2 text-stone-300">
          <Truck className="w-4 h-4 text-gold-400" />
          <span>Envíos a todo Chile vía Starken & Blue Express</span>
        </div>

        {/* Center message */}
        <div className="flex-1 text-center flex items-center justify-center gap-2 px-2">
          <span className="inline-flex items-center justify-center px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase rounded bg-cherry-700 text-white">
            Especial Repostería
          </span>
          <span className="text-stone-200 font-normal">
            Hasta <strong className="text-white font-semibold">6 cuotas sin interés</strong> con Mercado Pago & Retiro gratis en Manuel Montt.
          </span>
          <button 
            onClick={onSelectStore}
            className="hidden lg:inline-flex items-center gap-1 text-gold-400 hover:text-gold-300 underline font-semibold ml-1 cursor-pointer transition-colors"
          >
            <Store className="w-3.5 h-3.5" />
            Ver 3 Tiendas
          </button>
        </div>

        {/* Right close button */}
        <button
          onClick={() => setIsVisible(false)}
          aria-label="Cerrar anuncio"
          className="text-stone-400 hover:text-white p-1 rounded hover:bg-stone-800 transition-colors ml-2"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
