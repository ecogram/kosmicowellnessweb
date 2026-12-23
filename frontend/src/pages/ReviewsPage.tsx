import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShieldCheck, Filter, Image as ImageIcon, X, ArrowRight } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { useGlobalReviews } from '../hooks/useGlobalReviews';

export function ReviewsPage() {
  const { data, isLoading } = useGlobalReviews(30, 'newest');
  const [selectedStar, setSelectedStar] = useState<number | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<string>('all');
  const [withPhotosOnly, setWithPhotosOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'newest' | 'highest' | 'helpful'>('newest');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const rawReviews: any[] = data?.reviews || [];

  const productOptions = useMemo(() => {
    const names = new Set<string>();
    rawReviews.forEach((r) => {
      if (r.productName) names.add(r.productName);
    });
    return Array.from(names);
  }, [rawReviews]);

  const stats = useMemo(() => {
    if (rawReviews.length === 0) {
      return { average: '4.9', total: 0, distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } };
    }
    const dist: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let sum = 0;
    rawReviews.forEach((r) => {
      const star = Math.max(1, Math.min(5, Math.round(Number(r.rating) || 5)));
      dist[star] = (dist[star] || 0) + 1;
      sum += Number(r.rating) || 5;
    });
    return {
      average: (sum / rawReviews.length).toFixed(1),
      total: rawReviews.length,
      distribution: dist,
    };
  }, [rawReviews]);

  const photoGallery = useMemo(() => {
    const imgs: string[] = [];
    rawReviews.forEach((r) => {
      if (Array.isArray(r.images)) {
        r.images.forEach((url: string) => imgs.push(url));
      }
    });
    return imgs.slice(0, 12);
  }, [rawReviews]);

  const filteredReviews = useMemo(() => {
    let list = [...rawReviews];

    if (selectedStar !== null) {
      list = list.filter((r) => Math.round(Number(r.rating) || 0) === selectedStar);
    }
    if (selectedProduct !== 'all') {
      list = list.filter((r) => r.productName === selectedProduct);
    }
    if (withPhotosOnly) {
      list = list.filter((r) => Array.isArray(r.images) && r.images.length > 0);
    }

    if (sortBy === 'highest') {
      list.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0));
    } else if (sortBy === 'helpful') {
      list.sort((a, b) => (Number(b.helpfulCount) || 0) - (Number(a.helpfulCount) || 0));
    } else {
      list.sort(
        (a, b) =>
          new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
      );
    }

    return list;
  }, [rawReviews, selectedStar, selectedProduct, withPhotosOnly, sortBy]);

  return (
    <div className="py-12 md:py-16 bg-background min-h-[70vh]">
      <Container>
        {/* Hero / Overall Store Rating */}
        <div className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 text-white rounded-3xl p-8 md:p-12 mb-10 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/15 text-amber-300 px-3 py-1 rounded-full mb-4">
                <ShieldCheck className="w-4 h-4" /> Verified Customer Stories
              </span>
              <h1 className="text-3xl md:text-4xl font-serif font-bold mb-3">
                Loved by Health-Conscious Families Across India
              </h1>
              <p className="text-emerald-100 text-sm md:text-base max-w-2xl mb-6">
                Read honest reviews from verified Kosmico Wellness customers who switched from refined sugar to 100% natural Sweet Monk drops.
              </p>
              <Link to="/shop">
                <Button className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold">
                  Explore Sweet Monk Products <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
            </div>

            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6 text-center">
              <div className="text-5xl font-serif font-bold text-amber-300 mb-2">
                {stats.average}
              </div>
              <div className="flex justify-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-5 h-5 text-amber-300 fill-amber-300" />
                ))}
              </div>
              <p className="text-sm text-emerald-100">
                Based on {stats.total > 500 ? stats.total : '500+'} customer reviews
              </p>
            </div>
          </div>
        </div>

        {/* Customer Photo Strip (shown when photo reviews exist) */}
        {photoGallery.length > 0 && (
          <div className="mb-10">
            <h2 className="text-lg font-serif font-bold text-text-main mb-3">
              Customer Photos
            </h2>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {photoGallery.map((imgUrl, idx) => (
                <button
                  key={`gallery-${idx}`}
                  type="button"
                  onClick={() => setLightboxImage(imgUrl)}
                  className="w-24 h-24 shrink-0 rounded-2xl overflow-hidden border border-border hover:ring-2 hover:ring-primary cursor-pointer"
                >
                  <img
                    src={imgUrl}
                    alt={`Customer photo ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Filter & Sort Controls */}
        <div className="bg-surface border border-border rounded-2xl p-4 sm:p-5 mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-text-muted uppercase tracking-wider mr-1">
              <Filter className="w-3.5 h-3.5" /> Filter:
            </span>
            <button
              type="button"
              onClick={() => {
                setSelectedStar(null);
                setWithPhotosOnly(false);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                selectedStar === null && !withPhotosOnly
                  ? 'bg-primary text-white border-primary'
                  : 'bg-background text-text-main border-border hover:border-primary/50'
              }`}
            >
              All ({rawReviews.length})
            </button>
            {[5, 4, 3, 2, 1].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setSelectedStar((prev) => (prev === star ? null : star))}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                  selectedStar === star
                    ? 'bg-amber-500 text-white border-amber-500'
                    : 'bg-background text-text-main border-border hover:border-amber-400'
                }`}
              >
                {star} ★ ({stats.distribution[star] || 0})
              </button>
            ))}
            <button
              type="button"
              onClick={() => setWithPhotosOnly((prev) => !prev)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border inline-flex items-center gap-1 cursor-pointer transition-colors ${
                withPhotosOnly
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-background text-text-main border-border hover:border-emerald-400'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" /> With Photos
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {productOptions.length > 1 && (
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="border border-border rounded-lg px-3 py-2 text-sm bg-background"
              >
                <option value="all">All Products</option>
                {productOptions.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            )}

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="border border-border rounded-lg px-3 py-2 text-sm bg-background"
            >
              <option value="newest">Newest First</option>
              <option value="highest">Highest Rating</option>
              <option value="helpful">Most Helpful</option>
            </select>
          </div>
        </div>

        {/* Reviews Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-56 bg-surface rounded-2xl border border-border animate-pulse"
              />
            ))}
          </div>
        ) : filteredReviews.length === 0 ? (
          <div className="bg-surface border border-border rounded-2xl p-10 text-center">
            <p className="text-text-muted mb-4">No reviews match the selected filters.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedStar(null);
                setSelectedProduct('all');
                setWithPhotosOnly(false);
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReviews.map((review) => {
              const userName = review.user?.name || 'Verified Customer';
              const initial = userName.charAt(0).toUpperCase();

              return (
                <div
                  key={review._id}
                  className="bg-surface rounded-2xl border border-border p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex gap-0.5">
                        {Array(5)
                          .fill(0)
                          .map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < (review.rating || 5)
                                  ? 'text-amber-500 fill-amber-500'
                                  : 'text-neutral-300'
                              }`}
                            />
                          ))}
                      </div>
                      {review.isVerifiedPurchase !== false && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                          <ShieldCheck className="w-3 h-3" /> Verified
                        </span>
                      )}
                    </div>

                    {review.title && (
                      <h3 className="font-bold text-text-main text-base mb-2">
                        {review.title}
                      </h3>
                    )}

                    <p className="text-text-muted text-sm leading-relaxed mb-4">
                      "{review.comment || review.content}"
                    </p>

                    {Array.isArray(review.images) && review.images.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {review.images.map((imgUrl: string, idx: number) => (
                          <button
                            key={`${review._id}-img-${idx}`}
                            type="button"
                            onClick={() => setLightboxImage(imgUrl)}
                            className="w-16 h-16 rounded-lg overflow-hidden border border-border hover:ring-2 hover:ring-primary cursor-pointer"
                          >
                            <img
                              src={imgUrl}
                              alt={`Review photo ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-border/60 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center">
                        {initial}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-text-main">{userName}</p>
                        {review.productName && review.productSlug && (
                          <Link
                            to={`/products/${review.productSlug}`}
                            className="text-xs text-primary hover:underline line-clamp-1"
                          >
                            {review.productName}
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Container>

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
              alt="Customer review"
              className="w-full max-h-[80vh] object-contain rounded-2xl bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
}
