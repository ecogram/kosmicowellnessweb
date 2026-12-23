import { useState, useMemo } from 'react';
import { Star, ThumbsUp, ShieldCheck, Camera, X, Filter, Image as ImageIcon } from 'lucide-react';
import { useReviews, useReviewStats, useCreateReview, useToggleHelpful, type ReviewItem } from '../../hooks/useReviews';
import { useAuthStore } from '../../store/useAuthStore';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';

const RATING_LABELS: Record<number, string> = {
  1: 'Poor',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent',
};

export function ProductReviews({ productId }: { productId: string }) {
  const { isAuthenticated, user } = useAuthStore();
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState('newest');
  const [selectedStar, setSelectedStar] = useState<number | null>(null);
  const [withPhotosOnly, setWithPhotosOnly] = useState(false);

  const { data: stats } = useReviewStats(productId);
  const { data: reviewsData, isLoading } = useReviews(productId, page, 5, sort, selectedStar);

  const createReviewMutation = useCreateReview(productId);
  const toggleHelpfulMutation = useToggleHelpful(productId);

  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const allReviews: ReviewItem[] = reviewsData?.reviews || [];
  const displayedReviews = useMemo(() => {
    if (!withPhotosOnly) return allReviews;
    return allReviews.filter((r) => Array.isArray(r.images) && r.images.length > 0);
  }, [allReviews, withPhotosOnly]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const combined = [...selectedFiles, ...files].slice(0, 4);
    setSelectedFiles(combined);

    // Revoke old object URLs and create new previews
    previewUrls.forEach((url) => URL.revokeObjectURL(url));
    setPreviewUrls(combined.map((file) => URL.createObjectURL(file)));
  };

  const removeFile = (index: number) => {
    const nextFiles = selectedFiles.filter((_, idx) => idx !== index);
    URL.revokeObjectURL(previewUrls[index]);
    const nextPreviews = previewUrls.filter((_, idx) => idx !== index);
    setSelectedFiles(nextFiles);
    setPreviewUrls(nextPreviews);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createReviewMutation.mutate(
      { rating, comment, title, images: selectedFiles },
      {
        onSuccess: () => {
          setShowForm(false);
          setTitle('');
          setComment('');
          setRating(5);
          previewUrls.forEach((url) => URL.revokeObjectURL(url));
          setSelectedFiles([]);
          setPreviewUrls([]);
        },
        onError: (err: any) => {
          alert(err?.response?.data?.message || 'Failed to submit review');
        },
      }
    );
  };

  const handleStarFilter = (star: number | null) => {
    setSelectedStar((prev) => (prev === star ? null : star));
    setPage(1);
  };

  const renderStars = (starCount: number, sizeClass = 'w-4 h-4') => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <Star
          key={i}
          className={`${sizeClass} ${
            i < starCount ? 'text-amber-500 fill-amber-500' : 'text-neutral-300'
          }`}
        />
      ));
  };

  return (
    <div className="py-12 border-t border-border mt-12">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-serif font-bold text-text-main">Customer Reviews</h2>
          <p className="text-sm text-text-muted mt-1">
            Verified feedback from Kosmico Wellness customers
          </p>
        </div>
        <Link
          to="/reviews"
          className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1"
        >
          View All Store Reviews →
        </Link>
      </div>

      {/* Rating Summary & Clickable Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-10">
        <div className="md:col-span-1">
          <div className="bg-surface p-6 rounded-2xl border border-border text-center shadow-xs">
            <div className="text-5xl font-bold font-serif text-primary mb-2">
              {stats?.averageRating || '0.0'}
            </div>
            <div className="flex justify-center gap-1 mb-2">
              {renderStars(Math.round(stats?.averageRating || 0), 'w-5 h-5')}
            </div>
            <div className="text-text-muted text-sm">
              Based on {stats?.totalReviews && stats.totalReviews > 500 ? stats.totalReviews : '500+'} reviews
            </div>
          </div>
        </div>

        <div className="md:col-span-2 flex flex-col justify-center space-y-2.5">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = stats?.distribution?.[star as keyof typeof stats.distribution] || 0;
            const percentage = stats?.totalReviews ? (count / stats.totalReviews) * 100 : 0;
            const isActive = selectedStar === star;

            return (
              <button
                key={star}
                type="button"
                onClick={() => handleStarFilter(star)}
                className={`w-full flex items-center text-sm rounded-lg px-2 py-1 transition-colors cursor-pointer ${
                  isActive ? 'bg-amber-50 ring-1 ring-amber-300' : 'hover:bg-neutral-50'
                }`}
              >
                <span className="w-14 text-left font-medium text-text-main flex items-center gap-1">
                  {star} <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                </span>
                <div className="flex-1 mx-3 bg-neutral-200 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-amber-500 h-full rounded-full transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="w-12 text-right text-text-muted font-medium">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Action Bar: Write Review + Filter Pills + Sort */}
      <div className="mb-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-text-muted uppercase tracking-wider mr-1">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>
          <button
            type="button"
            onClick={() => {
              setSelectedStar(null);
              setWithPhotosOnly(false);
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
              selectedStar === null && !withPhotosOnly
                ? 'bg-primary text-white border-primary'
                : 'bg-surface text-text-main border-border hover:border-primary/50'
            }`}
          >
            All
          </button>
          {[5, 4, 3, 2, 1].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => handleStarFilter(star)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border inline-flex items-center gap-1 transition-colors cursor-pointer ${
                selectedStar === star
                  ? 'bg-amber-500 text-white border-amber-500'
                  : 'bg-surface text-text-main border-border hover:border-amber-400'
              }`}
            >
              {star} ★
            </button>
          ))}
          <button
            type="button"
            onClick={() => setWithPhotosOnly((prev) => !prev)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border inline-flex items-center gap-1 transition-colors cursor-pointer ${
              withPhotosOnly
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-surface text-text-main border-border hover:border-emerald-400'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" /> With Photos
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {isAuthenticated ? (
            <Button onClick={() => setShowForm(!showForm)} size="sm">
              {showForm ? 'Cancel' : 'Write a Review'}
            </Button>
          ) : (
            <Link to="/login" className="text-sm font-medium text-primary hover:underline">
              Log in to write a review
            </Link>
          )}

          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
            className="border border-border rounded-lg px-3 py-2 text-sm bg-background"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="highest">Highest Rating</option>
            <option value="lowest">Lowest Rating</option>
            <option value="helpful">Most Helpful</option>
          </select>
        </div>
      </div>

      {/* Write a Review Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-surface p-6 rounded-2xl border border-border mb-10 shadow-xs">
          <h3 className="font-bold text-lg mb-4 text-text-main">Write your review</h3>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Your Rating</label>
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => {
                  const activeStar = hoverRating ?? rating;
                  return (
                    <button
                      type="button"
                      key={star}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(null)}
                      onClick={() => setRating(star)}
                      className="p-1 focus:outline-none cursor-pointer transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          star <= activeStar ? 'text-amber-500 fill-amber-500' : 'text-neutral-300'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <span className="text-sm font-semibold text-amber-700">
                {RATING_LABELS[hoverRating ?? rating]}
              </span>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1.5">Review Headline (Optional)</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
              className="w-full border border-border rounded-lg px-4 py-2 text-sm bg-background"
              placeholder="e.g., Great natural sweetness for daily tea!"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1.5">Review</label>
            <textarea
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full border border-border rounded-lg px-4 py-2 h-28 resize-none text-sm bg-background"
              placeholder="Share your experience with this product..."
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              Add Photos (Optional, up to 4)
            </label>
            <div className="flex flex-wrap items-center gap-3">
              {previewUrls.map((url, idx) => (
                <div key={url} className="relative w-20 h-20 rounded-xl overflow-hidden border border-border">
                  <img src={url} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeFile(idx)}
                    className="absolute top-1 right-1 bg-black/70 text-white rounded-full p-0.5 hover:bg-black cursor-pointer"
                    aria-label="Remove photo"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
              {selectedFiles.length < 4 && (
                <label className="w-20 h-20 rounded-xl border-2 border-dashed border-border hover:border-primary flex flex-col items-center justify-center gap-1 text-text-muted hover:text-primary cursor-pointer transition-colors">
                  <Camera className="w-5 h-5" />
                  <span className="text-[11px] font-medium">Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>

          <Button type="submit" disabled={createReviewMutation.isPending}>
            {createReviewMutation.isPending ? 'Submitting...' : 'Submit Review'}
          </Button>
        </form>
      )}

      {/* Reviews List */}
      <div className="space-y-6">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-28 bg-surface rounded-2xl border border-border animate-pulse" />
            ))}
          </div>
        ) : displayedReviews.length === 0 ? (
          <div className="bg-surface rounded-2xl border border-border p-8 text-center">
            <p className="text-text-muted mb-3">
              {selectedStar || withPhotosOnly
                ? 'No reviews match the selected filter.'
                : 'No reviews yet. Be the first to review this product!'}
            </p>
            {(selectedStar || withPhotosOnly) && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelectedStar(null);
                  setWithPhotosOnly(false);
                }}
              >
                Clear Filters
              </Button>
            )}
          </div>
        ) : (
          displayedReviews.map((review) => {
            const authorName = review.user?.name || 'Verified Customer';
            const initial = authorName.charAt(0).toUpperCase();
            return (
              <div
                key={review._id}
                className="bg-surface rounded-2xl border border-border p-5 sm:p-6 transition-shadow hover:shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-sm">
                      {initial}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-text-main text-sm">{authorName}</span>
                        {review.isVerifiedPurchase && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                            <ShieldCheck className="w-3.5 h-3.5" /> Verified Purchase
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex">{renderStars(review.rating)}</div>
                        {review.createdAt && (
                          <span className="text-xs text-text-muted">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {review.title && (
                  <h4 className="font-bold text-text-main text-base mb-1.5">{review.title}</h4>
                )}
                <p className="text-text-main/90 leading-relaxed text-sm sm:text-base mb-4">
                  {review.comment || review.content}
                </p>

                {Array.isArray(review.images) && review.images.length > 0 && (
                  <div className="flex flex-wrap gap-2.5 mb-4">
                    {review.images.map((imgUrl, idx) => (
                      <button
                        key={`${review._id}-img-${idx}`}
                        type="button"
                        onClick={() => setLightboxImage(imgUrl)}
                        className="w-20 h-20 rounded-xl overflow-hidden border border-border hover:ring-2 hover:ring-primary transition-all cursor-pointer"
                      >
                        <img
                          src={imgUrl}
                          alt={`Customer review ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-4 text-sm text-text-muted">
                  <button
                    type="button"
                    onClick={() => {
                      if (!isAuthenticated) return alert('Please login to vote');
                      toggleHelpfulMutation.mutate(review._id);
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full border border-border hover:border-primary hover:text-primary transition-colors cursor-pointer ${
                      review.helpfulVotes?.includes(user?.id as any)
                        ? 'text-primary border-primary bg-primary/5'
                        : ''
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    Helpful ({review.helpfulCount ?? 0})
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {reviewsData?.meta?.pages && reviewsData.meta.pages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          <Button
            variant="outline"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            onClick={() => setPage((p) => p + 1)}
            disabled={page >= reviewsData.meta.pages}
          >
            Next
          </Button>
        </div>
      )}

      {/* Photo Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div className="relative max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute -top-10 right-0 text-white hover:text-neutral-300 cursor-pointer"
              aria-label="Close image preview"
            >
              <X className="w-7 h-7" />
            </button>
            <img
              src={lightboxImage}
              alt="Review attachment"
              className="w-full max-h-[80vh] object-contain rounded-2xl bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
}
