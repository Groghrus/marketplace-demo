import { useEffect, useState } from "react";
import { Heart, ShoppingBag } from "lucide-react";
import { useLocale } from "../lib/i18n";
import { useFavorites } from "../lib/favorites";
import { useToast } from "../components/ui/Toast";
import { fetchProducts } from "../api/products";
import type { Product } from "../types";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Skeleton } from "../components/ui/Skeleton";
import { Button } from "../components/ui/Button";
import { formatPrice } from "../lib/utils";

interface FavoritesPageProps {
  onSelectProduct: (id: string) => void;
  onNavigate: (page: string) => void;
}

export function FavoritesPage({ onSelectProduct, onNavigate }: FavoritesPageProps) {
  const { t } = useLocale();
  const { favoriteIds, removeFavorite } = useFavorites();
  const { showToast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const all = await fetchProducts();
      setProducts(all.filter((p) => favoriteIds.includes(p.id)));
      setLoading(false);
    };
    load();
  }, [favoriteIds]);

  if (loading) {
    return (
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
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-fg">{t.nav.favorites}</h1>

      {favoriteIds.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border bg-card py-20">
          <Heart className="mb-4 h-12 w-12 text-fg-muted" />
          <p className="text-sm text-fg-muted">{t.page.profile.noFavorites}</p>
          <Button variant="outline" className="mt-4" onClick={() => onNavigate("catalog")}>
            <ShoppingBag className="h-4 w-4" />
            {t.page.catalog.title}
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer" onClick={() => onSelectProduct(product.id)}>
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
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); removeFavorite(product.id); showToast(t.toast.removedFromFavorites); }}
                  className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-rose-500 hover:bg-white cursor-pointer shadow-sm"
                >
                  <Heart className="h-4 w-4 fill-rose-500" />
                </button>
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
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
