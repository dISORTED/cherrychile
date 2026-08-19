import React, { useState, useEffect, useMemo } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ValueProps from './components/ValueProps';
import FeaturedCollections from './components/FeaturedCollections';
import BrandCarousel from './components/BrandCarousel';
import ProductCatalog from './components/ProductCatalog';
import StoreLocator from './components/StoreLocator';
import RecipeSection from './components/RecipeSection';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import QuickViewModal from './components/QuickViewModal';
import SearchModal from './components/SearchModal';
import WishlistDrawer from './components/WishlistDrawer';
import FloatingAssistant from './components/FloatingAssistant';
import PolicyModal from './components/PolicyModal';
import Footer from './components/Footer';

import { PRODUCTS } from './data/products';
import { formatCLP } from './utils/formatters';

export default function App() {
  // State with LocalStorage persistence
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('cherry_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState(() => {
    try {
      const saved = localStorage.getItem('cherry_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // UI Modals & Drawers
  const [activeCategory, setActiveCategory] = useState('todos');
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutConfig, setCheckoutConfig] = useState({
    deliveryMethod: 'pickup',
    total: 0,
    shippingCost: 0
  });
  const [policyType, setPolicyType] = useState(null);

  // Sync with LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('cherry_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('cherry_wishlist', JSON.stringify(wishlistIds));
    } catch (e) {
      console.error(e);
    }
  }, [wishlistIds]);

  // Cart Metrics
  const cartCount = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }, [cartItems]);

  const cartTotal = useMemo(() => {
    return cartItems.reduce((acc, item) => {
      const price = item.variant ? item.variant.price : item.product.price;
      return acc + price * item.quantity;
    }, 0);
  }, [cartItems]);

  // Wishlist Products
  const wishlistProducts = useMemo(() => {
    return PRODUCTS.filter(p => wishlistIds.includes(p.id));
  }, [wishlistIds]);

  // Cart Operations
  const handleAddToCart = (product, variant = null, quantity = 1) => {
    setCartItems(prev => {
      const variantId = variant?.id || 'default';
      const existingIdx = prev.findIndex(
        item => item.product.id === product.id && (item.variant?.id || 'default') === variantId
      );

      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, variant, quantity }];
      }
    });
  };

  const handleUpdateQuantity = (productId, variantId, newQty) => {
    setCartItems(prev => {
      const targetVarId = variantId || 'default';
      return prev.map(item => {
        if (item.product.id === productId && (item.variant?.id || 'default') === targetVarId) {
          return { ...item, quantity: newQty };
        }
        return item;
      });
    });
  };

  const handleRemoveFromCart = (productId, variantId) => {
    setCartItems(prev => {
      const targetVarId = variantId || 'default';
      return prev.filter(
        item => !(item.product.id === productId && (item.variant?.id || 'default') === targetVarId)
      );
    });
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Wishlist Toggle
  const handleToggleWishlist = (product) => {
    setWishlistIds(prev => {
      if (prev.includes(product.id)) {
        return prev.filter(id => id !== product.id);
      } else {
        return [...prev, product.id];
      }
    });
  };

  const handleRemoveFromWishlist = (productId) => {
    setWishlistIds(prev => prev.filter(id => id !== productId));
  };

  // Direct WhatsApp single item quote
  const handleDirectWhatsApp = (product, variant = null, quantity = 1) => {
    const varText = variant ? ` (Formato: ${variant.name})` : '';
    const price = variant ? variant.price : product.price;
    const msg = encodeURIComponent(
      `¡Hola Cherry Chile! Me interesa cotizar y consultar stock de:\n\n` +
      `📦 Producto: ${product.name}${varText}\n` +
      `🔢 Cantidad: ${quantity} unidad(es)\n` +
      `💰 Precio unitario: ${formatCLP(price)}\n` +
      `🏷️ SKU: ${product.sku}\n\n` +
      `¿Tienen stock disponible para retiro en Manuel Montt o despacho? ¡Muchas gracias!`
    );
    window.open(`https://api.whatsapp.com/send?phone=56998185589&text=${msg}`, '_blank');
  };

  // Direct WhatsApp full cart order quote
  const handleDirectWhatsAppOrder = (items, deliveryMethod, total) => {
    let itemsText = items.map((item, idx) => {
      const varText = item.variant ? ` [${item.variant.name}]` : '';
      const price = item.variant ? item.variant.price : item.product.price;
      return `${idx + 1}. ${item.product.name}${varText} x ${item.quantity} un = ${formatCLP(price * item.quantity)}`;
    }).join('\n');

    const deliveryText = deliveryMethod === 'pickup' 
      ? 'Retiro gratuito en tiendas de Manuel Montt, Providencia'
      : deliveryMethod === 'rm' 
      ? 'Despacho a Domicilio en Región Metropolitana'
      : 'Envío por pagar a Regiones (Starken / Blue Express)';

    const msg = encodeURIComponent(
      `🍒 *SOLICITUD DE COTIZACIÓN - CHERRY CHILE*\n\n` +
      `¡Hola equipo de ventas! Quisiera cotizar el siguiente pedido:\n\n` +
      `${itemsText}\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `🚚 *Modalidad:* ${deliveryText}\n` +
      `💵 *TOTAL ESTIMADO:* ${formatCLP(total)}\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `Quedo atento a la confirmación de stock y datos para transferencia/pago. ¡Gracias!`
    );

    window.open(`https://api.whatsapp.com/send?phone=56998185589&text=${msg}`, '_blank');
  };

  // Smooth Scroll Handlers
  const scrollToStores = () => {
    const el = document.getElementById('tiendas');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToRecipes = () => {
    const el = document.getElementById('recetas');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('catalogo');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    scrollToCatalog();
  };

  const handleSelectBrand = (brandName) => {
    setActiveCategory('todos');
    scrollToCatalog();
  };

  const handleProceedToCheckout = (deliveryMethod, total, shippingCost) => {
    setCheckoutConfig({ deliveryMethod, total, shippingCost });
    setCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-800 font-sans selection:bg-cherry-700 selection:text-white">
      
      {/* 1. Announcement Top Bar */}
      <AnnouncementBar onSelectStore={scrollToStores} />

      {/* 2. Header & Sticky Navigation */}
      <Header
        cartCount={cartCount}
        cartTotal={cartTotal}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onSelectCategory={handleSelectCategory}
        activeCategory={activeCategory}
        onScrollToStores={scrollToStores}
        onScrollToRecipes={scrollToRecipes}
      />

      {/* 3. Hero Section (Sur La Table Signature Floating Card) */}
      <HeroSection
        onExploreCategory={handleSelectCategory}
        onScrollToCatalog={scrollToCatalog}
      />

      {/* 4. Value Propositions (Kitchen Center Trust Bar) */}
      <ValueProps onSelectStore={scrollToStores} />

      {/* 5. Featured 4-Column Curated Collections (Sur La Table Pattern) */}
      <FeaturedCollections onSelectCategory={handleSelectCategory} />

      {/* 6. Official Brand Carousel */}
      <BrandCarousel onSelectBrand={handleSelectBrand} />

      {/* 7. Product Catalog with Faceted Search & Filters */}
      <ProductCatalog
        products={PRODUCTS}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        onAddToCart={handleAddToCart}
        onOpenQuickView={(p) => setQuickViewProduct(p)}
        onToggleWishlist={handleToggleWishlist}
        wishlistIds={wishlistIds}
        onDirectWhatsApp={handleDirectWhatsApp}
      />

      {/* 8. The 3 Providencia Manuel Montt Stores Module */}
      <StoreLocator />

      {/* 9. Pastry Inspiration & Recipe Guides (Sur La Table Editorial) */}
      <RecipeSection
        onOpenQuickView={(p) => setQuickViewProduct(p)}
        products={PRODUCTS}
      />

      {/* 10. Footer with Newsletter & Customer Care */}
      <Footer
        onOpenPolicy={(type) => setPolicyType(type)}
        onSelectCategory={handleSelectCategory}
        onScrollToStores={scrollToStores}
      />

      {/* Slide-out Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onProceedToCheckout={handleProceedToCheckout}
        onDirectWhatsAppOrder={handleDirectWhatsAppOrder}
      />

      {/* Slide-out Wishlist Drawer */}
      <WishlistDrawer
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        onRemoveFromWishlist={handleRemoveFromWishlist}
        onAddToCart={handleAddToCart}
        onOpenQuickView={(p) => setQuickViewProduct(p)}
      />

      {/* Search Modal with Instant Predictive Filtering */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        products={PRODUCTS}
        onSelectProduct={(p) => setQuickViewProduct(p)}
      />

      {/* Quick View Product Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          isWishlisted={wishlistIds.includes(quickViewProduct.id)}
          onDirectWhatsApp={handleDirectWhatsApp}
        />
      )}

      {/* Interactive Checkout Modal (Webpay, Mercado Pago, Bank Transfer with Confetti) */}
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartItems={cartItems}
        deliveryMethod={checkoutConfig.deliveryMethod}
        total={checkoutConfig.total}
        shippingCost={checkoutConfig.shippingCost}
        onClearCart={handleClearCart}
      />

      {/* Policies & FAQ Modal */}
      <PolicyModal
        type={policyType}
        onClose={() => setPolicyType(null)}
      />

      {/* Floating Virtual Assistant Concierge Widget */}
      <FloatingAssistant
        onOpenPolicy={(type) => setPolicyType(type)}
        onScrollToStores={scrollToStores}
      />

    </div>
  );
}
