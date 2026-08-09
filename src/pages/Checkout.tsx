import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { useLocale } from "../lib/i18n";
import { useCart } from "../lib/cart";
import { useToast } from "../components/ui/Toast";
import { createOrder } from "../api/orders";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { formatPrice } from "../lib/utils";

interface CheckoutPageProps {
  onNavigate: (page: string) => void;
}

export function CheckoutPage({ onNavigate }: CheckoutPageProps) {
  const { t } = useLocale();
  const { items, total, clearCart } = useCart();
  const { showToast } = useToast();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState<"cash" | "card">("card");
  const [submitting, setSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!name.trim() || !email.trim() || !address.trim()) return;
    setSubmitting(true);
    try {
      const order = await createOrder({
        items: items.map((i) => ({
          productId: i.productId,
          title: i.title,
          price: i.price,
          quantity: i.quantity,
        })),
        total,
        status: "pending",
        customerName: name.trim(),
        customerEmail: email.trim(),
        address: address.trim(),
      });
      setOrderNumber(order.id);
      clearCart();
      showToast(t.toast.orderPlaced);
    } finally {
      setSubmitting(false);
    }
  };

  if (orderNumber) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border bg-card py-20 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
          <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
        </div>
        <h2 className="text-xl font-semibold text-fg mb-2">{t.page.checkout.orderSuccess}</h2>
        <p className="text-sm text-fg-muted mb-1">{t.page.checkout.orderNumber}: <span className="font-medium text-fg">{orderNumber}</span></p>
        <Button className="mt-6" onClick={() => onNavigate("catalog")}>
          <ShoppingBag className="h-4 w-4" />
          {t.page.checkout.backToCatalog}
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-fg">{t.page.checkout.title}</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div className="rounded-xl border bg-card p-5 space-y-4">
            <h2 className="text-sm font-semibold text-fg">Контактные данные</h2>
            <Input
              id="checkout-name"
              label={t.page.checkout.nameLabel}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Иван Петров"
            />
            <Input
              id="checkout-email"
              label={t.page.checkout.emailLabel}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ivan@example.com"
            />
            <Input
              id="checkout-phone"
              label={t.page.checkout.phoneLabel}
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+7 (999) 123-45-67"
            />
            <Input
              id="checkout-address"
              label={t.page.checkout.addressLabel}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="г. Москва, ул. Ленина, д. 10, кв. 5"
            />
          </div>

          <div className="rounded-xl border bg-card p-5 space-y-4">
            <h2 className="text-sm font-semibold text-fg">{t.page.checkout.paymentLabel}</h2>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setPayment("card")}
                className={`flex flex-1 items-center gap-3 rounded-lg border p-4 text-left cursor-pointer transition-colors ${
                  payment === "card"
                    ? "border-primary bg-primary/5"
                    : "hover:bg-secondary"
                }`}
              >
                <div className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                  payment === "card" ? "border-primary" : "border-fg-muted"
                }`}>
                  {payment === "card" && <div className="h-2.5 w-2.5 rounded-full bg-primary" />}
                </div>
                <div>
                  <p className="text-sm font-medium text-fg">{t.page.checkout.paymentCard}</p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setPayment("cash")}
                className={`flex flex-1 items-center gap-3 rounded-lg border p-4 text-left cursor-pointer transition-colors ${
                  payment === "cash"
                    ? "border-primary bg-primary/5"
                    : "hover:bg-secondary"
                }`}
              >
                <div className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                  payment === "cash" ? "border-primary" : "border-fg-muted"
                }`}>
                  {payment === "cash" && <div className="h-2.5 w-2.5 rounded-full bg-primary" />}
                </div>
                <div>
                  <p className="text-sm font-medium text-fg">{t.page.checkout.paymentCash}</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-4 rounded-xl border bg-card p-5">
            <h2 className="text-sm font-semibold text-fg">{t.page.cart.summary}</h2>

            <div className="space-y-3">
              <div className="space-y-1.5">
                {items.map((item) => (
                  <div key={item.productId} className="flex items-center justify-between text-sm">
                    <span className="text-fg-muted truncate max-w-[180px]">{item.title} x{item.quantity}</span>
                    <span className="text-fg shrink-0">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t pt-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-fg-muted">{t.page.cart.total}</span>
                <span className="text-lg font-bold text-fg">{formatPrice(total)}</span>
              </div>
            </div>

            <Button
              className="w-full"
              size="lg"
              disabled={!name.trim() || !email.trim() || !address.trim() || submitting || items.length === 0}
              onClick={handleSubmit}
            >
              {submitting ? t.page.checkout.placing : t.page.checkout.placeOrder}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
