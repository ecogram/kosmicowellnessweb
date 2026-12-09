import { Faq, faqs } from '../features/home/Faq';
import { FinalCta } from '../features/home/FinalCta';
import { SEO } from '../components/SEO';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export function FaqPage() {
  return (
    <div className="flex flex-col w-full pt-20">
      <SEO
        title="Frequently Asked Questions | Kosmico Wellness"
        description="Answers to common questions about Sweet Monk monk fruit drops, glycemic index, diabetic safety, taste, baking, and erythritol-free purity."
        keywords="sweet monk faq, monk fruit sweetener questions, is monk fruit safe for diabetics, erythritol free sweetener faq"
        canonicalUrl="https://www.kosmicowellness.com/faq"
        schema={faqSchema}
      />
      <Faq />
      <FinalCta />
    </div>
  );
}
