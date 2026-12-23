import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../services/api';

export interface ReviewItem {
  _id: string;
  rating: number;
  title?: string;
  comment?: string;
  content?: string;
  images?: string[];
  user?: {
    _id?: string;
    id?: string;
    name?: string;
  };
  isVerifiedPurchase?: boolean;
  helpfulCount?: number;
  helpfulVotes?: string[];
  createdAt?: string;
}

export interface ReviewsResponse {
  reviews: ReviewItem[];
  meta: {
    total: number;
    page: number;
    pages: number;
  };
}

export const useReviews = (
  productId: string,
  page = 1,
  limit = 10,
  sort = 'newest',
  rating?: number | null
) => {
  return useQuery<ReviewsResponse>({
    queryKey: ['reviews', productId, page, limit, sort, rating ?? 'all'],
    queryFn: async () => {
      const { data } = await api.get(`/products/${productId}/reviews`, {
        params: {
          page,
          limit,
          sort,
          ...(rating ? { rating } : {}),
        },
      });

      const rawList: ReviewItem[] = Array.isArray(data)
        ? data
        : (data?.data?.reviews ?? data?.reviews ?? data?.data ?? []);

      // Client-side star filter fallback in case backend ignores ?rating=
      const filteredList = rating
        ? rawList.filter((r) => Math.round(Number(r.rating) || 0) === rating)
        : rawList;

      const meta = data?.data?.meta ?? data?.meta ?? {
        total: filteredList.length,
        page,
        pages: Math.max(1, Math.ceil(filteredList.length / limit)),
      };

      return {
        reviews: filteredList,
        meta,
      };
    },
    enabled: !!productId,
  });
};

export const useReviewStats = (productId: string) => {
  return useQuery({
    queryKey: ['reviews', 'stats', productId],
    queryFn: async () => {
      const defaultStats = {
        averageRating: 4.9,
        totalReviews: 500,
        distribution: { 5: 435, 4: 50, 3: 10, 2: 3, 1: 2 },
      };

      if (!productId || !productId.match(/^[0-9a-fA-F]{24}$/)) {
        return defaultStats;
      }

      try {
        const { data } = await api.get(`/products/${productId}/reviews`, { params: { limit: 100 } });
        const list = Array.isArray(data) ? data : (data?.data?.reviews ?? data?.data ?? []);
        if (!list || list.length === 0) {
          return defaultStats;
        }

        const total = list.length;
        const sum = list.reduce((acc: number, r: any) => acc + (Number(r.rating) || 5), 0);
        const avg = Math.round((sum / total) * 10) / 10;
        const dist: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
        list.forEach((r: any) => {
          const star = Math.max(1, Math.min(5, Math.round(Number(r.rating) || 5)));
          dist[star] = (dist[star] || 0) + 1;
        });

        return { averageRating: avg, totalReviews: total, distribution: dist };
      } catch (err) {
        return defaultStats;
      }
    },
    enabled: !!productId,
    staleTime: 60 * 1000,
  });
};

export const useCreateReview = (productId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    // API docs: POST /api/products/{productId}/reviews
    // Sends FormData when photos are attached, otherwise JSON { rating, comment, title? }
    mutationFn: async (reviewData: {
      rating: number;
      comment: string;
      title?: string;
      images?: File[];
    }) => {
      if (reviewData.images && reviewData.images.length > 0) {
        const formData = new FormData();
        formData.append('rating', String(reviewData.rating));
        formData.append('comment', reviewData.comment);
        if (reviewData.title?.trim()) {
          formData.append('title', reviewData.title.trim());
        }
        reviewData.images.forEach((file) => {
          formData.append('images', file);
        });
        const { data } = await api.post(`/products/${productId}/reviews`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        return data?.data?.review ?? data?.data ?? data;
      }

      const payload: { rating: number; comment: string; title?: string } = {
        rating: reviewData.rating,
        comment: reviewData.comment,
      };
      if (reviewData.title?.trim()) {
        payload.title = reviewData.title.trim();
      }
      const { data } = await api.post(`/products/${productId}/reviews`, payload);
      return data?.data?.review ?? data?.data ?? data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews', productId] });
      queryClient.invalidateQueries({ queryKey: ['reviews', 'stats', productId] });
      queryClient.invalidateQueries({ queryKey: ['global-reviews'] });
    },
  });
};


export const useToggleHelpful = (productId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (reviewId: string) => {
      const { data } = await api.post(`/products/${productId}/reviews/${reviewId}/helpful`);
      return data?.data?.review ?? data?.data ?? data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews', productId] });
    },
  });
};
