import React from 'react';
import { RECIPES } from '../data/recipes';
import { Clock, ChefHat, ArrowRight, Sparkles } from 'lucide-react';

export default function RecipeSection({ onOpenQuickView, products = [] }) {
  return (
    <section id="recetas" className="py-16 sm:py-20 bg-[#F5F2EB] border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading (Sur La Table Editorial Style) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs uppercase font-bold tracking-widest text-cherry-800 mb-2">
              <ChefHat className="w-4 h-4" />
              <span>Inspiración & Pastelería Profesional</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight">
              Técnicas, Secretos & Recetas
            </h2>
          </div>
          <p className="text-sm text-stone-600 max-w-md">
            Guías maestras elaboradas con nuestros insumos para llevar tus creaciones al siguiente nivel.
          </p>
        </div>

        {/* 3 Recipe Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {RECIPES.map((recipe) => (
            <article
              key={recipe.id}
              className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-stone-900/90 backdrop-blur text-white text-[11px] font-bold tracking-wide uppercase">
                    {recipe.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Metadata */}
                  <div className="flex items-center gap-4 text-xs text-stone-500 font-semibold mb-3">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-cherry-700" />
                      {recipe.time}
                    </span>
                    <span>•</span>
                    <span className="text-cherry-800 font-bold">Nivel {recipe.difficulty}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 group-hover:text-cherry-800 transition-colors leading-snug mb-3">
                    {recipe.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-4">
                    {recipe.description}
                  </p>
                </div>
              </div>

              {/* Bottom Author & CTA */}
              <div className="px-6 pb-6 pt-2 border-t border-stone-100 flex items-center justify-between text-xs">
                <span className="text-stone-400 font-medium">{recipe.author}</span>
                <span className="text-cherry-800 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Leer Técnica</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
