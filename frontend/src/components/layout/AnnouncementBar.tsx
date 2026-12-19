import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../ui/Container';
import { useBuy2Get1Products } from '../../hooks/useProducts';

export function AnnouncementBar() {
  const { data: buy2Get1Products = [] } = useBuy2Get1Products();
  const [activeIndex, setActiveIndex] = useState(0);

  const firstOfferProduct = buy2Get1Products[0];
  const buyQty = firstOfferProduct?.buyQty || 2;
  const getQty = firstOfferProduct?.getQty || 1;

  const slides = [
    {
      id: 'sweet-monk',
      content: (
        <span className="text-white">
          🌱 100% Natural Zero-Calorie Sweet Monk Sweetener
        </span>
      ),
    },
    {
      id: 'buy-x-get-y',
      content: (
        <Link
          to="/shop"
          className="text-amber-300 hover:text-amber-200 font-bold tracking-wide transition-colors"
        >
          🎁 Special Offer: Buy {buyQty} Get {getQty} Free — Shop Now →
        </Link>
      ),
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="bg-emerald-800 text-[11px] sm:text-xs font-semibold px-2 text-center tracking-wide overflow-hidden">
      <Container>
        <div className="relative h-7 sm:h-8 overflow-hidden">
          <div
            className="transition-transform duration-500 ease-in-out"
            style={{ transform: `translateY(-${activeIndex * 50}%)` }}
          >
            {slides.map((slide) => (
              <div
                key={slide.id}
                className="h-7 sm:h-8 flex items-center justify-center whitespace-nowrap truncate"
              >
                {slide.content}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
