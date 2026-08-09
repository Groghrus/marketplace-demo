import { useEffect, useMemo, useState } from "react";
import { AlertCircle, Heart, RefreshCw, Search, X } from "lucide-react";
import { useLocale } from "../lib/i18n";
import { useFavorites } from "../lib/favorites";
import { useToast } from "../components/ui/Toast";
import { fetchProducts } from "../api/products";
import { fetchRootCategories, fetchSubcategories } from "../api/categories";
import type { Product, Category } from "../types";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Skeleton } from "../components/ui/Skeleton";
import { Select } from "../components/ui/Select";
import { Button } from "../components/ui/Button";
import { formatPrice } from "../lib/utils";

const PAGE_SIZE = 8;

interface CatalogPageProps {
  onNavigate: (page: string) => void;
  onSelectProduct: (id: string) => void;
}

type SortKey = "newest" | "price_asc" | "price_desc" | "rating";

function CatalogSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="rounded-xl border bg-card overflow-hidden">
          <Skeleton className="aspect-square w-full" />
          <div className="space-y-2 p-4">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
            <Skeleton className="h-5 w-1/3" />
          </div>
        </div>
      ))}
    </div>
  );
}

function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border bg-card py-16">
      <AlertCircle className="mb-3 h-12 w-12 text-destructive" />
      <p className="text-sm text-fg-muted mb-4">{message}</p>
      <Button variant="outline" onClick={onRetry}>
        <RefreshCw className="h-4 w-4" />
        Повторить
      </Button>
    </div>
  );
}

export function CatalogPage({ onNavigate: _onNavigate, onSelectProduct }: CatalogPageProps) {
  const { t } = useLocale();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [rootCats, setRootCats] = useState<Category[]>([]);
  const [subCats, setSubCats] = useState<Category[]>([]);

  const [search, setSearch] = useState("");
  const [selectedRoot, setSelectedRoot] = useState<string | null>(null);
  const [selectedSub, setSelectedSub] = useState<string | null>(null);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState<SortKey>("newest");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [prods, cats] = await Promise.all([
        fetchProducts(),
        fetchRootCategories(),
      ]);
      setProducts(prods);
      setRootCats(cats);
    } catch {
      setError("Ошибка загрузки данных");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [search, selectedRoot, selectedSub, priceMin, priceMax, minRating, sort, products]);

  const handleSelectRoot = async (rootId: string | null) => {
    setSelectedRoot(rootId);
    setSelectedSub(null);
    if (rootId) {
      const subs = await fetchSubcategories(rootId);
      setSubCats(subs);
    } else {
      setSubCats([]);
    }
  };

  const allCategories = useMemo(() => {
    const cats: Category[] = [...rootCats];
    if (selectedRoot) {
      const root = rootCats.find((c) => c.id === selectedRoot);
      if (root) {
        const idx = cats.indexOf(root);
        cats.splice(idx + 1, 0, ...subCats);
      }
    }
    return cats;
  }, [rootCats, selectedRoot, subCats]);

  const filtered = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((p) => p.title.toLowerCase().includes(q));
    }

    if (selectedSub) {
      result = result.filter((p) => p.categoryId === selectedSub);
    } else if (selectedRoot) {
      const subIds = subCats.map((c) => c.id);
      result = result.filter((p) => p.categoryId === selectedRoot || subIds.includes(p.categoryId));
    }

    if (priceMin) {
      const min = Number(priceMin);
      if (!isNaN(min)) result = result.filter((p) => p.price >= min);
    }
    if (priceMax) {
      const max = Number(priceMax);
      if (!isNaN(max)) result = result.filter((p) => p.price <= max);
    }

    if (minRating > 0) {
      result = result.filter((p) => p.rating >= minRating);
    }

    switch (sort) {
      case "newest":
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case "price_asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [products, search, selectedRoot, selectedSub, subCats, priceMin, priceMax, minRating, sort]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const getCategoryName = (categoryId: string) =>
    allCategories.find((c) => c.id === categoryId)?.name ?? categoryId;

  const sortOptions = [
    { value: "newest", label: t.page.catalog.sortNewest },
    { value: "price_asc", label: t.page.catalog.sortPriceAsc },
    { value: "price_desc", label: t.page.catalog.sortPriceDesc },
    { value: "rating", label: t.page.catalog.sortRating },
  ];

  const ratingOptions = [
    { value: "0", label: t.page.catalog.ratingAny },
    { value: "4", label: "4+ ★" },
    { value: "3", label: "3+ ★" },
    { value: "2", label: "2+ ★" },
    { value: "1", label: "1+ ★" },
  ];

  if (loading) return <CatalogSkeleton />;

  if (error) {
    return <ErrorState message={error} onRetry={load} />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-fg">{t.page.catalog.title}</h1>
        <p className="text-sm text-fg-muted">{filtered.length} {t.page.catalog.subtitle}</p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.page.catalog.searchPlaceholder}
            className="h-10 w-full rounded-lg border bg-bg pl-9 pr-9 text-sm text-fg placeholder:text-fg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-fg-muted hover:text-fg cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => handleSelectRoot(null)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                selectedRoot === null
                  ? "bg-primary text-primary-fg"
                  : "bg-secondary text-secondary-fg hover:bg-secondary/80"
              }`}
            >
              {t.page.catalog.allCategories}
            </button>
            {rootCats.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectRoot(cat.id)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  selectedRoot === cat.id
                    ? "bg-primary text-primary-fg"
                    : "bg-secondary text-secondary-fg hover:bg-secondary/80"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {selectedRoot && subCats.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {subCats.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedSub(cat.id)}
                  className={`rounded-lg px-3 py-1.5 text-sm transition-colors cursor-pointer ${
                    selectedSub === cat.id
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm text-fg-muted">{t.page.catalog.priceFrom}</span>
            <input
              type="number"
              value={priceMin}
              onChange={(e) => setPriceMin(e.target.value)}
              placeholder={t.page.catalog.minPrice}
              className="h-9 w-24 rounded-lg border bg-bg px-2.5 text-sm text-fg placeholder:text-fg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            <span className="text-sm text-fg-muted">{t.page.catalog.priceTo}</span>
            <input
              type="number"
              value={priceMax}
              onChange={(e) => setPriceMax(e.target.value)}
              placeholder={t.page.catalog.maxPrice}
              className="h-9 w-24 rounded-lg border bg-bg px-2.5 text-sm text-fg placeholder:text-fg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-sm text-fg-muted">★</span>
            {ratingOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setMinRating(Number(opt.value))}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  minRating === Number(opt.value)
                    ? "bg-amber-400/15 text-amber-600 dark:text-amber-300"
                    : "bg-secondary text-secondary-fg hover:bg-secondary/80"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="ml-auto w-44">
            <Select
              value={sort}
              onChange={(v) => setSort(v as SortKey)}
              options={sortOptions}
              placeholder={t.page.catalog.sortBy}
            />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border bg-card py-16">
          <p className="text-sm text-fg-muted">{t.page.catalog.noResults}</p>
        </div>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((product) => (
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
                    onClick={(e) => { e.stopPropagation(); toggleFavorite(product.id); showToast(isFavorite(product.id) ? t.toast.removedFromFavorites : t.toast.addedToFavorites); }}
                    className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 hover:bg-white cursor-pointer shadow-sm"
                  >
                    <Heart className={`h-4 w-4 ${isFavorite(product.id) ? "fill-rose-500 text-rose-500" : "text-fg-muted"}`} />
                  </button>
                </div>
                <div className="p-4 space-y-2">
                  <p className="text-xs text-fg-muted">{getCategoryName(product.categoryId)}</p>
                  <p className="text-sm font-medium text-fg line-clamp-2">{product.title}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-fg">{formatPrice(product.price)}</span>
                    {product.oldPrice && (
                      <span className="text-sm text-fg-muted line-through">{formatPrice(product.oldPrice)}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-fg-muted">
                    <span>★ {product.rating}</span>
                    <span>•</span>
                    <span>{product.reviewCount} отзывов</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {hasMore && (
            <div className="flex justify-center pt-4">
              <Button variant="outline" onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}>
                {t.page.catalog.loadMore} ({filtered.length - visibleCount})
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
