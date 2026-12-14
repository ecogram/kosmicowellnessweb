import { lazy, Suspense } from 'react';
import { SEO } from '../components/SEO';
import { Hero } from '../features/home/Hero';
import { TrustIndicators } from '../features/home/TrustIndicators';

const DishesAutoScrollSection = lazy(() => import('../features/home/DishesAutoScrollSection').then(m => ({ default: m.DishesAutoScrollSection })));
const SmartCareSuite = lazy(() => import('../features/home/SmartCareSuite').then(m => ({ default: m.SmartCareSuite })));
const AppDownloadSection = lazy(() => import('../features/home/AppDownloadSection').then(m => ({ default: m.AppDownloadSection })));
const HealthTargeting = lazy(() => import('../features/home/HealthTargeting').then(m => ({ default: m.HealthTargeting })));
const ProductShowcase = lazy(() => import('../features/home/ProductShowcase').then(m => ({ default: m.ProductShowcase })));
const MithaiSection = lazy(() => import('../features/home/MithaiSection').then(m => ({ default: m.MithaiSection })));
const Benefits = lazy(() => import('../features/home/Benefits').then(m => ({ default: m.Benefits })));
const BrandStory = lazy(() => import('../features/home/BrandStory').then(m => ({ default: m.BrandStory })));
const Ingredients = lazy(() => import('../features/home/Ingredients').then(m => ({ default: m.Ingredients })));
const HowItWorks = lazy(() => import('../features/home/HowItWorks').then(m => ({ default: m.HowItWorks })));
const Comparison = lazy(() => import('../features/home/Comparison').then(m => ({ default: m.Comparison })));
const Lifestyle = lazy(() => import('../features/home/Lifestyle').then(m => ({ default: m.Lifestyle })));
const VideoGallery = lazy(() => import('../features/home/VideoGallery').then(m => ({ default: m.VideoGallery })));
const Reviews = lazy(() => import('../features/home/Reviews').then(m => ({ default: m.Reviews })));
const Faq = lazy(() => import('../features/home/Faq').then(m => ({ default: m.Faq })));
const FinalCta = lazy(() => import('../features/home/FinalCta').then(m => ({ default: m.FinalCta })));

const homeProductSchema = {
  '@type': 'Product',
  name: 'Sweet Monk — 100% Natural Zero-Calorie Sweetener Drops',
  image: 'https://www.kosmicowellness.com/kosmico-logo.png',
  description: 'Pure monk fruit extract liquid sweetener drops. 100% natural, zero glycemic index, zero calories, zero sugar spikes. Ideal for diabetes, weight loss, and keto lifestyles.',
  brand: {
    '@type': 'Brand',
    name: 'Kosmico Wellness',
  },
  offers: {
    '@type': 'Offer',
    priceCurrency: 'INR',
    price: '549',
    availability: 'https://schema.org/InStock',
    url: 'https://www.kosmicowellness.com/shop',
    seller: {
      '@type': 'Organization',
      name: 'Kosmico Wellness Private Limited',
    },
    hasMerchantReturnPolicy: {
      '@type': 'MerchantReturnPolicy',
      applicableCountry: 'IN',
      returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
      merchantReturnDays: 2,
      returnMethod: 'https://schema.org/ReturnByMail',
      returnFees: 'https://schema.org/FreeReturn',
      url: 'https://www.kosmicowellness.com/refund-policy',
    },
    shippingDetails: {
      '@type': 'OfferShippingDetails',
      shippingRate: {
        '@type': 'MonetaryAmount',
        value: '0',
        currency: 'INR',
      },
      shippingDestination: {
        '@type': 'DefinedRegion',
        addressCountry: 'IN',
      },
      deliveryTime: {
        '@type': 'ShippingDeliveryTime',
        handlingTime: {
          '@type': 'QuantitativeValue',
          minValue: 0,
          maxValue: 1,
          unitCode: 'DAY',
        },
        transitTime: {
          '@type': 'QuantitativeValue',
          minValue: 2,
          maxValue: 5,
          unitCode: 'DAY',
        },
      },
    },
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '180',
  },
};

export function Home() {
  return (
    <div className="flex flex-col w-full">
      <SEO
        title="Sweet Monk — 100% Natural Monk Fruit Sweetener India | Kosmico Wellness"
        description="Erythritol free monk fruit sweetener & zero calorie natural sweetener India by Kosmico Wellness. Best sugar substitute for chai, coffee & monk fruit drops for diabetes."
        keywords="monk fruit sweetener india, monk fruit drops for diabetes, best sugar substitute for chai, erythritol free monk fruit sweetener, zero calorie natural sweetener india, Sweet Monk, sweet monk fruit, sweet monk sweetener, sweet monk drops, buy sweet monk online, sweet monk price in india, Kosmico Wellness, keto sugar substitute"
        canonicalUrl="https://www.kosmicowellness.com/"
        schema={homeProductSchema}
      />
      <Hero />
      <TrustIndicators />
      <Suspense fallback={<div className="min-h-[200px]" />}>
        <DishesAutoScrollSection />
        <SmartCareSuite />
        <HealthTargeting />
        <ProductShowcase />
        <MithaiSection />
        <AppDownloadSection />
        <Benefits />
        <BrandStory />
        <Ingredients />
        <HowItWorks />
        <Comparison />
        <Lifestyle />
        <VideoGallery />
        <Reviews />
        <Faq />
        <FinalCta />
      </Suspense>
    </div>
  );
}
