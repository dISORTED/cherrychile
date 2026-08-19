import React, { useState, useEffect } from 'react';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  MapPin, 
  Menu, 
  X, 
  Phone, 
  ChevronDown,
  Sparkles,
  Flame,
  CakeSlice,
  UtensilsCrossed,
  Cpu,
  Package,
  Leaf,
  Store
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { formatCLP } from '../utils/formatters';

export default function Header({ 
  cartCount, 
  cartTotal, 
  wishlistCount, 
  onOpenCart, 
  onOpenWishlist, 
  onOpenSearch, 
  onSelectCategory,
  activeCategory,
  onScrollToStores,
  onScrollToRecipes
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navCategories = CATEGORIES.filter(c => c.id !== 'todos');

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'CakeSlice': return <CakeSlice className="w-4 h-4 text-cherry-600" />;
      case 'UtensilsCrossed': return <UtensilsCrossed className="w-4 h-4 text-cherry-600" />;
      case 'Cpu': return <Cpu className="w-4 h-4 text-cherry-600" />;
      case 'Package': return <Package className="w-4 h-4 text-cherry-600" />;
      case 'Leaf': return <Leaf className="w-4 h-4 text-emerald-600" />;
      case 'Flame': return <Flame className="w-4 h-4 text-amber-600" />;
      default: return <Sparkles className="w-4 h-4 text-cherry-600" />;
    }
  };

  return (
    <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-stone-200/80' : 'bg-white border-b border-stone-100'
    }`}>
      {/* Upper header bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Mobile menu trigger */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-stone-700 hover:text-cherry-800 hover:bg-stone-100 transition-colors"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Brand Logo */}
          <div className="flex-1 lg:flex-none flex items-center justify-center lg:justify-start">
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); onSelectCategory('todos'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="group flex items-center gap-3"
            >
              <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-cherry-800 to-cherry-600 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform duration-300">
                <span className="text-2xl leading-none">🍒</span>
              </div>
              <div className="flex flex-col text-left">
                <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 leading-tight group-hover:text-cherry-800 transition-colors">
                  Cherry Chile
                </span>
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-stone-700 font-semibold">
                  Chocolatería & Repostería
                </span>
              </div>
            </a>
          </div>

          {/* Quick search input (Medium to Desktop) */}
          <div className="hidden lg:flex items-center flex-1 max-w-md mx-8">
            <button
              onClick={onOpenSearch}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-full border border-stone-200 bg-stone-50/80 text-stone-700 text-sm hover:border-stone-400 hover:bg-white transition-all shadow-inner group"
            >
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-stone-700 group-hover:text-cherry-700 transition-colors" />
                <span>Buscar Callebaut, KitchenAid, moldes, cajas...</span>
              </div>
              <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-stone-600 bg-stone-200/80 rounded border border-stone-300">
                Buscar
              </kbd>
            </button>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1 sm:gap-2">
            
            {/* Search icon for mobile */}
            <button
              onClick={onOpenSearch}
              className="p-2.5 rounded-full text-stone-700 hover:text-cherry-800 hover:bg-stone-100 transition-colors lg:hidden"
              aria-label="Buscar"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Store locator link */}
            <button
              onClick={onScrollToStores}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-full text-stone-700 hover:text-cherry-800 hover:bg-cherry-50 text-xs font-semibold transition-all border border-transparent hover:border-cherry-200"
              title="Ver nuestras 3 sucursales en Providencia"
            >
              <MapPin className="w-4 h-4 text-cherry-700" />
              <span className="hidden md:inline">3 Tiendas Manuel Montt</span>
            </button>

            {/* Wishlist */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2.5 rounded-full text-stone-700 hover:text-cherry-800 hover:bg-stone-100 transition-colors"
              aria-label="Favoritos"
              title="Ver favoritos"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-cherry-700 text-white text-[10px] font-bold flex items-center justify-center animate-scaleIn">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2.5 pl-3 pr-4 py-2 rounded-full bg-stone-900 hover:bg-cherry-800 text-white shadow-sm transition-all duration-300 group"
              aria-label="Carrito de compras y cotizador"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-gold-400 text-stone-950 text-[10px] font-extrabold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <div className="hidden sm:flex flex-col text-left leading-tight">
                <span className="text-[10px] uppercase tracking-wider text-stone-400">Mi Bolsa</span>
                <span className="text-xs font-bold text-white font-mono">{formatCLP(cartTotal)}</span>
              </div>
            </button>
          </div>
        </div>

        {/* Lower navigation bar - Desktop (Sur La Table style) */}
        <nav className="hidden lg:flex items-center justify-center space-x-1 py-2 border-t border-stone-100">
          <button
            onClick={() => onSelectCategory('todos')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase transition-colors ${
              activeCategory === 'todos'
                ? 'bg-stone-900 text-white'
                : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
            }`}
          >
            Todo el Catálogo
          </button>

          {navCategories.map((cat) => {
            const isSale = cat.id === 'ofertas';
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`group relative px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase transition-all flex items-center gap-1.5 ${
                  isActive
                    ? isSale ? 'bg-cherry-700 text-white' : 'bg-stone-900 text-white'
                    : isSale
                    ? 'text-cherry-700 font-bold hover:bg-cherry-50'
                    : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
                }`}
              >
                {getCategoryIcon(cat.icon)}
                <span>{cat.shortName}</span>
                {cat.badge && !isActive && (
                  <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold uppercase ${
                    isSale ? 'bg-cherry-100 text-cherry-800' : 'bg-stone-200 text-stone-800'
                  }`}>
                    {cat.badge}
                  </span>
                )}
              </button>
            );
          })}

          <button
            onClick={onScrollToRecipes}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase text-stone-700 hover:text-stone-900 hover:bg-stone-100 transition-colors flex items-center gap-1"
          >
            <span>Técnicas & Recetas</span>
          </button>
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl animate-fadeIn">
          <div className="text-xs uppercase font-bold tracking-wider text-stone-600 mb-2">
            Categorías de Productos
          </div>
          <div className="grid grid-cols-1 gap-1">
            <button
              onClick={() => { onSelectCategory('todos'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-between ${
                activeCategory === 'todos' ? 'bg-stone-900 text-white' : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <span>Ver Todo el Catálogo</span>
            </button>
            {navCategories.map((cat) => {
              const isSale = cat.id === 'ofertas';
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => { onSelectCategory(cat.id); setMobileMenuOpen(false); }}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-between transition-colors ${
                    isActive
                      ? isSale ? 'bg-cherry-700 text-white' : 'bg-stone-900 text-white'
                      : isSale
                      ? 'text-cherry-700 font-bold bg-cherry-50/70'
                      : 'text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {getCategoryIcon(cat.icon)}
                    <span>{cat.name}</span>
                  </div>
                  {cat.badge && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-stone-200 text-stone-800 font-bold">
                      {cat.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-stone-100 flex flex-col gap-2">
            <button
              onClick={() => { onScrollToStores(); setMobileMenuOpen(false); }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 font-semibold text-sm hover:bg-stone-100"
            >
              <Store className="w-4 h-4 text-cherry-700" />
              Nuestras 3 Tiendas en Providencia
            </button>
            <button
              onClick={() => { onScrollToRecipes(); setMobileMenuOpen(false); }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 font-semibold text-sm hover:bg-stone-100"
            >
              <Sparkles className="w-4 h-4 text-gold-500" />
              Guías de Técnicas & Recetas
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
