import React, {useCallback, useEffect, useState} from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  EyeOff,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  Shield,
  Star,
  Trash2,
  XCircle,
} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';

const CSRF_HEADER_VALUE = 'CraveAndCook-Reviews';

type ReviewStatus = 'pending' | 'approved' | 'rejected' | 'hidden';
type FilterTab = 'all' | 'pending' | 'approved' | 'suspicious' | 'hidden' | 'rejected';

interface AdminReviewItem {
  id: string;
  recipeId: string;
  displayName: string;
  rating: number;
  reviewText: string | null;
  status: ReviewStatus;
  isVerified: boolean;
  spamScore: number;
  spamFlags: string[];
  createdAt: string;
  updatedAt: string;
}

interface StatusCounts {
  all: number;
  pending: number;
  approved: number;
  rejected: number;
  hidden: number;
  suspicious: number;
}

export function AdminReviewsPage() {
  // Keep admin token strictly in React memory (never localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [requiresSetup, setRequiresSetup] = useState(false);

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<FilterTab>('pending');
  const [recipeFilter, setRecipeFilter] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [reviews, setReviews] = useState<AdminReviewItem[]>([]);
  const [counts, setCounts] = useState<StatusCounts>({
    all: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    hidden: 0,
    suspicious: 0,
  });
  const [loadingList, setLoadingList] = useState(false);
  const [actionBusyId, setActionBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function checkStatus() {
      try {
        const res = await fetch('/api/admin/auth');
        const data = (await res.json()) as {
          ok?: boolean;
          requiresSetup?: boolean;
        };
        if (!cancelled && data.ok) {
          setRequiresSetup(Boolean(data.requiresSetup));
        }
      } catch {
        // ignore
      } finally {
        if (!cancelled) setAuthChecking(false);
      }
    }
    checkStatus();
    return () => {
      cancelled = true;
    };
  }, []);

  const fetchReviews = useCallback(
    async (bearer: string, tab: FilterTab, targetPage: number, recipeIdFilter: string) => {
      setLoadingList(true);
      setNotice(null);
      try {
        const params = new URLSearchParams({
          status: tab,
          page: String(targetPage),
          limit: '20',
        });
        if (recipeIdFilter.trim()) {
          params.set('recipeId', recipeIdFilter.trim().toLowerCase());
        }
        const res = await fetch(`/api/admin/reviews?${params.toString()}`, {
          headers: {Authorization: `Bearer ${bearer}`},
        });
        if (res.status === 401) {
          setToken(null);
          setAuthError('Your admin session expired. Please sign in again.');
          return;
        }
        const data = (await res.json()) as {
          ok?: boolean;
          reviews?: AdminReviewItem[];
          total?: number;
          counts?: StatusCounts;
        };
        if (data.ok) {
          setReviews(Array.isArray(data.reviews) ? data.reviews : []);
          setTotal(Number(data.total ?? 0) || 0);
          if (data.counts) setCounts(data.counts);
        }
      } catch {
        setNotice('Failed to load reviews. Please try refreshing.');
      } finally {
        setLoadingList(false);
      }
    },
    [],
  );

  useEffect(() => {
    if (token) {
      fetchReviews(token, activeTab, page, recipeFilter);
    }
  }, [token, activeTab, page, recipeFilter, fetchReviews]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (requiresSetup) {
      if (password.length < 10) {
        setAuthError('Please choose a password of at least 10 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setAuthError('Passwords do not match.');
        return;
      }
    }

    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': CSRF_HEADER_VALUE,
        },
        body: JSON.stringify({
          action: requiresSetup ? 'setup' : 'login',
          password,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        token?: string;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setToken(data.token);
      setRequiresSetup(false);
      setPassword('');
      setConfirmPassword('');
    } catch {
      setAuthError('Network error during authentication.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleModerate = async (id: string, status: ReviewStatus) => {
    if (!token) return;
    setActionBusyId(id);
    try {
      const res = await fetch('/api/admin/reviews', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          'X-Requested-With': CSRF_HEADER_VALUE,
        },
        body: JSON.stringify({id, status}),
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      if (res.ok) {
        setNotice(`Review marked as ${status}.`);
        await fetchReviews(token, activeTab, page, recipeFilter);
      }
    } finally {
      setActionBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!token) return;
    setActionBusyId(id);
    try {
      const res = await fetch(`/api/admin/reviews?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
          'X-Requested-With': CSRF_HEADER_VALUE,
        },
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      if (res.ok) {
        setConfirmDeleteId(null);
        setNotice('Review permanently deleted.');
        await fetchReviews(token, activeTab, page, recipeFilter);
      }
    } finally {
      setActionBusyId(null);
    }
  };

  const totalPages = Math.max(1, Math.ceil(total / 20));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <SeoHead
        title="Review Moderation"
        description="Private CRAVE & COOK recipe review moderation console."
        canonicalPath="/admin/reviews"
        noIndex
      />

      {authChecking ? (
        <div className="flex items-center justify-center py-20 text-[#78158F] dark:text-[#F9A8D4]">
          <Loader2 className="h-6 w-6 animate-spin mr-2" />
          Checking moderation session...
        </div>
      ) : !token ? (
        <div className="max-w-md mx-auto rounded-[28px] border border-[#78158F]/18 bg-white p-6 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
          <div className="flex items-center gap-3 mb-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F2E5FA] text-[#78158F] dark:bg-[#4A075F] dark:text-[#FCE4F3]">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-extrabold text-[#4A075F] dark:text-[#FDF4FA]">
                {requiresSetup ? 'Set Admin Password' : 'Review Moderation'}
              </h1>
              <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF]">
                CRAVE &amp; COOK Private Editorial Console
              </p>
            </div>
          </div>

          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-5">
            {requiresSetup
              ? 'Claim your initial moderation password below, or set ADMIN_MODERATION_PASSWORD in your deployment environment variables.'
              : 'Sign in with your moderation password to approve, reject, hide, or remove reader recipe reviews.'}
          </p>

          {authError && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-[#F72585]/35 bg-[#FCE4F3]/80 px-3.5 py-2.5 text-xs font-bold text-[#4A075F] dark:bg-[#3B1030] dark:text-[#FCE4F3]"
            >
              {authError}
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold uppercase tracking-wider text-[#4A075F] dark:text-[#FDF4FA] mb-1.5"
              >
                Moderation Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                minLength={requiresSetup ? 10 : 1}
                autoComplete={requiresSetup ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-[#78158F]/25 bg-[#FDF6FE] px-4 py-2.5 text-sm text-[#241426] focus:border-[#D92BAA] focus:bg-white focus:outline-none dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
              />
            </div>

            {requiresSetup && (
              <div>
                <label
                  htmlFor="admin-password-confirm"
                  className="block text-xs font-bold uppercase tracking-wider text-[#4A075F] dark:text-[#FDF4FA] mb-1.5"
                >
                  Confirm Password
                </label>
                <input
                  id="admin-password-confirm"
                  type="password"
                  required
                  minLength={10}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-xl border border-[#78158F]/25 bg-[#FDF6FE] px-4 py-2.5 text-sm text-[#241426] focus:border-[#D92BAA] focus:bg-white focus:outline-none dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={authSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#78158F] via-[#D92BAA] to-[#F72585] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95 disabled:opacity-60 transition cursor-pointer"
            >
              {authSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {requiresSetup ? 'Save Password & Sign In' : 'Sign In'}
            </button>
          </form>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[#78158F]/16 bg-white p-5 sm:p-6 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F2E5FA] text-[#78158F] dark:bg-[#4A075F] dark:text-[#FCE4F3]">
                <Shield className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h1 className="font-display text-2xl font-extrabold text-[#4A075F] dark:text-[#FDF4FA]">
                  Recipe Review Moderation
                </h1>
                <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF]">
                  Only approved reviews appear publicly and update Recipe Schema aggregateRating.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => fetchReviews(token, activeTab, page, recipeFilter)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#78158F]/25 px-4 py-2 text-xs font-bold text-[#4A075F] hover:border-[#D92BAA] transition cursor-pointer dark:border-[#5E286D] dark:text-[#FDF4FA]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Refresh
              </button>
              <button
                type="button"
                onClick={() => setToken(null)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE4F3] px-4 py-2 text-xs font-bold text-[#78158F] hover:bg-[#F72585] hover:text-white transition cursor-pointer dark:bg-[#4A075F] dark:text-[#FCE4F3]"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          </div>

          {/* Filter Tabs & Recipe Slug Filter */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['pending', 'Pending'],
                  ['approved', 'Approved'],
                  ['suspicious', 'Suspicious'],
                  ['hidden', 'Hidden'],
                  ['rejected', 'Rejected'],
                  ['all', 'All'],
                ] as [FilterTab, string][]
              ).map(([tabKey, label]) => (
                <button
                  key={tabKey}
                  type="button"
                  onClick={() => {
                    setActiveTab(tabKey);
                    setPage(1);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                    activeTab === tabKey
                      ? 'bg-[#78158F] text-white shadow-xs'
                      : 'bg-white border border-[#78158F]/18 text-[#4A075F] hover:border-[#D92BAA] dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#FDF4FA]'
                  }`}
                >
                  {label} ({counts[tabKey]})
                </button>
              ))}
            </div>

            <input
              type="search"
              placeholder="Filter by recipe slug..."
              value={recipeFilter}
              onChange={(e) => {
                setRecipeFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-xl border border-[#78158F]/20 bg-white px-3.5 py-1.5 text-xs text-[#241426] placeholder:text-[#795D7B] focus:border-[#D92BAA] focus:outline-none dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
            />
          </div>

          {notice && (
            <div
              role="status"
              className="rounded-xl border border-[#78158F]/20 bg-[#F2E5FA]/80 px-4 py-2.5 text-xs font-bold text-[#4A075F] dark:bg-[#260E2E] dark:text-[#FCE4F3]"
            >
              {notice}
            </div>
          )}

          {/* Review Moderation List */}
          {loadingList ? (
            <div className="py-12 text-center text-sm text-[#795D7B] dark:text-[#D9BEDF]">
              <Loader2 className="h-5 w-5 animate-spin inline mr-2 text-[#D92BAA]" />
              Loading reviews...
            </div>
          ) : reviews.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#78158F]/20 bg-white/80 p-10 text-center text-sm text-[#795D7B] dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#D9BEDF]">
              No reviews match this filter.
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((item) => {
                const busy = actionBusyId === item.id;
                return (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-[#78158F]/16 bg-white p-5 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-base font-bold text-[#4A075F] dark:text-[#FDF4FA]">
                            {item.displayName}
                          </span>
                          <span className="inline-flex items-center gap-0.5 text-[#F72585] text-xs font-bold">
                            <Star className="h-3.5 w-3.5 fill-current" />
                            {item.rating}/5
                          </span>
                          <span className="rounded-full bg-[#F2E5FA] px-2.5 py-0.5 text-[11px] font-bold text-[#78158F] dark:bg-[#4A075F] dark:text-[#FCE4F3]">
                            {item.recipeId}
                          </span>
                          <span className="rounded-full border border-[#78158F]/20 px-2.5 py-0.5 text-[11px] font-bold uppercase text-[#4A075F] dark:text-[#FDF4FA]">
                            {item.status}
                          </span>
                          {item.spamScore >= 25 && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#FCE4F3] px-2.5 py-0.5 text-[11px] font-bold text-[#F72585]">
                              <AlertTriangle className="h-3 w-3" />
                              Spam Score {item.spamScore}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#795D7B] dark:text-[#D9BEDF]">
                          Submitted: {new Date(item.createdAt).toLocaleString()}
                          {item.spamFlags.length > 0 && ` · Flags: ${item.spamFlags.join(', ')}`}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {item.status !== 'approved' && (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => handleModerate(item.id, 'approved')}
                            className="inline-flex items-center gap-1 rounded-full bg-[#78158F] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#4A075F] disabled:opacity-50 transition cursor-pointer"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Approve
                          </button>
                        )}
                        {item.status !== 'hidden' && (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => handleModerate(item.id, 'hidden')}
                            className="inline-flex items-center gap-1 rounded-full border border-[#78158F]/25 px-3 py-1.5 text-xs font-bold text-[#4A075F] hover:border-[#D92BAA] disabled:opacity-50 transition cursor-pointer dark:border-[#5E286D] dark:text-[#FDF4FA]"
                          >
                            <EyeOff className="h-3.5 w-3.5" />
                            Hide
                          </button>
                        )}
                        {item.status !== 'rejected' && (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => handleModerate(item.id, 'rejected')}
                            className="inline-flex items-center gap-1 rounded-full border border-[#F72585]/35 px-3 py-1.5 text-xs font-bold text-[#F72585] hover:bg-[#FCE4F3] disabled:opacity-50 transition cursor-pointer"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            Reject
                          </button>
                        )}
                        {confirmDeleteId === item.id ? (
                          <span className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => handleDelete(item.id)}
                              className="rounded-full bg-[#F72585] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                            >
                              Confirm Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="text-xs font-semibold text-[#795D7B] cursor-pointer"
                            >
                              Cancel
                            </button>
                          </span>
                        ) : (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => setConfirmDeleteId(item.id)}
                            className="inline-flex items-center gap-1 rounded-full border border-red-300 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50 disabled:opacity-50 transition cursor-pointer dark:border-red-500/40 dark:text-red-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </button>
                        )}
                      </div>
                    </div>

                    {item.reviewText ? (
                      <p className="mt-3 rounded-xl bg-[#FDF6FE] p-3 text-sm text-[#241426] whitespace-pre-line dark:bg-[#260E2E] dark:text-[#FDF4FA]">
                        {item.reviewText}
                      </p>
                    ) : (
                      <p className="mt-2 text-xs italic text-[#795D7B] dark:text-[#D9BEDF]">
                        Star-only rating (no written comment)
                      </p>
                    )}
                  </article>
                );
              })}

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="rounded-full border border-[#78158F]/25 px-4 py-1.5 text-xs font-bold text-[#4A075F] disabled:opacity-40 cursor-pointer dark:text-[#FDF4FA]"
                  >
                    Previous
                  </button>
                  <span className="text-xs font-semibold text-[#795D7B] dark:text-[#D9BEDF]">
                    Page {page} of {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="rounded-full border border-[#78158F]/25 px-4 py-1.5 text-xs font-bold text-[#4A075F] disabled:opacity-40 cursor-pointer dark:text-[#FDF4FA]"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
