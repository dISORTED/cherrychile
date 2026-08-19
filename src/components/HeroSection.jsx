import React from 'react';
import { ArrowRight, Sparkles, Award, Store } from 'lucide-react';
import heroBg from '../assets/images/hero_culinary_scene.jpg';

export default function HeroSection({ onExploreCategory, onScrollToCatalog }) {
  return (
    <section className="relative w-full overflow-hidden bg-stone-900">
      
      {/* Background Image Container with High-Res Gastronomy Visual */}
      <div className="relative w-full h-[520px] sm:h-[580px] lg:h-[640px]">
        <img
          src={heroBg}
          alt="Chocolatería y repostería fina Cherry Chile"
          className="w-full h-full object-cover object-center brightness-[0.88] scale-105 transition-transform duration-1000 ease-out"
        />
        
        {/* Subtle gradient overlays for contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-black/20" />

        {/* Floating Tag in top-right */}
        <div className="absolute top-6 right-6 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white text-xs font-semibold tracking-wide">
          <Award className="w-3.5 h-3.5 text-gold-400" />
          <span>Distribuidor Oficial Callebaut & KitchenAid</span>
        </div>

        {/* The Sur La Table Signature Floating Card */}
        <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="w-full max-w-lg sm:max-w-xl bg-white/95 backdrop-blur-md p-7 sm:p-10 rounded-3xl shadow-2xl border border-white/80 animate-fadeIn">
            
            {/* Category tag */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cherry-50 border border-cherry-200 text-cherry-800 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5 text-cherry-600" />
              Colección Especial 2026
            </div>

            {/* Editorial Serif Heading (Exact Sur La Table tone) */}
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight leading-[1.1] mb-4">
              El Arte de la Chocolatería & Repostería Fina
            </h1>

            {/* Subtitle */}
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-8">
              Descubre las coberturas belgas más puras de <strong>Callebaut</strong>, la precisión inigualable de <strong>KitchenAid</strong> y los empaques gourmet que impulsan a los mejores pasteleros de Chile.
            </p>

            {/* Dual Pill CTA Buttons (Exact Sur La Table Layout) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={() => onExploreCategory('chocolateria')}
                className="px-7 py-3.5 rounded-full bg-stone-950 hover:bg-cherry-800 text-white font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>COMPRAR CALLEBAUT</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={onScrollToCatalog}
                className="px-7 py-3.5 rounded-full bg-white hover:bg-stone-100 text-stone-950 border-2 border-stone-950 font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 flex items-center justify-center cursor-pointer shadow-sm"
              >
                <span>VER TODO EL CATÁLOGO</span>
              </button>
            </div>

            {/* Micro bottom banner inside card */}
            <div className="mt-6 pt-5 border-t border-stone-100 flex items-center justify-between text-xs text-stone-700">
              <div className="flex items-center gap-1.5 font-medium">
                <Store className="w-4 h-4 text-cherry-700" />
                <span>3 Tiendas en Providencia</span>
              </div>
              <span className="text-stone-700 font-semibold">Manuel Montt #062, #077, #088</span>
            </div>

          </div>
        </div>

      </div>

    </section>
  );
}
