import { useEffect, useState } from "react";
import { LocaleProvider, useLocale } from "./lib/i18n";
import { ToastProvider } from "./components/ui/Toast";
import { CartProvider } from "./lib/cart";
import { FavoritesProvider } from "./lib/favorites";
import { ThemeProvider } from "./lib/theme";
import { Layout } from "./components/Layout";
import { CatalogPage } from "./pages/Catalog";
import { ProductDetailPage } from "./pages/ProductDetail";
import { CartPage } from "./pages/Cart";
import { CheckoutPage } from "./pages/Checkout";
import { FavoritesPage } from "./pages/Favorites";
import { ProfilePage } from "./pages/Profile";
import { SellerPage } from "./pages/Seller";
import { ModerationPage } from "./pages/Moderation";

function AppContent() {
  const [page, setPage] = useState("catalog");
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [selectedSeller, setSelectedSeller] = useState<string | null>(null);
  const { t } = useLocale();

  const handleNavigate = (p: string) => {
    setPage(p);
    if (p !== "product") setSelectedProduct(null);
    if (p !== "seller") setSelectedSeller(null);
  };

  const handleSelectProduct = (id: string) => {
    setSelectedProduct(id);
    setPage("product");
  };

  const handleViewSellerProducts = (sellerId: string) => {
    setSelectedSeller(sellerId);
    setPage("seller");
  };

  useEffect(() => {
    const titles: Record<string, string> = {
      catalog: t.page.catalog.title,
      product: selectedProduct ?? "Product",
      cart: t.page.cart.title,
      checkout: t.page.checkout.title,
      profile: t.page.profile.title,
      favorites: t.nav.favorites,
      seller: "",
      moderation: t.page.moderation.title,
    };
    document.title = `${titles[page] ?? "Marketplace"} — Marketplace`;
  }, [page, t, selectedProduct]);

  return (
    <CartProvider>
      <FavoritesProvider>
        <ThemeProvider>
        <ToastProvider>
          <Layout page={page} onNavigate={handleNavigate}>
            {page === "catalog" && (
              <CatalogPage
                onNavigate={handleNavigate}
                onSelectProduct={handleSelectProduct}
              />
            )}
            {page === "product" && selectedProduct && (
              <ProductDetailPage
                productId={selectedProduct}
                onNavigate={handleNavigate}
                onSelectProduct={handleSelectProduct}
                onViewSellerProducts={handleViewSellerProducts}
              />
            )}
            {page === "cart" && <CartPage onNavigate={handleNavigate} />}
            {page === "checkout" && <CheckoutPage onNavigate={handleNavigate} />}
            {page === "favorites" && <FavoritesPage onSelectProduct={handleSelectProduct} onNavigate={handleNavigate} />}
            {page === "profile" && <ProfilePage />}
            {page === "seller" && selectedSeller && <SellerPage sellerId={selectedSeller} onSelectProduct={handleSelectProduct} onNavigate={handleNavigate} />}
            {page === "moderation" && <ModerationPage />}
          </Layout>
        </ToastProvider>
        </ThemeProvider>
      </FavoritesProvider>
    </CartProvider>
  );
}

export default function App() {
  return (
    <LocaleProvider>
      <AppContent />
    </LocaleProvider>
  );
}
