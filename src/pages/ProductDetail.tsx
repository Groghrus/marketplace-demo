import { useEffect, useState } from "react";
import { Heart, Image, Minus, Plus, ShoppingCart, Star } from "lucide-react";
import { useLocale } from "../lib/i18n";
import { useCart } from "../lib/cart";
import { useFavorites } from "../lib/favorites";
import { useToast } from "../components/ui/Toast";
import { fetchProductById, fetchProductsByCategory } from "../api/products";
import { fetchCategoryById } from "../api/categories";
import { fetchSellerById } from "../api/sellers";
import { fetchReviewsByProduct, createReview } from "../api/reviews";
import { getCategoryPath } from "../data/categories";
import type { Product, Category, Seller, Review } from "../types";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Skeleton } from "../components/ui/Skeleton";
import { formatPrice } from "../lib/utils";

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (page: string) => void;
  onSelectProduct: (id: string) => void;
  onViewSellerProducts: (sellerId: string) => void;
}

function DetailSkeleton() {
  return (
    <div className="space-y-8">
      <Skeleton className="h-6 w-48" />
      <div className="grid gap-8 md:grid-cols-2">
        <Skeleton className="aspect-square w-full rounded-xl" />
        <div className="space-y-4">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-6 w-1/4" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-10 w-40" />
        </div>
      </div>
    </div>
  );
}

function RatingStars({ rating, size = 14, interactive, onChange }: { rating: number; size?: number; interactive?: boolean; onChange?: (v: number) => void }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <button
          key={i}
          type="button"
          disabled={!interactive}
          onClick={() => onChange?.(i + 1)}
          className={interactive ? "cursor-pointer" : "cursor-default"}
        >
          <Star
            size={size}
            className={i < rating ? "fill-amber-400 text-amber-400" : "text-fg-muted"}
          />
        </button>
      ))}
    </div>
  );
}

export function ProductDetailPage({ productId, onNavigate, onSelectProduct, onViewSellerProducts }: ProductDetailPageProps) {
  const { t } = useLocale();
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showToast } = useToast();

  const [product, setProduct] = useState<Product | null>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const [seller, setSeller] = useState<Seller | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [similar, setSimilar] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [reviewPhotoPreview, setReviewPhotoPreview] = useState<string | null>(null);
  const [reviewSort, setReviewSort] = useState<"newest" | "highest" | "lowest">("newest");
  const [submitting, setSubmitting] = useState(false);

  const liveRating = reviews.length > 0 ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const liveReviewCount = reviews.length;

  const sortedReviews = [...reviews].sort((a, b) => {
    if (reviewSort === "newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    if (reviewSort === "highest") return b.rating - a.rating;
    return a.rating - b.rating;
  });

  useEffect(() => {
    setLoading(true);
    setSelectedImage(0);
    setQuantity(1);
    setAdded(false);
    setReviewName("");
    setReviewRating(0);
    setReviewText("");
    setReviewPhotoPreview(null);
    setReviewSort("newest");

    const load = async () => {
      const p = await fetchProductById(productId);
      if (!p) { setLoading(false); return; }
      setProduct(p);

      const [cat, sel, revs, sim] = await Promise.all([
        fetchCategoryById(p.categoryId),
        fetchSellerById(p.sellerId),
        fetchReviewsByProduct(p.id),
        fetchProductsByCategory(p.categoryId),
      ]);

      setCategory(cat ?? null);
      setSeller(sel ?? null);
      setReviews(revs);
      setSimilar(sim.filter((s) => s.id !== p.id));
      setLoading(false);
    };

    load();
  }, [productId]);

  const handleAddToCart = () => {
    if (!product) return;
    for (let i = 0; i < quantity; i++) {
      addItem({
        productId: product.id,
        title: product.title,
        price: product.price,
        image: product.images[0],
      });
    }
    setAdded(true);
    showToast(t.toast.addedToCart);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleSubmitReview = async () => {
    if (!product || !reviewName.trim() || !reviewText.trim() || reviewRating === 0) return;
    setSubmitting(true);
    try {
      const r = await createReview({
        productId: product.id,
        userName: reviewName.trim(),
        rating: reviewRating,
        text: reviewText.trim(),
        image: reviewPhotoPreview ?? undefined,
      });
      setReviews((prev) => [r, ...prev]);
      setReviewName("");
      setReviewRating(0);
      setReviewText("");
      setReviewPhotoPreview(null);
      showToast(t.page.product.reviewSubmitted);
    } finally {
      setSubmitting(false);
    }
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setReviewPhotoPreview(URL.createObjectURL(file));
  };

  const catPath = category ? getCategoryPath(category.id) : [];

  if (loading) return <DetailSkeleton />;
  if (!product) return null;

  return (
    <div className="space-y-8">
      <nav className="flex items-center gap-2 text-sm text-fg-muted">
        <button type="button" onClick={() => onNavigate("catalog")} className="hover:text-fg cursor-pointer">
          {t.page.catalog.title}
        </button>
        {catPath.map((c) => (
          <span key={c.id} className="flex items-center gap-2">
            <span>/</span>
            <span className="text-fg">{c.name}</span>
          </span>
        ))}
      </nav>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-3">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
            <img
              src={product.images[selectedImage]}
              alt={product.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute top-3 left-3 flex flex-wrap gap-1">
              {product.tags.includes("hit") && <Badge variant="success">Хит</Badge>}
              {product.tags.includes("new") && <Badge variant="default">New</Badge>}
              {product.tags.includes("sale") && <Badge variant="warning">Sale</Badge>}
            </div>
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedImage(i)}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-colors cursor-pointer ${
                    i === selectedImage ? "border-primary" : "border-transparent hover:border-border"
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs text-fg-muted mb-1">{category?.name ?? product.categoryId}</p>
              <h1 className="text-2xl font-semibold text-fg">{product.title}</h1>
            </div>
            <button
              type="button"
              onClick={() => { toggleFavorite(product.id); showToast(isFavorite(product.id) ? t.toast.removedFromFavorites : t.toast.addedToFavorites); }}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border hover:bg-secondary cursor-pointer transition-colors"
            >
              <Heart className={`h-4 w-4 ${isFavorite(product.id) ? "fill-rose-500 text-rose-500" : "text-fg-muted"}`} />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <RatingStars rating={liveRating} />
            <span className="text-sm text-fg-muted">
              {liveRating.toFixed(1)} ({liveReviewCount} {t.page.product.reviews.toLowerCase()})
            </span>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-fg">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-lg text-fg-muted line-through">{formatPrice(product.oldPrice)}</span>
            )}
          </div>

          <p className="text-sm text-fg-muted leading-relaxed">{product.description}</p>

          <div className="flex items-center gap-2 text-sm">
            {product.stock > 0 ? (
              <span className="text-green-600 dark:text-green-400 font-medium">{t.page.product.inStock}</span>
            ) : (
              <span className="text-destructive font-medium">{t.page.product.outOfStock}</span>
            )}
            {product.stock > 0 && (
              <span className="text-fg-muted">({product.stock} шт.)</span>
            )}
          </div>

          {seller && (
            <div className="flex items-center justify-between gap-3 rounded-lg border bg-card p-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-muted">
                  {seller.avatar && <img src={seller.avatar} alt="" className="h-full w-full object-cover" />}
                </div>
                <div>
                  <p className="text-sm font-medium text-fg">{seller.name}</p>
                  <p className="text-xs text-fg-muted">★ {seller.rating}</p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onViewSellerProducts(product.sellerId)}
              >
                {t.page.product.allSellerProducts}
              </Button>
            </div>
          )}

          {product.stock > 0 && (
            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center rounded-lg border">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-10 w-10 items-center justify-center text-fg-muted hover:text-fg cursor-pointer disabled:opacity-30"
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="flex h-10 w-12 items-center justify-center text-sm font-medium text-fg border-x">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="flex h-10 w-10 items-center justify-center text-fg-muted hover:text-fg cursor-pointer disabled:opacity-30"
                  disabled={quantity >= product.stock}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <Button
                size="lg"
                disabled={product.stock === 0}
                onClick={handleAddToCart}
                className="w-full sm:w-auto"
              >
                <ShoppingCart className="h-4 w-4" />
                {added ? t.page.product.addedToCart : t.page.product.addToCart}
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="border-t pt-8">
        <h2 className="text-lg font-semibold text-fg mb-4">{t.page.product.reviews}</h2>

        <div className="mb-6 rounded-lg border bg-card p-4">
          <h3 className="text-sm font-medium text-fg mb-3">{t.page.product.writeReview}</h3>
          <div className="space-y-3">
            <input
              type="text"
              value={reviewName}
              onChange={(e) => setReviewName(e.target.value)}
              placeholder={t.page.product.yourName}
              className="h-10 w-full rounded-lg border bg-bg px-3 text-sm text-fg placeholder:text-fg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            <div className="flex items-center gap-2">
              <span className="text-sm text-fg-muted">★</span>
              <RatingStars rating={reviewRating} size={18} interactive onChange={setReviewRating} />
            </div>
            <textarea
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder={t.page.product.yourReview}
              rows={3}
              className="w-full rounded-lg border bg-bg px-3 py-2 text-sm text-fg placeholder:text-fg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary resize-none"
            />
            <div className="flex items-center gap-3">
              <label className="flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm text-fg-muted hover:text-fg hover:bg-secondary transition-colors">
                <Image className="h-4 w-4" />
                {reviewPhotoPreview ? t.page.product.photoAttached : t.page.product.attachPhoto}
                <input type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
              </label>
              {reviewPhotoPreview && (
                <button
                  type="button"
                  onClick={() => { if (window.confirm("Удалить фото?")) setReviewPhotoPreview(null); }}
                  className="text-xs text-destructive hover:text-destructive/80 cursor-pointer"
                >
                  {t.actions.delete}
                </button>
              )}
            </div>
            <Button
              size="sm"
              disabled={!reviewName.trim() || !reviewText.trim() || reviewRating === 0 || submitting}
              onClick={handleSubmitReview}
            >
              {submitting ? "..." : t.actions.save}
            </Button>
          </div>
        </div>

        {reviews.length === 0 ? (
          <p className="text-sm text-fg-muted">{t.empty.noReviews}</p>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-fg-muted">{t.page.product.reviewSort}:</span>
              {(["newest", "highest", "lowest"] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setReviewSort(key)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
                    reviewSort === key
                      ? "bg-primary/10 text-primary"
                      : "bg-secondary text-secondary-fg hover:bg-secondary/80"
                  }`}
                >
                  {key === "newest" ? t.page.product.reviewNewest : key === "highest" ? t.page.product.reviewHighest : t.page.product.reviewLowest}
                </button>
              ))}
            </div>
            {sortedReviews.map((review) => (
              <div key={review.id} className="rounded-lg border bg-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-fg">{review.userName}</span>
                  <span className="text-xs text-fg-muted">{review.createdAt}</span>
                </div>
                <RatingStars rating={review.rating} size={12} />
                {review.image && (
                  <img src={review.image} alt="" className="mt-3 h-20 w-20 rounded-lg object-cover border" />
                )}
                <p className="mt-2 text-sm text-fg-muted">{review.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {similar.length > 0 && (
        <div className="border-t pt-8">
          <h2 className="text-lg font-semibold text-fg mb-4">{t.page.product.similarProducts}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {similar.slice(0, 4).map((p) => (
              <div
                key={p.id}
                className="rounded-xl border bg-card overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => onSelectProduct(p.id)}
              >
                <div className="aspect-square overflow-hidden bg-muted">
                  <img src={p.images[0]} alt={p.title} className="h-full w-full object-cover" loading="lazy" />
                </div>
                <div className="p-3 space-y-1">
                  <p className="text-sm font-medium text-fg line-clamp-1">{p.title}</p>
                  <p className="text-base font-bold text-fg">{formatPrice(p.price)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
