import { ShoppingCart, Store, User, Heart, Search, Shield, Moon, Sun } from "lucide-react";
import { useLocale } from "../lib/i18n";
import { useCart } from "../lib/cart";
import { useTheme } from "../lib/theme";

interface LayoutProps {
  page: string;
  onNavigate: (page: string) => void;
  children: React.ReactNode;
}

export function Layout({ page, onNavigate, children }: LayoutProps) {
  const { count: cartCount } = useCart();
  const { t } = useLocale();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b bg-bg/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
          <button
            type="button"
            onClick={() => onNavigate("catalog")}
            className="flex items-center gap-2 text-lg font-bold text-fg cursor-pointer"
          >
            <Store className="h-5 w-5 text-primary" />
            <span className="hidden sm:inline">Marketplace</span>
          </button>

          <nav className="ml-auto flex items-center gap-1">
            <button
              type="button"
              onClick={() => onNavigate("catalog")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                page === "catalog" ? "bg-primary/10 text-primary" : "text-fg-muted hover:text-fg"
              }`}
            >
              <Search className="h-4 w-4" />
              <span className="hidden sm:inline">{t.nav.catalog}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("favorites")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                page === "favorites" ? "bg-primary/10 text-primary" : "text-fg-muted hover:text-fg"
              }`}
            >
              <Heart className="h-4 w-4" />
              <span className="hidden sm:inline">{t.nav.favorites}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("cart")}
              className={`relative flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                page === "cart" ? "bg-primary/10 text-primary" : "text-fg-muted hover:text-fg"
              }`}
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden sm:inline">{t.nav.cart}</span>
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-fg">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onNavigate("profile")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                page === "profile" ? "bg-primary/10 text-primary" : "text-fg-muted hover:text-fg"
              }`}
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">{t.nav.profile}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("moderation")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                page === "moderation" ? "bg-primary/10 text-primary" : "text-fg-muted hover:text-fg"
              }`}
            >
              <Shield className="h-4 w-4" />
              <span className="hidden sm:inline">{t.nav.moderation}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-fg-muted hover:text-fg transition-colors cursor-pointer"
              title={theme === "dark" ? "Светлая тема" : "Тёмная тема"}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-6">
          {children}
        </div>
      </main>

      <footer className="border-t py-6 text-center text-xs text-fg-muted">
        Marketplace Demo &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
