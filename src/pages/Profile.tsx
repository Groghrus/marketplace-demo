import { useEffect, useState } from "react";
import { Mail, Package, Phone } from "lucide-react";
import { useLocale } from "../lib/i18n";
import { fetchOrders } from "../api/orders";
import type { Order } from "../types";
import { Skeleton } from "../components/ui/Skeleton";
import { formatPrice } from "../lib/utils";

const statusColors: Record<string, string> = {
  pending: "bg-muted text-fg-muted",
  paid: "bg-primary/10 text-primary",
  shipped: "bg-secondary text-secondary-fg",
  delivered: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  cancelled: "bg-destructive/10 text-destructive",
};

const statusLabels: Record<string, string> = {
  pending: "Ожидает",
  paid: "Оплачен",
  shipped: "Отправлен",
  delivered: "Доставлен",
  cancelled: "Отменён",
};

const user = {
  name: "Иван Петров",
  email: "ivan@example.com",
  phone: "+7 (999) 123-45-67",
  registered: "2025-03-15",
};

export function ProfilePage() {
  const { t } = useLocale();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await fetchOrders();
      setOrders(data.reverse());
      setLoading(false);
    };
    load();
  }, []);

  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start gap-5 rounded-xl border bg-card p-6">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
          {user.name.split(" ").map((n) => n[0]).join("")}
        </div>
        <div className="flex-1 space-y-3">
          <div>
            <h1 className="text-xl font-semibold text-fg">{user.name}</h1>
            <p className="text-xs text-fg-muted">{t.page.seller.joined} {user.registered}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-fg-muted">
            <span className="flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" />
              {user.email}
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5" />
              {user.phone}
            </span>
          </div>
          <div className="flex items-center gap-6 pt-1">
            <div>
              <p className="text-lg font-bold text-fg">{orders.length}</p>
              <p className="text-xs text-fg-muted">{t.page.profile.orders.toLowerCase()}</p>
            </div>
            <div>
              <p className="text-lg font-bold text-fg">{formatPrice(totalSpent)}</p>
              <p className="text-xs text-fg-muted">{t.page.profile.totalSpent.toLowerCase()}</p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-fg mb-4">{t.page.profile.orders}</h2>

        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 2 }).map((_, i) => (
              <Skeleton key={i} className="h-24 w-full rounded-xl" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border bg-card py-16">
            <Package className="mb-4 h-12 w-12 text-fg-muted" />
            <p className="text-sm text-fg-muted">{t.page.profile.noOrders}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <div key={order.id} className="rounded-xl border bg-card p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-sm font-medium text-fg">{order.id}</p>
                    <p className="text-xs text-fg-muted">{order.createdAt}</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[order.status] ?? ""}`}>
                    {statusLabels[order.status] ?? order.status}
                  </span>
                </div>
                <div className="space-y-1 mb-3">
                  {order.items.map((item, i) => (
                    <p key={i} className="text-sm text-fg-muted">
                      {item.title} × {item.quantity} — {formatPrice(item.price * item.quantity)}
                    </p>
                  ))}
                </div>
                <div className="flex items-center justify-between border-t pt-3">
                  <p className="text-xs text-fg-muted">{order.address}</p>
                  <p className="text-sm font-bold text-fg">{formatPrice(order.total)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
