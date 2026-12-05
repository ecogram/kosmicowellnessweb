import { SEO } from '../components/SEO';
import { Hero } from '../features/home/Hero';
import { TrustIndicators } from '../features/home/TrustIndicators';
import { DishesAutoScrollSection } from '../features/home/DishesAutoScrollSection';
import { SmartCareSuite } from '../features/home/SmartCareSuite';
import { AppDownloadSection } from '../features/home/AppDownloadSection';
import { HealthTargeting } from '../features/home/HealthTargeting';
import { ProductShowcase } from '../features/home/ProductShowcase';
import { MithaiSection } from '../features/home/MithaiSection';
import { Benefits } from '../features/home/Benefits';
import { BrandStory } from '../features/home/BrandStory';
import { Ingredients } from '../features/home/Ingredients';
import { HowItWorks } from '../features/home/HowItWorks';
import { Comparison } from '../features/home/Comparison';
import { Lifestyle } from '../features/home/Lifestyle';
import { VideoGallery } from '../features/home/VideoGallery';
import { Reviews } from '../features/home/Reviews';
import { Faq } from '../features/home/Faq';
import { FinalCta } from '../features/home/FinalCta';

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
        schema={homeProductSchema}
      />
      <Hero />
      <TrustIndicators />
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
    </div>
  );
}
