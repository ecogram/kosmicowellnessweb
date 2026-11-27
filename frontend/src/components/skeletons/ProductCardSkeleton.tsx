import React from 'react';

export const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="relative bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-xs flex flex-col h-full animate-pulse">
      {/* Product Image Placeholder */}
      <div className="relative aspect-square bg-neutral-100 p-6 flex items-center justify-center">
        <div className="w-2/3 h-2/3 bg-neutral-200/70 rounded-xl" />
        {/* Wishlist placeholder circle */}
        <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-neutral-200/80" />
      </div>

      {/* Info Section */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between gap-3">
        <div className="space-y-2.5">
          {/* Star rating placeholder */}
          <div className="flex items-center gap-1.5">
            <div className="w-20 h-3.5 bg-neutral-200 rounded" />
            <div className="w-8 h-3 bg-neutral-100 rounded" />
          </div>

          {/* Title lines placeholder */}
          <div className="w-full h-4 bg-neutral-200 rounded" />
          <div className="w-2/3 h-4 bg-neutral-200 rounded" />
        </div>

        <div className="pt-2 space-y-3">
          {/* Price placeholder */}
          <div className="flex items-baseline gap-2">
            <div className="w-20 h-6 bg-neutral-200 rounded" />
            <div className="w-12 h-4 bg-neutral-100 rounded line-through" />
          </div>

          {/* Action buttons placeholder */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="h-10 bg-neutral-200 rounded-xl w-full" />
            <div className="h-10 bg-emerald-100/60 rounded-xl w-full" />
          </div>
        </div>
      </div>
    </div>
  );
};
