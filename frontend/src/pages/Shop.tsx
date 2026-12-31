import { useLocation, useSearchParams } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { ProductCard } from '../components/ui/ProductCard';
import { ProductCardSkeleton } from '../components/skeletons/ProductCardSkeleton';
import { useProducts, useCategories } from '../hooks/useProducts';
import { Button } from '../components/ui/Button';
import { X } from 'lucide-react';
import { SEO } from '../components/SEO';
import { SweetenerComparisonChart } from '../components/product/SweetenerComparisonChart';

const shopSchema = {
  '@type': 'CollectionPage',
  name: 'Shop 100% Natural Sweet Monk Sweetener Drops | Kosmico Wellness',
  description: 'Explore and buy 100% natural, zero-calorie monk fruit extract sweetener drops. Free shipping and secure payment across India.',
  url: 'https://www.kosmicowellness.com/shop',
  provider: {
    '@type': 'Organization',
    name: 'Kosmico Wellness Private Limited',
    url: 'https://www.kosmicowellness.com',
  },
};

export const Shop = () => {
  const location = useLocation();
  const isProductsListing = location.pathname === '/products';
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: categoriesData } = useCategories();

  const page = Number(searchParams.get('page')) || 1;
  const search = searchParams.get('search') || '';
  const rawCategory = searchParams.get('category') || '';
  const cleanCategoryParam = (rawCategory === 'undefined' || rawCategory === 'null') ? '' : rawCategory;

  // Resolve matching category ID from categoriesData (matches _id, slug, or name)
  const matchedCategory = categoriesData?.find((c: any) =>
    c._id === cleanCategoryParam ||
    c.slug === cleanCategoryParam ||
    c.name?.toLowerCase() === cleanCategoryParam.toLowerCase()
  );
  const category = matchedCategory ? matchedCategory._id : cleanCategoryParam;

  const sort = searchParams.get('sort') || '-createdAt';

  const hasActiveFilters = Boolean(search || category || (sort && sort !== '-createdAt'));

  const { data, isLoading, isError } = useProducts({ page, limit: 12, search, category, sortBy: sort });

  const handlePageChange = (newPage: number) => {
    setSearchParams((prev) => {
      prev.set('page', newPage.toString());
      return prev;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFilterChange = (key: string, value: string) => {
    setSearchParams((prev) => {
      if (value) prev.set(key, value);
      else prev.delete(key);
      prev.set('page', '1'); // Reset to page 1 on filter
      return prev;
    });
  };

  const shopSeoTitle = search
    ? `Search: ${search} | Sweet Monk Shop`
    : isProductsListing
      ? 'All Products — Monk Fruit Sweetener Drops India | Erythritol Free Sweet Monk'
      : 'Buy Monk Fruit Sweetener Drops India — Erythritol Free Sweet Monk';
  const shopSeoDescription = isProductsListing
    ? 'Buy pure monk fruit extract liquid online India. Browse Sweet Monk erythritol free monk fruit sweetener & liquid monk fruit drops for chai and coffee with zero calorie & no aftertaste.'
    : 'Buy pure monk fruit extract liquid online India. Erythritol free monk fruit sweetener & liquid monk fruit drops for chai and coffee—zero calorie sugar substitute drops no aftertaste.';
  const shopSeoCanonical = isProductsListing
    ? 'https://www.kosmicowellness.com/products'
    : 'https://www.kosmicowellness.com/shop';

  return (
    <div className="bg-surface py-12">
      <SEO
        title={shopSeoTitle}
        description={shopSeoDescription}
        keywords="monk fruit sweetener drops India, erythritol free monk fruit sweetener, liquid monk fruit drops for chai and coffee, zero calorie sugar substitute drops no aftertaste, buy pure monk fruit extract liquid online India, monk fruit sweetener india, natural sugar substitute, best sugar substitute for chai, zero calorie natural sweetener india, sweet monk drops, Kosmico store"
        canonicalUrl={shopSeoCanonical}
        schema={shopSchema}
      />
      <Container>
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
          <h1 className="font-serif text-4xl font-bold text-primary">All Products</h1>

          <div className="flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-center gap-4 w-full lg:w-auto">
            <input
              type="text"
              placeholder="Search products..."
              className="px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-primary w-full sm:w-48"
              value={search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
            />

            <select
              className="px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-primary bg-white w-full sm:w-auto"
              value={category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
            >
              <option value="">All Categories</option>
              {categoriesData?.map((cat: any) => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>

            <select
              className="px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-primary bg-white w-full sm:w-auto"
              value={sort}
              onChange={(e) => handleFilterChange('sort', e.target.value)}
            >
              <option value="-createdAt">Newest</option>
              <option value="price">Price: Low to High</option>
              <option value="-price">Price: High to Low</option>
              <option value="-rating">Top Rated</option>
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => setSearchParams(new URLSearchParams())}
                className="px-4 py-2 border border-primary text-primary hover:bg-primary hover:text-white rounded-md text-sm font-semibold transition-all whitespace-nowrap cursor-pointer w-full sm:w-auto flex items-center justify-center gap-1.5 shadow-xs"
                title="Clear all filters"
              >
                <X className="w-4 h-4" />
                <span>Clear Filters</span>
              </button>
            )}
          </div>
        </div>

        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[...Array(8)].map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        )}

        {isError && (
          <div className="text-center py-20 text-red-500">
            Failed to load products. Please try again.
          </div>
        )}

        {!isLoading && !isError && data?.products?.length === 0 && (
          <div className="text-center py-20">
            <h2 className="text-2xl font-serif text-primary mb-2">No products found</h2>
            <p className="text-text-muted mb-6">Try adjusting your search or filters.</p>
            <Button
              className="px-8 shadow-sm"
              onClick={() => setSearchParams(new URLSearchParams())}
            >
              Shop Now
            </Button>
          </div>
        )}

        {!isLoading && !isError && data?.products && data.products.length > 0 && (
          <>
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 gap-6 xl:gap-7 mb-12 items-start ${
                data.products.length <= 2
                  ? 'lg:grid-cols-[225px_225px_1fr] xl:grid-cols-[255px_255px_1fr]'
                  : 'lg:grid-cols-4'
              }`}
            >
              {data.products.map((product: any) => (
                <ProductCard
                  key={product._id || product.id}
                  product={{
                    id: product._id || product.id,
                    name: product.name,
                    slug: product.slug || product._id || product.id,
                    price: product.price,
                    compareAtPrice: product.compareAtPrice || product.originalPrice || product.mrp,
                    image: product.image || (product.images?.length ? product.images[0] : '/assets/products/product-box.webp'),
                    rating: product.rating || 5,
                    reviewsCount: Math.max(Number(product.numReviews || product.reviewsCount || 0), 500),
                    stock: product.stock,
                    buy2Get1Free: product.buy2Get1Free,
                    offerBadge: product.offerBadge,
                  }}
                />
              ))}
              <div
                className={`flex flex-col justify-start ${
                  data.products.length <= 2 ? 'sm:col-span-2 lg:col-span-1' : 'sm:col-span-2 lg:col-span-2'
                }`}
              >
                <SweetenerComparisonChart variant="compact" />
              </div>
            </div>

            {/* Pagination */}
            {data.pagination?.pages > 1 && (
              <div className="flex justify-center items-center gap-2">
                <Button
                  variant="outline"
                  disabled={data.pagination.page <= 1}
                  onClick={() => handlePageChange(page - 1)}
                >
                  Previous
                </Button>

                <span className="text-sm font-medium">
                  Page {data.pagination.page} of {data.pagination.pages}
                </span>

                <Button
                  variant="outline"
                  disabled={data.pagination.page >= data.pagination.pages}
                  onClick={() => handlePageChange(page + 1)}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}

      </Container>
    </div>
  );
};
