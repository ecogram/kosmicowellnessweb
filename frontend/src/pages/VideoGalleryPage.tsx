import React from 'react';
import { SEO } from '../components/SEO';
import { VideoGallery } from '../features/home/VideoGallery';

export const VideoGalleryPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-4 sm:pt-8">
      <SEO
        title="Video Gallery — Sweet Monk Recipes & Customer Stories | Kosmico Wellness"
        description="Watch real customer stories, zero-sugar chai & coffee recipes, mithai & desserts, and fitness ideas with Sweet Monk 100% Natural Monk Fruit Sweetener Drops."
        keywords="Sweet Monk videos, monk fruit recipes, sugar free mithai video, zero calorie sweetener recipes, Kosmico Wellness video gallery"
        canonicalUrl="https://www.kosmicowellness.com/videos"
      />
      <VideoGallery />
    </div>
  );
};
