import { Link } from 'react-router-dom';
import { useBuy2Get1Products } from '../../hooks/useProducts';

export function AnnouncementBar() {
  const { data: bogoData } = useBuy2Get1Products();

  const offerVisible = Boolean(bogoData?.offerVisible);
  const buy2Get1Products = bogoData?.products ?? [];
  const showBogoOffer = offerVisible && buy2Get1Products.length > 0;
  const firstOfferProduct = buy2Get1Products[0];
  const buyQty = firstOfferProduct?.buyQty || 2;
  const getQty = firstOfferProduct?.getQty || 1;

  const renderTrackItems = (prefix: string) => (
    <div className="flex items-center shrink-0">
      {[0, 1, 2].map((idx) => (
        <div key={`${prefix}-${idx}`} className="flex items-center shrink-0">
          <span className="text-white px-6 whitespace-nowrap">
            🌱 100% Natural Zero-Calorie Sweet Monk Sweetener
          </span>
          <span className="text-emerald-400/70 select-none">•</span>
          {showBogoOffer && (
            <>
              <Link
                to="/shop"
                className="text-amber-300 hover:text-amber-200 font-bold px-6 whitespace-nowrap transition-colors"
              >
                🎁 Special Offer: Buy {buyQty} Get {getQty} Free — Shop Now →
              </Link>
              <span className="text-emerald-400/70 select-none">•</span>
            </>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-emerald-800 text-[11px] sm:text-xs font-semibold py-1.5 tracking-wide overflow-hidden">
      <style>{`
        @keyframes announcement-marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .announcement-marquee-track {
          display: flex;
          width: max-content;
          animation: announcement-marquee 28s linear infinite;
        }
        .announcement-marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>
      <div className="announcement-marquee-track">
        {renderTrackItems('a')}
        {renderTrackItems('b')}
      </div>
    </div>
  );
}
