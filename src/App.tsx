import { useState, useMemo, useEffect } from 'react';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { TrustStrip } from './components/TrustStrip.tsx';
import { CatalogSection, SortOption } from './components/CatalogSection.tsx';
import { CategoriesBento } from './components/CategoriesBento.tsx';
import { FeaturedMuseum } from './components/FeaturedMuseum.tsx';
import { Studio3DCustomizer } from './components/Studio3DCustomizer.tsx';
import { PromoBanner } from './components/PromoBanner.tsx';
import { Newsletter } from './components/Newsletter.tsx';
import { Footer } from './components/Footer.tsx';
import { MobileBottomNav } from './components/MobileBottomNav.tsx';
import { CartDrawer } from './components/CartDrawer.tsx';
import { WishlistDrawer } from './components/WishlistDrawer.tsx';
import { ProductModal } from './components/ProductModal.tsx';
import { WholesaleModal } from './components/WholesaleModal.tsx';
import { CheckoutModal } from './components/CheckoutModal.tsx';
import { AccountModal } from './components/AccountModal.tsx';
import { ContactModal } from './components/ContactModal.tsx';
import { PRODUCTS } from './data/products.ts';
import { Product, CartItem } from './types.ts';

const WISHLIST_STORAGE_KEY = 'cstore_wishlist';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([
    { product: PRODUCTS[0], quantity: 1 },
    { product: PRODUCTS[3], quantity: 1 },
  ]);

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('inicio');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [onlyFreeShipping, setOnlyFreeShipping] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isWholesaleOpen, setIsWholesaleOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch (e) {
      console.error('Error guardando lista de deseos en localStorage', e);
    }
  }, [wishlist]);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const wishlistedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleToggleFavorite = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.includes(product.id);
      if (exists) {
        showToast(`"${product.name}" eliminado de tu lista de deseos`);
        return prev.filter((id) => id !== product.id);
      } else {
        showToast(`"${product.name}" guardado en tu lista de deseos`);
        return [...prev, product.id];
      }
    });
  };

  const handleRemoveFromWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => prev.filter((id) => id !== productId));
    if (product) {
      showToast(`"${product.name}" eliminado de tu lista de deseos`);
    }
  };

  const handleClearWishlist = () => {
    setWishlist([]);
    showToast('Lista de deseos vaciada');
  };

  const handleAddAllWishlistToCart = () => {
    if (wishlistedProducts.length === 0) return;
    setCart((prev) => {
      const updated = [...prev];
      wishlistedProducts.forEach((product) => {
        const existingIndex = updated.findIndex((item) => item.product.id === product.id);
        if (existingIndex > -1) {
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + 1,
          };
        } else {
          updated.push({ product, quantity: 1 });
        }
      });
      return updated;
    });
    setIsWishlistOpen(false);
    setIsCartOpen(true);
    showToast(`${wishlistedProducts.length} productos agregados al carrito`);
  };

  const handleAddToCart = (product: Product, quantity = 1, selectedColor?: string) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.selectedColor === selectedColor
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.selectedColor === selectedColor
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity, selectedColor }];
    });
    showToast(`"${product.name}" agregado al carrito`);
  };

  const handleDirectBuy = (product: Product, quantity = 1, selectedColor?: string) => {
    handleAddToCart(product, quantity, selectedColor);
    setSelectedProduct(null);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const museumProducts = useMemo(
    () => PRODUCTS.filter((p) => p.isMuseum || p.price >= 400000).slice(0, 3),
    []
  );

  const deskProducts = useMemo(
    () => [
      PRODUCTS.find((p) => p.id === 'hollow-knight')!,
      PRODUCTS.find((p) => p.id === 'charizard-fuego')!,
      PRODUCTS.find((p) => p.id === 'guante-thanos-1-1')!,
      PRODUCTS.find((p) => p.id === 'alastor-demon')!,
    ].filter(Boolean),
    []
  );

  const filteredCatalogProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (activeCategory === 'figuras-gran-escala') {
      list = list.filter((p) => p.isMuseum || p.category.includes('Gran Escala'));
    } else if (activeCategory === 'figuras-anime') {
      list = list.filter((p) => p.categorySlug === 'figuras');
    } else if (activeCategory !== 'inicio' && activeCategory !== 'todos') {
      list = list.filter((p) => p.categorySlug === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (onlyFreeShipping) {
      list = list.filter((p) => p.freeShipping);
    }

    if (onlyFavorites) {
      list = list.filter((p) => wishlist.includes(p.id));
    }

    if (sortBy === 'newest') {
      list.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    } else if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [activeCategory, searchQuery, onlyFreeShipping, onlyFavorites, sortBy, wishlist]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleClearAllFilters = () => {
    setActiveCategory('inicio');
    setSearchQuery('');
    setOnlyFreeShipping(false);
    setOnlyFavorites(false);
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen bg-[#0B0D11] text-[#E6E9F0] flex flex-col pb-14 md:pb-0 selection:bg-[#FF4D52]/30 selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 bg-[#151922] text-white px-4 py-3 rounded-xl border border-[#364054] shadow-2xl flex items-center gap-2.5 animate-slideUp">
          <span className="material-symbols-outlined text-[#00E599] text-[19px]">
            check_circle
          </span>
          <span className="text-xs font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Global App Header */}
      <Header
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        wishlistCount={wishlist.length}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          scrollToSection('catalogo');
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenMayorista={() => setIsWholesaleOpen(true)}
        onOpenContacto={() => setIsContactOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOpenCustomizer={() => scrollToSection('cotizador-3d')}
        products={PRODUCTS}
        onSelectProduct={(p) => setSelectedProduct(p)}
        onAddToCart={(p) => handleAddToCart(p, 1)}
      />

      {/* Main Content */}
      <main className="w-full flex-1">
        {/* Hero App Showcase (hide only if user is actively searching via search bar) */}
        {!searchQuery.trim() && (
          <>
            <Hero
              onExploreClick={() => scrollToSection('catalogo')}
              onOpenCustomizer={() => scrollToSection('cotizador-3d')}
              onQuickView={(p) => setSelectedProduct(p)}
              showcaseProducts={museumProducts}
              isFavorite={(id) => wishlist.includes(id)}
              onToggleFavorite={handleToggleFavorite}
            />

            <TrustStrip
              onOpenMayorista={() => setIsWholesaleOpen(true)}
              onCustomModelClick={() => scrollToSection('cotizador-3d')}
            />
          </>
        )}

        {/* Interactive App Catalog with Live Tabs, Filters & Sorting */}
        <CatalogSection
          products={filteredCatalogProducts}
          activeCategory={activeCategory}
          onSelectCategory={(slug) => setActiveCategory(slug)}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onlyFreeShipping={onlyFreeShipping}
          onToggleFreeShipping={() => setOnlyFreeShipping((v) => !v)}
          onlyFavorites={onlyFavorites}
          onToggleOnlyFavorites={() => setOnlyFavorites((v) => !v)}
          searchQuery={searchQuery}
          onClearFilters={handleClearAllFilters}
          onAddToCart={(p) => handleAddToCart(p, 1)}
          onQuickView={(p) => setSelectedProduct(p)}
          wishlist={wishlist}
          onToggleFavorite={handleToggleFavorite}
        />

        {/* Collections & Museum Highlights when on default browse */}
        {!searchQuery.trim() && activeCategory === 'inicio' && (
          <>
            <CategoriesBento
              onSelectCategory={(slug) => {
                setActiveCategory(slug);
                scrollToSection('catalogo');
              }}
            />

            <FeaturedMuseum
              museumProducts={museumProducts}
              deskProducts={deskProducts}
              onAddToCart={(p) => handleAddToCart(p, 1)}
              onQuickView={(p) => setSelectedProduct(p)}
              onDirectBuy={(p) => handleDirectBuy(p, 1)}
              isFavorite={(id) => wishlist.includes(id)}
              onToggleFavorite={handleToggleFavorite}
            />
          </>
        )}

        {/* Interactive 3D Print Customizer & STL Quote Studio */}
        <Studio3DCustomizer
          onAddCustomToCart={(customProduct, qty, color) => {
            handleAddToCart(customProduct, qty, color);
            setIsCartOpen(true);
          }}
        />

        <PromoBanner onOpenMayorista={() => setIsWholesaleOpen(true)} />
        <Newsletter />
      </main>

      {/* Global Footer */}
      <Footer
        onSelectCategory={(slug) => {
          setActiveCategory(slug);
          scrollToSection('catalogo');
        }}
        onOpenMayorista={() => setIsWholesaleOpen(true)}
        onOpenContacto={() => setIsContactOpen(true)}
      />

      {/* Mobile App Bottom Navigation */}
      <MobileBottomNav
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onGoHome={() => {
          handleClearAllFilters();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onGoCatalog={() => scrollToSection('catalogo')}
        onOpenCustomizer={() => scrollToSection('cotizador-3d')}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Slide-over Drawers & Modals */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        products={wishlistedProducts}
        onRemoveFromWishlist={handleRemoveFromWishlist}
        onAddToCart={(p) => handleAddToCart(p, 1)}
        onAddAllToCart={handleAddAllWishlistToCart}
        onClearWishlist={handleClearWishlist}
        onQuickView={(p) => setSelectedProduct(p)}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onDirectBuy={handleDirectBuy}
        isFavorite={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
        onToggleFavorite={handleToggleFavorite}
      />

      <WholesaleModal
        isOpen={isWholesaleOpen}
        onClose={() => setIsWholesaleOpen(false)}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        onClearCart={handleClearCart}
      />

      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
