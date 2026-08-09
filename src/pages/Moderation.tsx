import { useEffect, useState } from "react";
import { Check, X, Star } from "lucide-react";
import { useLocale } from "../lib/i18n";
import { useToast } from "../components/ui/Toast";
import { fetchPendingReviews, approveReview, rejectReview } from "../api/reviews";
import type { Review } from "../types";
import { Button } from "../components/ui/Button";
import { Skeleton } from "../components/ui/Skeleton";

export function ModerationPage() {
  const { t } = useLocale();
  const { showToast } = useToast();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const data = await fetchPendingReviews();
    setReviews(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleApprove = async (id: string) => {
    await approveReview(id);
    setReviews((prev) => prev.filter((r) => r.id !== id));
    showToast(t.toast.reviewApproved);
  };

  const handleReject = async (id: string) => {
    await rejectReview(id);
    setReviews((prev) => prev.filter((r) => r.id !== id));
    showToast(t.toast.reviewRejected);
  };

  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-28 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-fg">{t.page.moderation.title}</h1>

      {reviews.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border bg-card py-20">
          <Check className="mb-4 h-12 w-12 text-fg-muted" />
          <p className="text-sm text-fg-muted">{t.page.moderation.noPending}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {reviews.map((review) => (
            <div key={review.id} className="rounded-xl border bg-card p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-sm font-medium text-fg">{review.userName}</p>
                  <p className="text-xs text-fg-muted">{review.productId} • {review.createdAt}</p>
                </div>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={12} className={i < review.rating ? "fill-amber-400 text-amber-400" : "text-fg-muted"} />
                  ))}
                </div>
              </div>
              <p className="text-sm text-fg-muted mb-3">{review.text}</p>
              {review.image && (
                <img src={review.image} alt="" className="mb-3 h-16 w-16 rounded-lg object-cover border" />
              )}
              <div className="flex items-center gap-2">
                <Button size="sm" variant="default" onClick={() => handleApprove(review.id)}>
                  <Check className="h-3.5 w-3.5" />
                  {t.page.moderation.approve}
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleReject(review.id)}>
                  <X className="h-3.5 w-3.5" />
                  {t.page.moderation.reject}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
