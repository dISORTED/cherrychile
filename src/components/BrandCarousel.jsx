import React from 'react';
import { BRANDS } from '../data/brands';
import { Award } from 'lucide-react';

export default function BrandCarousel({ onSelectBrand }) {
  return (
    <section className="py-12 bg-white border-y border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-gold-500" />
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
              Marcas Líderes & Alianzas Oficiales
            </h3>
          </div>
          <span className="text-xs text-stone-400 font-medium">
            Garantía de calidad y procedencia directa
          </span>
        </div>

        {/* Brand Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
          {BRANDS.map((b) => (
            <div
              key={b.name}
              onClick={() => onSelectBrand && onSelectBrand(b.name)}
              className="group p-4 rounded-2xl border border-stone-200/80 bg-stone-50/50 hover:bg-white hover:border-cherry-300 hover:shadow-card transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer min-h-[90px]"
            >
              <span className="font-serif text-base sm:text-lg font-extrabold text-stone-800 tracking-wider group-hover:text-cherry-800 transition-colors">
                {b.logoText}
              </span>
              <span className="text-[10px] text-stone-400 uppercase tracking-wider font-semibold mt-1">
                {b.origin}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
