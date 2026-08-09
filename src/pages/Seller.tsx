import { useEffect, useState } from "react";
import { useLocale } from "../lib/i18n";
import { fetchSellerById } from "../api/sellers";
import { fetchProductsBySeller } from "../api/products";
import type { Seller as SellerType, Product } from "../types";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Skeleton } from "../components/ui/Skeleton";
import { formatPrice } from "../lib/utils";

interface SellerPageProps {
  sellerId: string;
  onSelectProduct: (id: string) => void;
  onNavigate: (page: string) => void;
}

export function SellerPage({ sellerId, onSelectProduct, onNavigate }: SellerPageProps) {
  const { t } = useLocale();
  const [seller, setSeller] = useState<SellerType | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const load = async () => {
      const [sel, prods] = await Promise.all([
        fetchSellerById(sellerId),
        fetchProductsBySeller(sellerId),
      ]);
      setSeller(sel ?? null);
      setProducts(prods);
      setLoading(false);
    };
    load();
  }, [sellerId]);

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="flex items-center gap-4">
          <Skeleton className="h-16 w-16 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-xl border bg-card overflow-hidden">
              <Skeleton className="aspect-square w-full" />
              <div className="space-y-2 p-4">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-5 w-1/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!seller) return null;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start gap-5 rounded-xl border bg-card p-6">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full bg-muted">
          {seller.avatar && <img src={seller.avatar} alt={seller.name} className="h-full w-full object-cover" />}
        </div>
        <div className="flex-1 space-y-2">
          <h1 className="text-xl font-semibold text-fg">{seller.name}</h1>
          <div className="flex flex-wrap items-center gap-3 text-sm text-fg-muted">
            <span>★ {seller.rating}</span>
            <span>•</span>
            <span>{seller.productCount} {t.page.seller.products.toLowerCase()}</span>
            <span>•</span>
            <span>{t.page.seller.joined} {seller.joinedAt}</span>
          </div>
          <p className="text-sm text-fg-muted leading-relaxed">{seller.description}</p>
        </div>
        <Button variant="outline" onClick={() => onNavigate("catalog")}>
          {t.page.seller.allProducts}
        </Button>
      </div>

      <div>
        <h2 className="text-base font-semibold text-fg mb-4">{t.page.seller.products}</h2>
        {products.length === 0 ? (
          <p className="text-sm text-fg-muted">{t.empty.noProducts}</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="rounded-xl border bg-card overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => onSelectProduct(product.id)}
              >
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="h-full w-full object-cover transition-transform hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-2 left-2 flex flex-wrap gap-1">
                    {product.tags.includes("hit") && <Badge variant="success">Хит</Badge>}
                    {product.tags.includes("new") && <Badge variant="default">New</Badge>}
                    {product.tags.includes("sale") && <Badge variant="warning">Sale</Badge>}
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <p className="text-sm font-medium text-fg line-clamp-2">{product.title}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-fg">{formatPrice(product.price)}</span>
                    {product.oldPrice && (
                      <span className="text-sm text-fg-muted line-through">{formatPrice(product.oldPrice)}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-fg-muted">
                    <span>★ {product.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
