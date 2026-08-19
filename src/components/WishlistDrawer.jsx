import React from 'react';
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { formatCLP } from '../utils/formatters';

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlistProducts = [],
  onRemoveFromWishlist,
  onAddToCart,
  onOpenQuickView
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        
        {/* Drawer Panel */}
        <div className="w-screen max-w-md bg-white shadow-2xl border-l border-stone-200 flex flex-col justify-between animate-slideLeft">
          
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-stone-200 flex items-center justify-between bg-stone-50">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-cherry-100 text-cherry-700 flex items-center justify-center shadow">
                <Heart className="w-4 h-4 fill-current" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-stone-900 leading-none">
                  Mis Favoritos
                </h2>
                <span className="text-xs text-stone-500 font-medium">
                  {wishlistProducts.length} items guardados
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
            {wishlistProducts.length === 0 ? (
              <div className="text-center py-16 px-4">
                <div className="w-16 h-16 rounded-full bg-stone-100 text-stone-300 flex items-center justify-center mx-auto mb-4 text-3xl">
                  🤍
                </div>
                <h3 className="font-serif text-xl font-bold text-stone-800 mb-1">
                  Aún no tienes favoritos
                </h3>
                <p className="text-xs text-stone-500 mb-6">
                  Guarda tus chocolates, batidoras y moldes favoritos para no perderlos de vista.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-full bg-stone-900 text-white font-bold text-xs uppercase tracking-wider hover:bg-cherry-800 transition-colors"
                >
                  Explorar Catálogo
                </button>
              </div>
            ) : (
              wishlistProducts.map((product) => (
                <div
                  key={product.id}
                  className="p-3 rounded-2xl border border-stone-200/80 bg-stone-50/50 flex items-center justify-between gap-3"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 rounded-xl object-cover bg-white flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] uppercase font-bold text-cherry-800 block">
                      {product.brand}
                    </span>
                    <h4 
                      onClick={() => { onClose(); onOpenQuickView(product); }}
                      className="text-xs font-bold text-stone-900 truncate hover:text-cherry-800 cursor-pointer"
                    >
                      {product.name}
                    </h4>
                    <span className="text-xs font-mono font-bold text-stone-900 block mt-0.5">
                      {formatCLP(product.price)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => {
                        onAddToCart(product);
                        onRemoveFromWishlist(product.id);
                      }}
                      className="p-2 rounded-xl bg-stone-900 hover:bg-cherry-800 text-white transition-colors"
                      title="Mover a la bolsa"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onRemoveFromWishlist(product.id)}
                      className="p-2 rounded-xl text-stone-400 hover:text-red-600 hover:bg-stone-200 transition-colors"
                      title="Eliminar de favoritos"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {wishlistProducts.length > 0 && (
            <div className="p-5 border-t border-stone-200 bg-stone-50">
              <button
                onClick={onClose}
                className="w-full py-3 rounded-xl bg-stone-950 hover:bg-cherry-800 text-white font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Continuar Comprando
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
