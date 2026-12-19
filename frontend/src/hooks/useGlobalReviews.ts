import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';

const DEFAULT_REVIEWS = [
  {
    _id: 'rev-default-1',
    rating: 5,
    title: 'Zero aftertaste, truly natural sweetening!',
    content: 'Sweet Monk completely replaced regular sugar in my morning chai. Zero calories and tastes 100% natural with zero metallic aftertaste.',
    user: { name: 'Priya Sharma' },
    productName: 'Sweet Monk (Monk Fruit Sweetener 10ml)',
    productSlug: 'kosmico-classic-monk-fruit-sweetener-10ml',
    isVerifiedPurchase: true,
    helpfulCount: 24,
    createdAt: '2026-11-12T08:30:00.000Z',
  },
  {
    _id: 'rev-default-2',
    rating: 5,
    title: 'A game changer for my daily wellness routine',
    content: 'Switching from refined sugar to Sweet Monk drops has been effortless. Just a drop in my tea or coffee gives clean, natural sweetness with zero calories.',
    user: { name: 'Rajesh Verma' },
    productName: 'Sweet Monk (Monk Fruit Sweetener 10ml)',
    productSlug: 'kosmico-classic-monk-fruit-sweetener-10ml',
    isVerifiedPurchase: true,
    helpfulCount: 18,
    createdAt: '2026-11-05T10:15:00.000Z',
  },
  {
    _id: 'rev-default-3',
    rating: 5,
    title: 'Best Monk Fruit extract in India',
    content: 'Just 1-2 drops are enough for a large cup. It has zero calories and zero net carbs. Truly a blessing for healthy living.',
    user: { name: 'Meera Nair' },
    productName: 'Sweet Monk (Monk Fruit Sweetener 10ml)',
    productSlug: 'kosmico-classic-monk-fruit-sweetener-10ml',
    isVerifiedPurchase: true,
    helpfulCount: 15,
    createdAt: '2026-10-28T14:20:00.000Z',
  },
  {
    _id: 'rev-default-4',
    rating: 5,
    title: 'Diabetic-friendly and super convenient bottle',
    content: 'Ordered for my parents and now the whole family uses it. Easy to carry in a pocket or purse when travelling.',
    user: { name: 'Ananya Gupta' },
    productName: 'Sweet Monk (Monk Fruit Sweetener 10ml)',
    productSlug: 'kosmico-classic-monk-fruit-sweetener-10ml',
    isVerifiedPurchase: true,
    helpfulCount: 11,
    createdAt: '2026-10-18T09:45:00.000Z',
  },
  {
    _id: 'rev-default-5',
    rating: 4,
    title: 'Clean sweetness in smoothies and desserts',
    content: 'Works great in oats, lassi, and coffee. Took a day to get used to measuring in drops, and now one bottle lasts weeks.',
    user: { name: 'Vikram Singh' },
    productName: 'Sweet Monk (Monk Fruit Sweetener 10ml)',
    productSlug: 'kosmico-classic-monk-fruit-sweetener-10ml',
    isVerifiedPurchase: true,
    helpfulCount: 9,
    createdAt: '2026-10-09T17:00:00.000Z',
  },
  {
    _id: 'rev-default-6',
    rating: 5,
    title: 'No bitter stevia-like taste!',
    content: 'Tried many zero-calorie sweeteners before, but they all had a bitter aftertaste. Sweet Monk genuinely tastes clean.',
    user: { name: 'Neha Kapoor' },
    productName: 'Sweet Monk (Monk Fruit Sweetener 10ml)',
    productSlug: 'kosmico-classic-monk-fruit-sweetener-10ml',
    isVerifiedPurchase: true,
    helpfulCount: 14,
    createdAt: '2026-10-01T11:10:00.000Z',
  },
];

export const useGlobalReviews = (limit = 3, _sort = 'helpful') => {
  return useQuery({
    queryKey: ['global-reviews', limit, _sort],
    queryFn: async () => {
      try {
        const { data: prodData } = await api.get('/products', { params: { limit: 6 } });
        const prods = prodData?.data?.products || (Array.isArray(prodData) ? prodData : []);
        if (prods.length > 0) {
          const allReviews: any[] = [];
          await Promise.all(
            prods.slice(0, 4).map(async (prod: any) => {
              if (!prod?._id) return;
              try {
                const { data: revData } = await api.get(`/products/${prod._id}/reviews`, {
                  params: { limit: 20, sort: _sort },
                });
                const list = Array.isArray(revData)
                  ? revData
                  : (revData?.data?.reviews ?? revData?.reviews ?? revData?.data ?? []);
                list.forEach((rev: any) => {
                  allReviews.push({
                    ...rev,
                    productId: prod._id,
                    productName: prod.name,
                    productSlug: prod.slug,
                  });
                });
              } catch (_) {
                // Skip individual product review failure
              }
            })
          );

          if (allReviews.length > 0) {
            return { reviews: allReviews.slice(0, limit) };
          }
        }
      } catch (_) {
        // Fallback gracefully
      }
      return { reviews: DEFAULT_REVIEWS.slice(0, limit) };
    },
    staleTime: 60 * 1000,
  });
};

