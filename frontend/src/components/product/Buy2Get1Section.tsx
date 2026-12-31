import { Link } from 'react-router-dom';
import { Gift, Sparkles, ShoppingBag, ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { useBuy2Get1Products } from '../../hooks/useProducts';
import { useSelectCartOffer } from '../../hooks/useCart';
import { useCartDrawerStore } from '../../store/useCartDrawerStore';
import { formatINR } from '../../utils/currency';
import { showStockToast } from '../../utils/stockToast';

export function Buy2Get1Section() {
  const { data, isLoading } = useBuy2Get1Products();
  const selectCartOffer = useSelectCartOffer();
  const openDrawer = useCartDrawerStore((state) => state.openDrawer);

  if (isLoading || !data?.offerVisible || !data?.products?.length) {
    return null;
  }

  const sectionTitle = data.sectionTitle || 'Buy 2 Get 1 Free';
  const badgeText = data.badgeText || '2 Pe 1 Free';

  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-emerald-50/80 via-white to-emerald-50/40 border-y border-emerald-200/60">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-800 text-amber-300 text-xs font-extrabold uppercase tracking-wider shadow-xs mb-3">
              <Gift className="w-3.5 h-3.5" />
              <span>{badgeText}</span>
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-emerald-950">
              {sectionTitle}
            </h2>
            <p className="text-sm md:text-base text-neutral-600 mt-1.5 max-w-xl">
              Add 2 units of any eligible product below and get 1 unit absolutely FREE automatically.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-800 hover:text-emerald-950 transition-colors"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {data.products.map((product: any) => {
            const productId = product._id || product.id;
            const imageSrc =
              product.image ||
              (Array.isArray(product.images) && product.images.length > 0
                ? product.images[0]
                : '/assets/products/product-box.webp');
            const productUrl = `/products/${product.slug || productId}`;
            const stock = typeof product.stock === 'number' ? product.stock : 50;
            const isOutOfStock = stock <= 0;

            return (
              <div
                key={productId}
                className="group bg-white border-2 border-emerald-200/80 hover:border-emerald-600 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <Link
                  to={productUrl}
                  className="relative aspect-square bg-gradient-to-b from-neutral-50 to-emerald-50/40 p-6 block overflow-hidden"
                >
                  <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-800 text-white text-[11px] font-extrabold shadow-md">
                    <Sparkles className="w-3 h-3 text-amber-300" />
                    <span>{product.offerBadge || badgeText}</span>
                  </span>
                  <img
                    src={imageSrc}
                    alt={product.name}
                    className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                <div className="p-5 flex flex-col flex-1">
                  <Link to={productUrl} className="block">
                    <h3 className="font-serif font-bold text-base md:text-lg text-neutral-900 group-hover:text-emerald-800 transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-xl font-black text-emerald-800">
                      {formatINR(product.price)}
                    </span>
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                      Buy 2 = 3 Items
                    </span>
                  </div>

                  <div className="mt-auto pt-4">
                    <button
                      type="button"
                      disabled={selectCartOffer.isPending || isOutOfStock}
                      onClick={() => {
                        if (isOutOfStock) {
                          showStockToast(stock);
                          return;
                        }
                        selectCartOffer.mutate(
                          {
                            productId,
                            selected: true,
                            autoAddToTwo: true,
                            productMeta: {
                              name: product.name,
                              price: product.price,
                              image: imageSrc,
                              images: product.images,
                              slug: product.slug,
                              stock,
                            },
                          },
                          {
                            onSuccess: () => {
                              openDrawer();
                            },
                          }
                        );
                      }}
                      className="w-full py-2.5 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 disabled:bg-neutral-300 text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-md transition-all active:scale-98 cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4 text-amber-300" />
                      <span>
                        {isOutOfStock ? 'Out of Stock' : 'Select 2 Pe 1 Free & Add'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
