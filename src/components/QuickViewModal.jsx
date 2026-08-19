import React, { useState } from 'react';
import { 
  X, 
  Star, 
  ShoppingBag, 
  Check, 
  MessageCircle, 
  Truck, 
  Store, 
  ShieldCheck,
  Heart,
  Plus,
  Minus
} from 'lucide-react';
import { formatCLP, calculateCuotas, calculateDiscount } from '../utils/formatters';

export default function QuickViewModal({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onDirectWhatsApp
}) {
  if (!product) return null;

  const [selectedVariant, setSelectedVariant] = useState(
    product.variants && product.variants.length > 0 ? product.variants[0] : null
  );
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [quantity, setQuantity] = useState(1);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const currentPrice = selectedVariant ? selectedVariant.price : product.price;
  const currentOriginalPrice = selectedVariant ? selectedVariant.originalPrice : product.originalPrice;
  const discountPercent = calculateDiscount(currentOriginalPrice, currentPrice);
  const cuotasInfo = calculateCuotas(currentPrice, 6);

  const handleAdd = () => {
    onAddToCart(product, selectedVariant, quantity);
    setAddedAnimation(true);
    setTimeout(() => {
      setAddedAnimation(false);
      onClose();
    }, 900);
  };

  const images = [product.image, product.secondaryImage].filter(Boolean);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      
      {/* Modal Box */}
      <div 
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-stone-200 animate-scaleIn my-8 max-h-[90vh] flex flex-col"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-900 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto p-6 sm:p-8 flex-1 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Left: Images */}
          <div className="flex flex-col gap-3">
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-stone-100 shadow-inner">
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-cover object-center"
              />
              {discountPercent > 0 && (
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-cherry-700 text-white text-xs font-extrabold shadow-md">
                  -{discountPercent}% DCTO
                </div>
              )}
            </div>

            {/* Thumbnail selector */}
            {images.length > 1 && (
              <div className="flex gap-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === img ? 'border-cherry-700 scale-105' : 'border-stone-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Miniatura" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Guarantees Box */}
            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200/80 text-xs space-y-2 mt-2">
              <div className="flex items-center gap-2 text-stone-700">
                <Store className="w-4 h-4 text-cherry-700" />
                <span>Disponible para retiro en tiendas <strong>Manuel Montt</strong></span>
              </div>
              <div className="flex items-center gap-2 text-stone-700">
                <Truck className="w-4 h-4 text-cherry-700" />
                <span>Despacho a todo Chile por pagar o retiro gratis</span>
              </div>
              <div className="flex items-center gap-2 text-stone-700">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Garantía de calidad Cherry Chile SpA</span>
              </div>
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="flex flex-col justify-between">
            <div>
              {/* Brand & Sku */}
              <div className="flex items-center justify-between text-xs text-stone-400 font-medium mb-1">
                <span className="text-cherry-800 font-bold uppercase tracking-wider text-sm">{product.brand}</span>
                <span className="font-mono">SKU: {product.sku}</span>
              </div>

              {/* Title */}
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 leading-tight mb-2">
                {product.name}
              </h2>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-stone-300'}`}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-stone-800">{product.rating} de 5</span>
                <span className="text-xs text-stone-400">({product.reviewCount} reseñas de clientes)</span>
              </div>

              {/* Price & Cuotas */}
              <div className="p-4 bg-cherry-50/50 rounded-2xl border border-cherry-100 mb-5">
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="text-3xl font-bold text-stone-900 font-mono tracking-tight">
                    {formatCLP(currentPrice * quantity)}
                  </span>
                  {currentOriginalPrice && currentOriginalPrice > currentPrice && (
                    <span className="text-sm text-stone-400 line-through font-mono">
                      {formatCLP(currentOriginalPrice * quantity)}
                    </span>
                  )}
                </div>
                <div className="text-xs text-stone-600 font-medium">
                  💳 Paga hasta en <strong className="text-cherry-900">6 cuotas de {formatCLP(Math.round((currentPrice * quantity) / 6))} sin interés</strong> con Mercado Pago
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-5">
                {product.description}
              </p>

              {/* Variants Selector */}
              {product.variants && product.variants.length > 1 && (
                <div className="mb-5">
                  <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-2">
                    Seleccionar Formato:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => setSelectedVariant(v)}
                        className={`text-xs font-bold px-3.5 py-2 rounded-xl border transition-all ${
                          selectedVariant?.id === v.id
                            ? 'border-cherry-700 bg-cherry-700 text-white shadow-md'
                            : 'border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-400'
                        }`}
                      >
                        {v.name} - {formatCLP(v.price)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Features List */}
              {product.features && product.features.length > 0 && (
                <div className="mb-6">
                  <span className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-2">
                    Especificaciones Clave:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-stone-600">
                    {product.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Quantity & CTA Action Buttons */}
            <div className="pt-4 border-t border-stone-100 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                {/* Quantity stepper */}
                <div className="flex items-center border border-stone-300 rounded-xl bg-stone-50 p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1.5 rounded-lg hover:bg-stone-200 text-stone-600"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-xs font-bold font-mono text-stone-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1.5 rounded-lg hover:bg-stone-200 text-stone-600"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={handleAdd}
                  disabled={!product.inStock}
                  className={`flex-1 py-3 px-6 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-md cursor-pointer ${
                    !product.inStock
                      ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                      : addedAnimation
                      ? 'bg-emerald-600 text-white'
                      : 'bg-stone-950 hover:bg-cherry-800 text-white'
                  }`}
                >
                  {addedAnimation ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>¡Agregado al Carrito!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Agregar al Carro</span>
                    </>
                  )}
                </button>

                {/* Wishlist Button */}
                <button
                  onClick={() => onToggleWishlist(product)}
                  className={`p-3 rounded-xl border transition-colors ${
                    isWishlisted 
                      ? 'border-cherry-700 bg-cherry-50 text-cherry-700' 
                      : 'border-stone-300 hover:border-stone-400 text-stone-600'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Direct WhatsApp Cotización */}
              <button
                onClick={() => onDirectWhatsApp(product, selectedVariant, quantity)}
                className="w-full py-2.5 px-4 rounded-xl border border-emerald-500 bg-emerald-50 text-emerald-800 font-bold text-xs uppercase tracking-wider hover:bg-emerald-600 hover:text-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600 group-hover:text-white" />
                <span>Cotizar {quantity > 1 ? `${quantity} unidades` : 'este producto'} por WhatsApp</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
