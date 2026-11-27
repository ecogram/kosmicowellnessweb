import React from 'react';
import { Container } from '../ui/Container';

export const OrderCardSkeleton: React.FC = () => {
  return (
    <div className="py-10 bg-background min-h-[85vh]">
      <Container>
        {/* Page Title & Stats Placeholder */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 animate-pulse">
          <div className="space-y-2">
            <div className="w-48 h-8 bg-neutral-200 rounded-lg" />
            <div className="w-64 h-4 bg-neutral-100 rounded" />
          </div>
          <div className="w-36 h-10 bg-neutral-100 rounded-xl" />
        </div>

        {/* Orders List Skeleton */}
        <div className="space-y-5 animate-pulse">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="bg-white border border-neutral-200/80 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4"
            >
              {/* Header: Order ID, Date, Status */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 pb-4">
                <div className="space-y-1.5">
                  <div className="w-36 h-4 bg-neutral-200 rounded" />
                  <div className="w-24 h-3 bg-neutral-100 rounded" />
                </div>
                <div className="w-24 h-7 bg-emerald-100/70 rounded-full" />
              </div>

              {/* Items row */}
              <div className="flex items-center gap-4 py-2">
                <div className="w-16 h-16 bg-neutral-100 rounded-xl shrink-0" />
                <div className="space-y-2 flex-grow">
                  <div className="w-1/2 h-4 bg-neutral-200 rounded" />
                  <div className="w-1/4 h-3 bg-neutral-100 rounded" />
                </div>
                <div className="w-16 h-5 bg-neutral-200 rounded" />
              </div>

              {/* Footer: Amount & Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-neutral-100">
                <div className="w-28 h-5 bg-neutral-200 rounded" />
                <div className="flex gap-2">
                  <div className="w-24 h-9 bg-neutral-100 rounded-xl" />
                  <div className="w-28 h-9 bg-emerald-100/50 rounded-xl" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};
