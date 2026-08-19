import React, { useState } from 'react';
import { Heart, Eye, ShoppingBag, Star, Check, MessageCircle } from 'lucide-react';
import { formatCLP, calculateCuotas, calculateDiscount } from '../utils/formatters';

export default function ProductCard({ 
  product, 
  onAddToCart, 
  onOpenQuickView, 
  onToggleWishlist, 
  isWishlisted,
  onDirectWhatsApp
}) {
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants && product.variants.length > 0 ? product.variants[0] : null
  );
  const [addedAnimation, setAddedAnimation] = useState(false);
  const [imageHovered, setImageHovered] = useState(false);

  const currentPrice = selectedVariant ? selectedVariant.price : product.price;
  const currentOriginalPrice = selectedVariant ? selectedVariant.originalPrice : product.originalPrice;
  const discountPercent = calculateDiscount(currentOriginalPrice, currentPrice);
  const cuotasInfo = calculateCuotas(currentPrice, 6);

  const handleAdd = (e) => {
    e.stopPropagation();
    onAddToCart(product, selectedVariant);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1400);
  };

  return (
    <div className="group relative bg-white rounded-3xl border border-stone-200/80 p-4 shadow-sm hover:shadow-card transition-all duration-300 flex flex-col justify-between">
      
      {/* Top Part: Badges & Wishlist */}
      <div>
        <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-stone-100 mb-4">
          
          {/* Main & Secondary Hover Image */}
          <img
            src={imageHovered && product.secondaryImage ? product.secondaryImage : product.image}
            alt={product.name}
            className="w-full h-full object-cover object-center transition-all duration-500 group-hover:scale-105"
            onMouseEnter={() => setImageHovered(true)}
            onMouseLeave={() => setImageHovered(false)}
          />

          {/* Badges on Top Left */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
            {discountPercent > 0 && (
              <span className="px-2.5 py-1 rounded-full bg-cherry-700 text-white text-[10px] font-extrabold tracking-wider uppercase shadow">
                -{discountPercent}%
              </span>
            )}
            {product.badge && discountPercent === 0 && (
              <span className="px-2.5 py-1 rounded-full bg-stone-900 text-gold-300 text-[10px] font-extrabold tracking-wider uppercase shadow">
                {product.badge}
              </span>
            )}
            {!product.inStock && (
              <span className="px-2.5 py-1 rounded-full bg-stone-500 text-white text-[10px] font-bold uppercase">
                Agotado
              </span>
            )}
          </div>

          {/* Wishlist Heart Button */}
          <button
            onClick={(e) => { e.stopPropagation(); onToggleWishlist(product); }}
            aria-label="Agregar a favoritos"
            className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md transition-all duration-200 z-10 ${
              isWishlisted
                ? 'bg-cherry-50 text-cherry-700 shadow-md scale-110'
                : 'bg-white/80 text-stone-600 hover:bg-white hover:text-cherry-700 hover:scale-105'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>

          {/* Quick View Button on Image Bottom */}
          <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 hidden sm:block">
            <button
              onClick={() => onOpenQuickView(product)}
              className="w-full py-2.5 px-4 rounded-xl bg-white/95 backdrop-blur text-stone-900 text-xs font-bold uppercase tracking-wider shadow-md hover:bg-stone-900 hover:text-white transition-colors flex items-center justify-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Vista Rápida</span>
            </button>
          </div>
        </div>

        {/* Brand & Category */}
        <div className="flex items-center justify-between text-xs text-stone-400 font-medium mb-1">
          <span className="text-cherry-800 font-bold uppercase tracking-wider">{product.brand}</span>
          <span className="text-[11px] font-mono">SKU: {product.sku}</span>
        </div>

        {/* Product Title */}
        <h3 
          onClick={() => onOpenQuickView(product)}
          className="font-serif text-lg sm:text-xl font-bold text-stone-900 hover:text-cherry-800 transition-colors line-clamp-2 cursor-pointer leading-snug mb-2"
          title={product.name}
        >
          {product.name}
        </h3>

        {/* Star rating (Sur La Table & KC style) */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex items-center text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-stone-300'}`} 
              />
            ))}
          </div>
          <span className="text-xs font-bold text-stone-700">{product.rating}</span>
          <span className="text-xs text-stone-400">({product.reviewCount})</span>
        </div>

        {/* Variant Selectors if any */}
        {product.variants && product.variants.length > 1 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {product.variants.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedVariant(v)}
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-all ${
                  selectedVariant?.id === v.id
                    ? 'border-cherry-700 bg-cherry-50 text-cherry-900 font-bold shadow-xs'
                    : 'border-stone-200 text-stone-600 hover:border-stone-400 bg-stone-50'
                }`}
              >
                {v.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Part: Pricing & CTAs */}
      <div className="pt-3 border-t border-stone-100 mt-2">
        {/* Price row */}
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-xl sm:text-2xl font-bold text-stone-900 font-mono tracking-tight">
            {formatCLP(currentPrice)}
          </span>
          {currentOriginalPrice && currentOriginalPrice > currentPrice && (
            <span className="text-xs text-stone-400 line-through font-mono">
              {formatCLP(currentOriginalPrice)}
            </span>
          )}
        </div>

        {/* Cuotas sin interés (Kitchen Center style) */}
        <div className="text-[11px] text-stone-500 mb-3.5 font-medium flex items-center gap-1">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          <span>o <strong>6 cuotas</strong> de <strong>{cuotasInfo.cuotaFormatted}</strong> sin interés</span>
        </div>

        {/* Action Button */}
        <div className="grid grid-cols-5 gap-1.5">
          <button
            onClick={handleAdd}
            disabled={!product.inStock}
            className={`col-span-4 py-2.5 px-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-1.5 shadow-sm cursor-pointer ${
              !product.inStock
                ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                : addedAnimation
                ? 'bg-emerald-600 text-white'
                : 'bg-stone-950 hover:bg-cherry-800 text-white active:scale-98'
            }`}
          >
            {addedAnimation ? (
              <>
                <Check className="w-4 h-4" />
                <span>¡Agregado!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Agregar</span>
              </>
            )}
          </button>

          {/* Quick WhatsApp Cotización Button */}
          <button
            onClick={() => onDirectWhatsApp(product, selectedVariant)}
            title="Cotizar este producto directamente por WhatsApp"
            className="col-span-1 py-2.5 rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white transition-colors flex items-center justify-center"
          >
            <MessageCircle className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
}
