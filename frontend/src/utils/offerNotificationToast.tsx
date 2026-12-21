import toast from 'react-hot-toast';
import { Gift, Sparkles, X } from 'lucide-react';
import type { OfferNotification } from '../hooks/useCart';

export function showOfferNotificationPopup(
  notification: OfferNotification,
  onSelectOffer: () => void | Promise<void>
) {
  const title = notification.title || 'Buy 2 Get 1 Free Unlocked!';
  const message =
    notification.message || 'You have 2 items in your cart. Select 2 Pe 1 Free to get 1 item FREE!';

  toast.custom(
    (t) => (
      <div
        className={`${
          t.visible ? 'animate-fade-in-up' : 'opacity-0 scale-95'
        } max-w-md w-full bg-white border-2 border-emerald-500 shadow-2xl rounded-2xl pointer-events-auto flex flex-col p-4 transition-all duration-200`}
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-800 text-amber-300 flex items-center justify-center shrink-0 shadow-xs">
            <Gift className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-extrabold text-emerald-950">{title}</p>
              <button
                type="button"
                onClick={() => toast.dismiss(t.id)}
                className="text-neutral-400 hover:text-neutral-700 p-1 rounded-lg transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-1 text-xs text-neutral-600 leading-relaxed">{message}</p>
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={async () => {
                  toast.dismiss(t.id);
                  await onSelectOffer();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Select 2 Pe 1 Free</span>
              </button>
              <button
                type="button"
                onClick={() => toast.dismiss(t.id)}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100 transition-colors cursor-pointer"
              >
                Later
              </button>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      id: `offer-notif-${notification.productId || 'cart'}`,
      duration: 8000,
    }
  );
}
