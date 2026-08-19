import React, { useState, useMemo } from 'react';
import { 
  Filter, 
  SlidersHorizontal, 
  Search, 
  X, 
  Sparkles, 
  Check, 
  ArrowUpDown,
  Grid3X3,
  LayoutGrid
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { BRANDS } from '../data/brands';
import ProductCard from './ProductCard';

export default function ProductCatalog({
  products,
  activeCategory,
  onSelectCategory,
  onAddToCart,
  onOpenQuickView,
  onToggleWishlist,
  wishlistIds = [],
  onDirectWhatsApp
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlyOnSale, setOnlyOnSale] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');
  const [maxPrice, setMaxPrice] = useState(600000);
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Extract unique brands from products
  const availableBrands = useMemo(() => {
    const brandsSet = new Set(products.map(p => p.brand));
    return Array.from(brandsSet);
  }, [products]);

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      if (activeCategory === 'ofertas') {
        const hasDiscount = p.originalPrice && p.originalPrice > p.price;
        if (!hasDiscount && !p.badge?.toLowerCase().includes('oferta')) return false;
      } else if (activeCategory !== 'todos' && p.category !== activeCategory) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = p.name.toLowerCase().includes(q);
        const matchBrand = p.brand.toLowerCase().includes(q);
        const matchSku = p.sku.toLowerCase().includes(q);
        const matchDesc = p.description.toLowerCase().includes(q);
        if (!matchName && !matchBrand && !matchSku && !matchDesc) return false;
      }

      // Brand filter
      if (selectedBrand !== 'all' && p.brand !== selectedBrand) {
        return false;
      }

      // Stock filter
      if (onlyInStock && !p.inStock) {
        return false;
      }

      // Sale filter
      if (onlyOnSale && !(p.originalPrice && p.originalPrice > p.price)) {
        return false;
      }

      // Max price filter
      if (p.price > maxPrice) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'discount') {
        const discA = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0;
        const discB = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0;
        return discB - discA;
      }
      return 0; // relevance
    });
  }, [products, activeCategory, searchQuery, selectedBrand, onlyInStock, onlyOnSale, maxPrice, sortBy]);

  const activeCategoryObj = CATEGORIES.find(c => c.id === activeCategory) || CATEGORIES[0];

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedBrand('all');
    setOnlyInStock(false);
    setOnlyOnSale(false);
    setMaxPrice(600000);
    setSortBy('relevance');
  };

  const hasActiveFilters = searchQuery !== '' || selectedBrand !== 'all' || onlyInStock || onlyOnSale || maxPrice < 600000;

  return (
    <section id="catalogo" className="py-14 sm:py-18 bg-white border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Category Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-stone-200 gap-4">
          <div>
            <span className="text-xs uppercase font-bold tracking-wider text-cherry-700 block mb-1">
              Catálogo Especializado
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
              {activeCategoryObj.name}
            </h2>
            <p className="text-sm text-stone-500 mt-1 max-w-2xl">
              {activeCategoryObj.description}
            </p>
          </div>

          {/* Results count & Mobile filter toggle */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-stone-500 bg-stone-100 px-3 py-1.5 rounded-full">
              {filteredProducts.length} productos disponibles
            </span>
            <button
              onClick={() => setShowFiltersMobile(!showFiltersMobile)}
              className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-900 text-white text-xs font-semibold"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filtros</span>
            </button>
          </div>
        </div>

        {/* Category Pills Slider (Sur La Table & KC style) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            const isSale = cat.id === 'ofertas';
            return (
              <button
                key={cat.id}
                onClick={() => { onSelectCategory(cat.id); }}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? isSale ? 'bg-cherry-700 text-white shadow-md' : 'bg-stone-900 text-white shadow-md'
                    : isSale
                    ? 'bg-cherry-50 text-cherry-700 border border-cherry-200 hover:bg-cherry-100'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200 border border-transparent'
                }`}
              >
                <span>{cat.shortName}</span>
                {cat.badge && (
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-extrabold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-cherry-200 text-cherry-900'
                  }`}>
                    {cat.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Filters Sidebar (Desktop + Mobile Collapsible) */}
          <div className={`lg:block ${showFiltersMobile ? 'block' : 'hidden'} lg:col-span-1 space-y-6 bg-stone-50 p-5 rounded-3xl border border-stone-200/80 h-fit`}>
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <h3 className="font-bold text-sm text-stone-900 flex items-center gap-1.5">
                <SlidersHorizontal className="w-4 h-4 text-cherry-700" />
                <span>Filtros de Búsqueda</span>
              </h3>
              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  className="text-xs text-cherry-700 hover:underline font-semibold"
                >
                  Limpiar
                </button>
              )}
            </div>

            {/* Keyword Search within catalog */}
            <div>
              <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-2">
                Palabra clave
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ej. 811, Artisan, silicona..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-8 py-2 text-xs rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-cherry-700 focus:ring-1 focus:ring-cherry-700"
                />
                <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-3" />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-2.5 text-stone-400 hover:text-stone-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Brand Filter */}
            <div>
              <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-2">
                Marca Oficial
              </label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white font-medium focus:outline-none focus:border-cherry-700"
              >
                <option value="all">Todas las marcas</option>
                {availableBrands.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            {/* Max Price Range Slider */}
            <div>
              <div className="flex justify-between items-center text-xs font-bold text-stone-700 mb-2">
                <span className="uppercase tracking-wider">Precio Máximo</span>
                <span className="text-cherry-800 font-mono font-extrabold">
                  ${maxPrice.toLocaleString('es-CL')}
                </span>
              </div>
              <input
                type="range"
                min="9000"
                max="600000"
                step="5000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-cherry-700 h-1.5 bg-stone-200 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-stone-400 font-mono mt-1">
                <span>$9.000</span>
                <span>$600.000</span>
              </div>
            </div>

            {/* Quick Checkbox Toggles */}
            <div className="space-y-2 pt-2 border-t border-stone-200">
              <label className="flex items-center gap-2 text-xs font-medium text-stone-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                  className="rounded border-stone-300 text-cherry-700 focus:ring-cherry-600 w-4 h-4"
                />
                <span>Solo productos con stock</span>
              </label>

              <label className="flex items-center gap-2 text-xs font-medium text-stone-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={onlyOnSale}
                  onChange={(e) => setOnlyOnSale(e.target.checked)}
                  className="rounded border-stone-300 text-cherry-700 focus:ring-cherry-600 w-4 h-4"
                />
                <span className="text-cherry-800 font-semibold">Solo en oferta / descuento</span>
              </label>
            </div>

            {/* Manuel Montt Store Availability Tip */}
            <div className="p-3 bg-cherry-50 rounded-2xl border border-cherry-100 text-xs text-cherry-900">
              <span className="font-bold block mb-0.5">Retiro Inmediato:</span>
              Todos los insumos con stock pueden retirarse en nuestras sucursales de Manuel Montt #062, #077 o #088.
            </div>

          </div>

          {/* Right Product Grid Area */}
          <div className="lg:col-span-3">
            
            {/* Sort & Display Toolbar */}
            <div className="flex items-center justify-between bg-stone-50 px-4 py-3 rounded-2xl border border-stone-200/70 mb-6 text-xs">
              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-3.5 h-3.5 text-stone-500" />
                <span className="font-semibold text-stone-600 hidden sm:inline">Ordenar por:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent font-bold text-stone-900 border-none focus:outline-none cursor-pointer"
                >
                  <option value="relevance">Relevancia & Destacados</option>
                  <option value="price-asc">Precio: Menor a Mayor</option>
                  <option value="price-desc">Precio: Mayor a Menor</option>
                  <option value="rating">Mejor Calificados ⭐</option>
                  <option value="discount">Mayor Descuento %</option>
                </select>
              </div>

              <div className="text-stone-400 font-mono font-medium">
                Mostrando {filteredProducts.length} items
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                    onOpenQuickView={onOpenQuickView}
                    onToggleWishlist={onToggleWishlist}
                    isWishlisted={wishlistIds.includes(product.id)}
                    onDirectWhatsApp={onDirectWhatsApp}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 px-4 bg-stone-50 rounded-3xl border border-stone-200">
                <div className="w-16 h-16 rounded-full bg-stone-200 text-stone-400 flex items-center justify-center mx-auto mb-4 text-2xl">
                  🔍
                </div>
                <h3 className="font-serif text-2xl font-bold text-stone-800 mb-2">
                  No encontramos productos con esos filtros
                </h3>
                <p className="text-sm text-stone-500 max-w-md mx-auto mb-6">
                  Intenta cambiar el término de búsqueda, ajustar el precio máximo o seleccionar otra categoría.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-2.5 rounded-full bg-stone-900 text-white font-bold text-xs uppercase tracking-wider hover:bg-cherry-800 transition-colors cursor-pointer"
                >
                  Restablecer Filtros
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
