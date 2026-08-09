import { useState } from "react";
import { Minus, Plus, ShoppingCart, Trash2, ArrowLeft, Percent } from "lucide-react";
import { useLocale } from "../lib/i18n";
import { useCart } from "../lib/cart";
import { useToast } from "../components/ui/Toast";
import { Button } from "../components/ui/Button";
import { formatPrice } from "../lib/utils";

interface CartPageProps {
  onNavigate: (page: string) => void;
}

export function CartPage({ onNavigate }: CartPageProps) {
  const { t } = useLocale();
  const { items, updateQuantity, removeItem, total, clearCart } = useCart();
  const { showToast } = useToast();
  const [promoCode, setPromoCode] = useState("");

  const handleCheckout = () => {
    onNavigate("checkout");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-fg">{t.page.cart.title}</h1>
        <button
          type="button"
          onClick={() => onNavigate("catalog")}
          className="flex items-center gap-1.5 text-sm text-fg-muted hover:text-fg cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.page.cart.continueShopping}
        </button>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border bg-card py-20">
          <ShoppingCart className="mb-4 h-12 w-12 text-fg-muted" />
          <p className="text-sm text-fg-muted">{t.page.cart.empty}</p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => onNavigate("catalog")}
          >
            {t.page.cart.continueShopping}
          </Button>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center justify-between">
              <p className="text-sm text-fg-muted">
                {items.length} {items.length === 1 ? "товар" : items.length < 5 ? "товара" : "товаров"}
              </p>
              <button
                type="button"
                onClick={() => { if (window.confirm("Очистить корзину?")) { clearCart(); showToast(t.toast.removedFromCart); } }}
                className="text-sm text-destructive hover:text-destructive/80 cursor-pointer"
              >
                {t.page.cart.clearCart}
              </button>
            </div>

            {items.map((item) => (
              <div
                key={item.productId}
                className="flex gap-4 rounded-xl border bg-card p-4"
              >
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-muted">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-fg line-clamp-2">{item.title}</p>
                    <p className="shrink-0 text-sm font-bold text-fg">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center rounded-lg border">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="flex h-8 w-8 items-center justify-center text-fg-muted hover:text-fg cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="flex h-8 w-10 items-center justify-center text-sm font-medium text-fg border-x">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="flex h-8 w-8 items-center justify-center text-fg-muted hover:text-fg cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm text-fg-muted">{formatPrice(item.price)} / {t.page.cart.quantity.toLowerCase()}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => { if (window.confirm("Удалить товар из корзины?")) { removeItem(item.productId); showToast(t.toast.removedFromCart); } }}
                      className="flex h-8 w-8 items-center justify-center text-fg-muted hover:text-destructive cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4 rounded-xl border bg-card p-5">
              <h2 className="text-sm font-semibold text-fg">{t.page.cart.summary}</h2>

              <div className="flex items-center gap-2 rounded-lg border bg-bg px-3 py-2">
                <Percent className="h-4 w-4 text-fg-muted shrink-0" />
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Промокод"
                  className="flex-1 bg-transparent text-sm text-fg placeholder:text-fg-muted focus-visible:outline-none"
                />
              </div>

              <div className="space-y-2 border-t pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-fg-muted">Товары ({items.length})</span>
                  <span className="text-fg">{formatPrice(total)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-fg-muted">Доставка</span>
                  <span className="text-green-600 dark:text-green-400">Бесплатно</span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t pt-4">
                <span className="text-base font-semibold text-fg">{t.page.cart.total}</span>
                <span className="text-lg font-bold text-fg">{formatPrice(total)}</span>
              </div>

              <Button className="w-full" size="lg" onClick={handleCheckout}>
                {t.page.cart.checkout}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
