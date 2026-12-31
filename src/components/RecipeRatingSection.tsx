import React, {memo, useCallback, useEffect, useRef, useState} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Edit3,
  Loader2,
  MessageSquare,
  ShieldCheck,
  Star,
} from 'lucide-react';
import {useRecipeRatingContext} from '../context/RecipeRatingContext';

const CSRF_HEADER_VALUE = 'CraveAndCook-Reviews';
const PAGE_SIZE = 6;
const MAX_REVIEW_CHARS = 1200;

interface PublicReview {
  id: string;
  recipeId: string;
  displayName: string;
  rating: number;
  reviewText: string | null;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

interface OwnReview extends PublicReview {
  status: 'pending' | 'approved' | 'rejected' | 'hidden';
}

interface RatingSummary {
  averageRating: number;
  ratingCount: number;
  reviewCount: number;
}

interface RecipeRatingSectionProps {
  recipeId: string;
  recipeTitle: string;
  className?: string;
}

const STAR_LABELS: Record<number, string> = {
  1: '1 star — Needs improvement',
  2: '2 stars — Fair',
  3: '3 stars — Good',
  4: '4 stars — Very good',
  5: '5 stars — Loved it!',
};

function formatReviewDate(iso: string): string {
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '';
  }
}

const StaticStars = memo(function StaticStars({
  value,
  size = 'sm',
}: {
  value: number;
  size?: 'sm' | 'md';
}) {
  const iconCls = size === 'md' ? 'h-5 w-5' : 'h-4 w-4';
  const rounded = Math.round(value);
  return (
    <span
      className="inline-flex items-center gap-0.5"
      aria-label={`${value} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`${iconCls} ${
            n <= rounded
              ? 'fill-[#F72585] text-[#F72585]'
              : 'fill-transparent text-[#78158F]/25 dark:text-[#D9BEDF]/30'
          }`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
});

const ReviewCard = memo(function ReviewCard({review}: {review: PublicReview}) {
  const initials = review.displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'C';

  return (
    <article
      data-no-translate="true"
      className="rounded-2xl border border-[#78158F]/14 bg-[#FDF6FE]/65 p-4 sm:p-5 transition-colors dark:border-[#5E286D] dark:bg-[#260E2E]/85"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#78158F] to-[#D92BAA] text-xs font-extrabold text-white shadow-sm"
          >
            {initials}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="font-display text-sm sm:text-base font-bold text-[#4A075F] dark:text-[#FDF4FA] truncate">
                {review.displayName}
              </h4>
              {review.isVerified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FCE4F3] px-2.5 py-0.5 text-[11px] font-bold text-[#78158F] dark:bg-[#4A075F] dark:text-[#FCE4F3]">
                  <ShieldCheck className="h-3 w-3 text-[#F72585]" aria-hidden="true" />
                  Verified
                </span>
              )}
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-2">
              <StaticStars value={review.rating} size="sm" />
              <span className="text-xs font-semibold text-[#78158F] dark:text-[#F9A8D4]">
                {review.rating}.0 / 5
              </span>
            </div>
          </div>
        </div>

        <time
          dateTime={review.createdAt}
          className="text-xs font-medium text-[#795D7B] dark:text-[#D9BEDF] shrink-0"
        >
          {formatReviewDate(review.createdAt)}
        </time>
      </div>

      {review.reviewText && (
        <p className="mt-3 text-sm leading-relaxed text-[#241426]/90 dark:text-[#FDF4FA]/90 whitespace-pre-line break-words">
          {review.reviewText}
        </p>
      )}
    </article>
  );
});

export function RecipeRatingSection({
  recipeId,
  recipeTitle,
  className = '',
}: RecipeRatingSectionProps) {
  const {setSummary} = useRecipeRatingContext();

  const [summary, setLocalSummary] = useState<RatingSummary>({
    averageRating: 0,
    ratingCount: 0,
    reviewCount: 0,
  });
  const [reviews, setReviews] = useState<PublicReview[]>([]);
  const [myReview, setMyReview] = useState<OwnReview | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  // Interactive form state
  const [isEditing, setIsEditing] = useState(false);
  const [selectedRating, setSelectedRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [displayName, setDisplayName] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const formLoadedAtRef = useRef<number>(Date.now());
  const normalizedRecipeId = recipeId.trim().toLowerCase();

  // Fetch initial page of approved reviews + genuine aggregate summary once per recipe
  useEffect(() => {
    let cancelled = false;
    formLoadedAtRef.current = Date.now();
    setInitialLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    setIsEditing(false);
    setSelectedRating(0);
    setHoverRating(0);
    setDisplayName('');
    setReviewText('');
    setHoneypot('');
    setPage(1);

    async function loadInitial() {
      try {
        const res = await fetch(
          `/api/reviews?recipeId=${encodeURIComponent(normalizedRecipeId)}&page=1&limit=${PAGE_SIZE}`,
          {credentials: 'include'},
        );
        if (!res.ok) {
          if (!cancelled) setInitialLoading(false);
          return;
        }
        const data = (await res.json()) as {
          ok?: boolean;
          summary?: RatingSummary;
          reviews?: PublicReview[];
          hasMore?: boolean;
          myReview?: OwnReview | null;
        };
        if (cancelled || !data.ok) return;

        const nextSummary = data.summary ?? {averageRating: 0, ratingCount: 0, reviewCount: 0};
        setLocalSummary(nextSummary);
        setSummary(normalizedRecipeId, nextSummary);
        setReviews(Array.isArray(data.reviews) ? data.reviews : []);
        setHasMore(Boolean(data.hasMore));
        setMyReview(data.myReview ?? null);
      } catch {
        // Keep section clean without breaking the recipe page
      } finally {
        if (!cancelled) setInitialLoading(false);
      }
    }

    loadInitial();
    return () => {
      cancelled = true;
    };
  }, [normalizedRecipeId, setSummary]);

  const handleLoadMore = useCallback(async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    const nextPage = page + 1;
    try {
      const res = await fetch(
        `/api/reviews?recipeId=${encodeURIComponent(normalizedRecipeId)}&page=${nextPage}&limit=${PAGE_SIZE}`,
        {credentials: 'include'},
      );
      if (res.ok) {
        const data = (await res.json()) as {
          ok?: boolean;
          reviews?: PublicReview[];
          hasMore?: boolean;
        };
        if (data.ok && Array.isArray(data.reviews)) {
          setReviews((prev) => {
            const seen = new Set(prev.map((r) => r.id));
            const appended = data.reviews!.filter((r) => !seen.has(r.id));
            return [...prev, ...appended];
          });
          setPage(nextPage);
          setHasMore(Boolean(data.hasMore));
        }
      }
    } catch {
      // Ignore transient pagination error
    } finally {
      setLoadingMore(false);
    }
  }, [hasMore, loadingMore, normalizedRecipeId, page]);

  const startEditExisting = useCallback(() => {
    if (!myReview) return;
    setSelectedRating(myReview.rating);
    setDisplayName(myReview.displayName);
    setReviewText(myReview.reviewText ?? '');
    setErrorMsg(null);
    setSuccessMsg(null);
    formLoadedAtRef.current = Date.now() - 2000;
    setIsEditing(true);
  }, [myReview]);

  const cancelEdit = useCallback(() => {
    setIsEditing(false);
    setErrorMsg(null);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (selectedRating < 1 || selectedRating > 5) {
      setErrorMsg('Please select a star rating from 1 to 5 before submitting.');
      return;
    }

    const trimmedName = displayName.trim();
    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your display name (at least 2 characters).');
      return;
    }

    if (reviewText.trim().length > MAX_REVIEW_CHARS) {
      setErrorMsg(`Written review cannot exceed ${MAX_REVIEW_CHARS} characters.`);
      return;
    }

    setSubmitting(true);
    const method = isEditing && myReview ? 'PUT' : 'POST';

    try {
      const res = await fetch('/api/reviews', {
        method,
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': CSRF_HEADER_VALUE,
        },
        body: JSON.stringify({
          recipeId: normalizedRecipeId,
          rating: selectedRating,
          displayName: trimmedName,
          reviewText: reviewText.trim(),
          website: honeypot,
          formLoadedAt: formLoadedAtRef.current,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        error?: string;
        message?: string;
        review?: OwnReview;
        existingReview?: OwnReview;
      };

      if (res.status === 409 && data.code === 'DUPLICATE_RATING' && data.existingReview) {
        setMyReview(data.existingReview);
        setSelectedRating(data.existingReview.rating);
        setDisplayName(data.existingReview.displayName);
        setReviewText(data.existingReview.reviewText ?? '');
        setIsEditing(true);
        setErrorMsg(
          data.error ||
            'You have already rated this recipe. Update your rating below instead.',
        );
        return;
      }

      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Could not submit your rating. Please check your details.');
        return;
      }

      if (data.review) {
        setMyReview(data.review);
      }
      setIsEditing(false);
      setSuccessMsg(
        data.message ||
          'Thank you! Your rating has been submitted and is awaiting moderation approval.',
      );
    } catch {
      setErrorMsg('Network error while submitting your rating. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const activeStarPreview = hoverRating || selectedRating;
  const showForm = !myReview || isEditing;

  return (
    <section
      id="rate-recipe"
      aria-labelledby="rate-recipe-heading"
      className={`scroll-mt-24 no-print rounded-[28px] border border-[#78158F]/16 bg-white p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B] ${className}`}
    >
      {/* Header + Genuine Aggregate Rating Summary */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-[#78158F]/12 dark:border-[#5E286D]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D92BAA] dark:text-[#F9A8D4] mb-1">
            Reader Feedback
          </p>
          <h2
            id="rate-recipe-heading"
            className="font-display text-2xl sm:text-3xl font-extrabold text-[#4A075F] dark:text-[#FDF4FA]"
          >
            Rate This Recipe
          </h2>
          <p className="mt-1 text-sm text-[#795D7B] dark:text-[#D9BEDF]">
            Have you tried this recipe? Share your experience!
          </p>
        </div>

        {/* Genuine Summary Box (never fabricated) */}
        <div className="shrink-0 rounded-2xl border border-[#78158F]/15 bg-gradient-to-br from-[#F2E5FA]/80 to-[#FCE4F3]/75 px-5 py-3.5 dark:border-[#5E286D] dark:from-[#260E2E] dark:to-[#3A1447]">
          {initialLoading ? (
            <div className="flex items-center gap-2 text-xs font-semibold text-[#78158F] dark:text-[#D9BEDF] min-w-[160px] h-10">
              <Loader2 className="h-4 w-4 animate-spin text-[#D92BAA]" aria-hidden="true" />
              Loading ratings...
            </div>
          ) : summary.ratingCount > 0 ? (
            <div className="flex items-center gap-3.5">
              <div className="text-center">
                <p className="font-display text-2xl sm:text-3xl font-extrabold leading-none text-[#4A075F] dark:text-[#FDF4FA]">
                  {summary.averageRating.toFixed(1)}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#795D7B] dark:text-[#D9BEDF]">
                  out of 5
                </p>
              </div>
              <div className="border-l border-[#78158F]/20 pl-3.5 dark:border-[#5E286D]">
                <StaticStars value={summary.averageRating} size="md" />
                <p className="mt-1 text-xs font-bold text-[#4A075F] dark:text-[#FDF4FA]">
                  {summary.ratingCount} {summary.ratingCount === 1 ? 'rating' : 'ratings'}
                  {summary.reviewCount > 0 && (
                    <span className="font-medium text-[#795D7B] dark:text-[#D9BEDF]">
                      {' '}
                      &middot; {summary.reviewCount}{' '}
                      {summary.reviewCount === 1 ? 'review' : 'reviews'}
                    </span>
                  )}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-[#D92BAA] shadow-xs dark:bg-[#31123B] dark:text-[#F9A8D4]">
                <Star className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold text-[#4A075F] dark:text-[#FDF4FA]">
                  No ratings yet
                </p>
                <p className="text-[11px] text-[#795D7B] dark:text-[#D9BEDF]">
                  Be the first to rate {recipeTitle}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Feedback Alerts */}
      {successMsg && (
        <div
          role="status"
          className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#78158F]/25 bg-[#F2E5FA]/75 px-4 py-3 text-sm font-semibold text-[#4A075F] dark:border-[#D92BAA]/40 dark:bg-[#260E2E] dark:text-[#FDF4FA]"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#D92BAA] mt-0.5" aria-hidden="true" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#F72585]/35 bg-[#FCE4F3]/85 px-4 py-3 text-sm font-semibold text-[#4A075F] dark:border-[#F72585]/50 dark:bg-[#3B1030] dark:text-[#FCE4F3]"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-[#F72585] mt-0.5" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Reviewer's Own Existing Rating Card (with secure Edit flow) */}
      {myReview && !isEditing && (
        <div
          data-no-translate="true"
          className="mt-6 rounded-2xl border border-[#D92BAA]/30 bg-gradient-to-br from-[#FCE4F3]/50 to-[#F2E5FA]/60 p-4 sm:p-5 dark:border-[#D92BAA]/40 dark:from-[#260E2E] dark:to-[#31123B]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#78158F] dark:text-[#F9A8D4]">
                Your Rating
              </span>
              <StaticStars value={myReview.rating} size="sm" />
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#4A075F] border border-[#78158F]/15 dark:bg-[#31123B] dark:text-[#FCE4F3] dark:border-[#5E286D]">
                {myReview.status === 'approved' ? (
                  <>
                    <CheckCircle2 className="h-3 w-3 text-[#D92BAA]" aria-hidden="true" />
                    Published
                  </>
                ) : myReview.status === 'pending' ? (
                  <>
                    <Clock className="h-3 w-3 text-[#78158F] dark:text-[#F9A8D4]" aria-hidden="true" />
                    Pending Approval
                  </>
                ) : (
                  'Under Review'
                )}
              </span>
            </div>

            <button
              type="button"
              onClick={startEditExisting}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#78158F]/25 bg-white px-3.5 py-1.5 text-xs font-bold text-[#4A075F] hover:border-[#F72585] hover:text-[#F72585] transition cursor-pointer dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
            >
              <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
              Edit Your Rating
            </button>
          </div>

          <p className="mt-2 text-sm font-bold text-[#4A075F] dark:text-[#FDF4FA]">
            {myReview.displayName}
          </p>
          {myReview.reviewText && (
            <p className="mt-1 text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 whitespace-pre-line">
              {myReview.reviewText}
            </p>
          )}
        </div>
      )}

      {/* Interactive Star Rating & Optional Review Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
          {/* Honeypot anti-bot field (hidden from real users) */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor={`cc-website-${normalizedRecipeId}`}>Website</label>
            <input
              id={`cc-website-${normalizedRecipeId}`}
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          {/* 5-Star Selector */}
          <div>
            <span className="block text-sm font-bold text-[#4A075F] dark:text-[#FDF4FA] mb-2">
              {isEditing ? 'Update Your Star Rating' : 'Select Your Star Rating'}{' '}
              <span className="text-[#F72585]" aria-hidden="true">
                *
              </span>
            </span>
            <div
              role="radiogroup"
              aria-label="Recipe star rating from 1 to 5"
              className="flex flex-wrap items-center gap-2"
              onMouseLeave={() => setHoverRating(0)}
            >
              <div className="inline-flex items-center gap-1 rounded-2xl border border-[#78158F]/15 bg-[#F2E5FA]/45 px-3 py-2 dark:border-[#5E286D] dark:bg-[#260E2E]">
                {[1, 2, 3, 4, 5].map((star) => {
                  const isActive = star <= activeStarPreview;
                  const isChecked = star === selectedRating;
                  return (
                    <button
                      key={star}
                      type="button"
                      role="radio"
                      aria-checked={isChecked}
                      aria-label={STAR_LABELS[star]}
                      onClick={() => setSelectedRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      className="p-1 rounded-lg transition-transform duration-150 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F72585] cursor-pointer"
                    >
                      <Star
                        className={`h-7 w-7 sm:h-8 sm:w-8 transition-colors duration-150 ${
                          isActive
                            ? 'fill-[#F72585] text-[#F72585]'
                            : 'fill-transparent text-[#78158F]/35 hover:text-[#D92BAA] dark:text-[#D9BEDF]/40'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              <span className="text-xs sm:text-sm font-semibold text-[#78158F] dark:text-[#F9A8D4]">
                {activeStarPreview > 0
                  ? STAR_LABELS[activeStarPreview]
                  : 'Tap a star (1 to 5)'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Display Name */}
            <div className="sm:col-span-2 md:col-span-1">
              <label
                htmlFor={`cc-reviewer-name-${normalizedRecipeId}`}
                className="block text-sm font-bold text-[#4A075F] dark:text-[#FDF4FA] mb-1.5"
              >
                Your Name{' '}
                <span className="text-[#F72585]" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                id={`cc-reviewer-name-${normalizedRecipeId}`}
                type="text"
                required
                minLength={2}
                maxLength={60}
                placeholder="e.g., Ananya Sharma"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                disabled={submitting}
                className="w-full rounded-xl border border-[#78158F]/22 bg-[#FDF6FE]/60 px-4 py-2.5 text-sm text-[#241426] placeholder:text-[#795D7B]/70 focus:border-[#D92BAA] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F72585]/20 transition dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA] dark:placeholder:text-[#D9BEDF]/55 dark:focus:bg-[#190920]"
              />
            </div>

            {/* Optional Written Review */}
            <div className="sm:col-span-2">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label
                  htmlFor={`cc-review-text-${normalizedRecipeId}`}
                  className="block text-sm font-bold text-[#4A075F] dark:text-[#FDF4FA]"
                >
                  Written Review{' '}
                  <span className="font-normal text-xs text-[#795D7B] dark:text-[#D9BEDF]">
                    (Optional — you can also submit stars only)
                  </span>
                </label>
                <span className="text-[11px] font-medium text-[#795D7B] dark:text-[#D9BEDF]">
                  {reviewText.length}/{MAX_REVIEW_CHARS}
                </span>
              </div>
              <textarea
                id={`cc-review-text-${normalizedRecipeId}`}
                rows={3}
                maxLength={MAX_REVIEW_CHARS}
                placeholder="How did it turn out? Share texture, flavor notes, or any helpful tips..."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                disabled={submitting}
                className="w-full rounded-xl border border-[#78158F]/22 bg-[#FDF6FE]/60 px-4 py-3 text-sm text-[#241426] placeholder:text-[#795D7B]/70 focus:border-[#D92BAA] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F72585]/20 transition resize-y dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA] dark:placeholder:text-[#D9BEDF]/55 dark:focus:bg-[#190920]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#78158F] via-[#D92BAA] to-[#F72585] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F72585] focus-visible:ring-offset-2 disabled:opacity-60 transition cursor-pointer"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              {submitting
                ? isEditing
                  ? 'Saving Changes...'
                  : 'Submitting...'
                : isEditing
                  ? 'Update Your Rating'
                  : 'Submit Review'}
            </button>

            {isEditing && (
              <button
                type="button"
                onClick={cancelEdit}
                disabled={submitting}
                className="rounded-full border border-[#78158F]/25 px-5 py-2.5 text-sm font-bold text-[#4A075F] hover:border-[#D92BAA] hover:text-[#D92BAA] transition cursor-pointer dark:border-[#5E286D] dark:text-[#FDF4FA]"
              >
                Cancel
              </button>
            )}

            <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF]">
              Reviews are checked for spam before appearing publicly.
            </p>
          </div>
        </form>
      )}

      {/* Approved Public Reviews List (Paginated) */}
      <div className="mt-8 pt-6 border-t border-[#78158F]/12 dark:border-[#5E286D]">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h3 className="font-display text-lg font-extrabold text-[#4A075F] dark:text-[#FDF4FA] inline-flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-[#D92BAA]" aria-hidden="true" />
            Reader Reviews
            {summary.ratingCount > 0 && (
              <span className="rounded-full bg-[#FCE4F3] px-2.5 py-0.5 text-xs font-bold text-[#78158F] dark:bg-[#4A075F] dark:text-[#FCE4F3]">
                {summary.ratingCount}
              </span>
            )}
          </h3>
        </div>

        {initialLoading ? (
          <div className="space-y-3" aria-busy="true">
            <div className="h-20 rounded-2xl bg-[#F2E5FA]/50 animate-pulse dark:bg-[#260E2E]" />
          </div>
        ) : reviews.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#78158F]/20 bg-[#FDF6FE]/50 px-5 py-6 text-center dark:border-[#5E286D] dark:bg-[#260E2E]/60">
            <p className="text-sm font-semibold text-[#4A075F] dark:text-[#FDF4FA]">
              No approved reviews yet for this recipe.
            </p>
            <p className="mt-1 text-xs text-[#795D7B] dark:text-[#D9BEDF]">
              Tried making it in your kitchen? Leave a star rating above to help fellow home cooks!
            </p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}

            {hasMore && (
              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                  className="inline-flex items-center gap-2 rounded-full border border-[#78158F]/25 bg-[#F2E5FA]/70 px-5 py-2 text-xs sm:text-sm font-bold text-[#4A075F] hover:border-[#F72585] hover:text-[#F72585] transition cursor-pointer disabled:opacity-60 dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
                >
                  {loadingMore && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  {loadingMore ? 'Loading More...' : 'Load More Reviews'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
