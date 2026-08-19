import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, Sparkles, Star } from 'lucide-react';
import { formatCLP } from '../utils/formatters';

export default function SearchModal({
  isOpen,
  onClose,
  products,
  onSelectProduct
}) {
  if (!isOpen) return null;

  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const popularSearches = [
    'Callebaut 811',
    'KitchenAid Artisan',
    'Moldes Pavoni',
    'Cajas para tortas',
    'Vitamix',
    'MioMat',
    'Blanik Waffles',
    'Blondas doradas'
  ];

  const results = query.trim()
    ? products.filter((p) => {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        );
      }).slice(0, 6)
    : [];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-start justify-center pt-16 sm:pt-24 p-4 bg-black/65 backdrop-blur-sm animate-fadeIn">
      
      {/* Search Box */}
      <div 
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-stone-200 animate-scaleIn flex flex-col"
      >
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center gap-3 bg-stone-50">
          <Search className="w-5 h-5 text-cherry-700 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Buscar por chocolate, batidora, molde, marca, SKU..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm sm:text-base font-medium text-stone-900 placeholder-stone-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-full text-stone-400 hover:text-stone-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-3 py-1 text-xs font-bold text-stone-500 hover:text-stone-900 border border-stone-300 rounded-lg hover:bg-stone-100"
          >
            ESC
          </button>
        </div>

        {/* Popular searches tags */}
        {!query && (
          <div className="p-6 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-400 block">
              Búsquedas Frecuentes:
            </span>
            <div className="flex flex-wrap gap-2">
              {popularSearches.map((term, i) => (
                <button
                  key={i}
                  onClick={() => setQuery(term)}
                  className="px-3.5 py-1.5 rounded-full bg-stone-100 text-stone-700 text-xs font-semibold hover:bg-cherry-50 hover:text-cherry-800 transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Live Search Results */}
        {query && (
          <div className="p-4 sm:p-6 max-h-96 overflow-y-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-400 block mb-2">
              Resultados de Búsqueda ({results.length}):
            </span>

            {results.length > 0 ? (
              results.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                    onClose();
                    onSelectProduct(product);
                  }}
                  className="p-3 rounded-2xl border border-stone-100 hover:border-cherry-300 bg-stone-50/50 hover:bg-white hover:shadow-md transition-all flex items-center justify-between gap-3 cursor-pointer group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-14 h-14 rounded-xl object-cover bg-stone-100 flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase font-bold text-cherry-800 block">
                        {product.brand}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-stone-900 group-hover:text-cherry-800 truncate">
                        {product.name}
                      </h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs font-mono font-bold text-stone-900">
                          {formatCLP(product.price)}
                        </span>
                        {product.originalPrice && product.originalPrice > product.price && (
                          <span className="text-[10px] line-through text-stone-400 font-mono">
                            {formatCLP(product.originalPrice)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-cherry-700 group-hover:translate-x-1 transition-all flex-shrink-0" />
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-xs text-stone-500">
                No encontramos productos coincidentes con "{query}".
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
