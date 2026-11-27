import React from 'react';
import { Container } from '../ui/Container';

export const CartSkeleton: React.FC = () => {
  return (
    <div className="py-12 bg-background min-h-[85vh]">
      <Container>
        {/* Title Placeholder */}
        <div className="w-48 h-8 bg-neutral-200 rounded-lg mb-8 animate-pulse" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          {/* Left: Cart Items List */}
          <div className="lg:col-span-2 space-y-4 animate-pulse">
            {[...Array(2)].map((_, i) => (
              <div
                key={i}
                className="bg-white border border-neutral-200/80 rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between shadow-xs"
              >
                <div className="flex gap-4 items-center w-full sm:w-auto">
                  {/* Item Image */}
                  <div className="w-20 h-20 bg-neutral-100 rounded-xl shrink-0" />
                  {/* Item Info */}
                  <div className="space-y-2 flex-grow sm:w-64">
                    <div className="w-3/4 h-4 bg-neutral-200 rounded" />
                    <div className="w-1/2 h-3.5 bg-neutral-100 rounded" />
                    <div className="w-20 h-4 bg-emerald-100 rounded" />
                  </div>
                </div>

                {/* Qty & Delete */}
                <div className="flex items-center gap-6 justify-between w-full sm:w-auto pt-2 sm:pt-0">
                  <div className="w-24 h-9 bg-neutral-100 rounded-xl" />
                  <div className="w-16 h-5 bg-neutral-200 rounded" />
                  <div className="w-8 h-8 bg-neutral-100 rounded-full" />
                </div>
              </div>
            ))}
          </div>

          {/* Right: Order Summary Card */}
          <div className="bg-white border border-neutral-200/80 rounded-3xl p-6 shadow-xs space-y-5 animate-pulse">
            <div className="w-36 h-6 bg-neutral-200 rounded" />

            <div className="space-y-3 pt-2">
              <div className="flex justify-between">
                <div className="w-20 h-4 bg-neutral-100 rounded" />
                <div className="w-16 h-4 bg-neutral-100 rounded" />
              </div>
              <div className="flex justify-between">
                <div className="w-24 h-4 bg-neutral-100 rounded" />
                <div className="w-14 h-4 bg-emerald-100 rounded" />
              </div>
              <div className="border-t border-neutral-100 pt-3 flex justify-between">
                <div className="w-24 h-5 bg-neutral-200 rounded" />
                <div className="w-20 h-5 bg-neutral-200 rounded" />
              </div>
            </div>

            <div className="w-full h-12 bg-emerald-600/30 rounded-2xl" />
            <div className="w-full h-8 bg-neutral-100 rounded-xl" />
          </div>
        </div>
      </Container>
    </div>
  );
};
