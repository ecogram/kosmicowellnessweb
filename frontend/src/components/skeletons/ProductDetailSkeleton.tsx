import React from 'react';
import { Container } from '../ui/Container';

export const ProductDetailSkeleton: React.FC = () => {
  return (
    <div className="py-12 bg-background min-h-[90vh]">
      <Container>
        {/* Back Link Placeholder */}
        <div className="w-28 h-5 bg-neutral-200 rounded mb-8 animate-pulse" />

        <div className="flex flex-col md:flex-row gap-10 lg:gap-14 mb-16 items-start">
          {/* Left Gallery Skeleton */}
          <div className="w-full md:w-1/2 space-y-6 animate-pulse">
            {/* Big Main Image Stage */}
            <div className="w-full aspect-square bg-white border border-neutral-200/80 rounded-3xl p-8 flex items-center justify-center shadow-xs">
              <div className="w-3/4 h-3/4 bg-neutral-100 rounded-2xl" />
            </div>

            {/* Thumbnail Row */}
            <div className="flex gap-3 justify-center">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-20 h-20 bg-neutral-200/70 rounded-2xl" />
              ))}
            </div>

            {/* Erythritol Free Trust Box Placeholder */}
            <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-emerald-200/70 shrink-0 mt-0.5" />
              <div className="space-y-1.5 w-full">
                <div className="w-1/2 h-3.5 bg-emerald-200/60 rounded" />
                <div className="w-full h-3 bg-emerald-100/70 rounded" />
              </div>
            </div>
          </div>

          {/* Right Product Details Info Skeleton */}
          <div className="w-full md:w-1/2 flex flex-col space-y-5 animate-pulse">
            {/* Badge Placeholder */}
            <div className="w-36 h-6 bg-emerald-100 rounded-full" />

            {/* Title Placeholder */}
            <div className="space-y-2">
              <div className="w-full h-8 sm:h-10 bg-neutral-200 rounded-lg" />
              <div className="w-3/4 h-8 sm:h-10 bg-neutral-200 rounded-lg" />
            </div>

            {/* Rating Stars Placeholder */}
            <div className="flex items-center gap-2">
              <div className="w-24 h-4 bg-neutral-200 rounded" />
              <div className="w-16 h-3 bg-neutral-100 rounded" />
            </div>

            {/* Price Row Placeholder */}
            <div className="flex items-baseline gap-3 pt-2">
              <div className="w-28 h-9 bg-neutral-200 rounded-lg" />
              <div className="w-16 h-5 bg-neutral-100 rounded" />
              <div className="w-20 h-6 bg-emerald-100 rounded-full" />
            </div>

            {/* Description lines */}
            <div className="space-y-2 pt-2">
              <div className="w-full h-3.5 bg-neutral-100 rounded" />
              <div className="w-full h-3.5 bg-neutral-100 rounded" />
              <div className="w-4/5 h-3.5 bg-neutral-100 rounded" />
            </div>

            {/* Bundle Pack Options Placeholder */}
            <div className="space-y-2.5 pt-3">
              <div className="w-32 h-4 bg-neutral-200 rounded" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-24 bg-white border-2 border-neutral-200 rounded-2xl p-3 flex flex-col justify-between" />
                ))}
              </div>
            </div>

            {/* Quantity and CTA Buttons Placeholder */}
            <div className="space-y-3 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="h-13 bg-neutral-200 rounded-2xl" />
                <div className="h-13 bg-emerald-600/30 rounded-2xl" />
              </div>
            </div>

            {/* Delivery/Pincode Estimator Placeholder */}
            <div className="h-16 bg-white border border-neutral-200 rounded-2xl p-4 mt-4" />
          </div>
        </div>
      </Container>
    </div>
  );
};
