import { Container } from '../components/ui/Container';
import { SEO } from '../components/SEO';

export function RefundPolicy() {
  return (
    <Container className="py-24 max-w-4xl mx-auto">
      <SEO
        title="Refund & Return Policy | Kosmico Wellness"
        description="Learn about Kosmico Wellness refund, return, and cancellation policies. Simple and transparent process for customer satisfaction."
        canonicalUrl="https://www.kosmicowellness.com/refund-policy"
      />
      <h1 className="text-4xl font-serif font-bold text-primary mb-2 text-center">
        Refund & Return Policy
      </h1>

      <p className="text-text-muted text-center mb-16 text-sm">
        Last Updated: November 27, 2026
      </p>

      <div className="space-y-12 text-text-main leading-relaxed">
        <section>
          <p className="mb-4">
            At Kosmico Wellness, customer satisfaction and food safety are our highest priorities. Please read our return, replacement, and refund policy carefully before making a purchase.
          </p>
        </section>

        {/* 1. Return & Replacement Eligibility */}
        <section>
          <h2 className="text-2xl font-bold text-primary mb-4">
            1. Return &amp; Replacement Eligibility (48–72 Hours Window)
          </h2>
          <p className="mb-4">
            Since our products (including Sweet Monk) are consumable health &amp; food items, returns or replacements are strictly accepted under the following conditions:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>
              <strong>Damaged, Defective, or Incorrect Item:</strong> Product delivered is damaged, physically broken, or different from what was ordered.
            </li>
            <li>
              <strong>Tampered Packaging:</strong> The outer seal or protective packaging was broken or tampered with before delivery.
            </li>
            <li>
              <strong>Mandatory Reporting Timeline (Point 1):</strong> Any issue must be reported to our support team within <strong>48 to 72 hours (2–3 days)</strong> of delivery. Requests raised after 72 hours cannot be entertained.
            </li>
          </ul>

          {/* Important Highlight Box (Point 2 - Empty Package & Seal Verification) */}
          <div className="bg-amber-50/90 border border-amber-200/90 rounded-2xl p-5 sm:p-6 text-amber-950 text-sm leading-relaxed mb-6 shadow-xs">
            <p className="font-bold text-amber-900 text-base mb-2 flex items-center gap-2">
              <span>⚠️</span> Please Note:
            </p>
            <p className="mb-3">
              Once the product has been delivered and opened, it cannot be returned or refunded. If the package is received empty or without the product inside (due to a shipping error), a return/replacement will be accepted only if the outer seal is intact and unopened at the time of delivery. Returns are accepted only if the product&apos;s seal is intact and the request falls under the eligibility criteria above (damaged, defective, or incorrect item).
            </p>
            <div className="pt-3 border-t border-amber-200/70 text-xs sm:text-sm font-medium text-amber-900/90">
              <strong>Mandatory Proof Requirement for Missing/Damaged Items:</strong> Customers must share clear photos of the outer shipping box with the courier AWB label/tracking barcode visible, alongside a continuous, uncut unboxing video starting from the sealed package.
            </div>
          </div>

          <p className="mb-4">
            Due to strict hygiene, quality, and health safety standards, we <strong>do not accept returns</strong> for products that have been unsealed, opened, partially consumed, or where the request is based solely on personal preference or taste.
          </p>
        </section>

        {/* 2. Replacement First Policy (Point 3) */}
        <section>
          <h2 className="text-2xl font-bold text-primary mb-4">
            2. &quot;Replacement First&quot; Policy
          </h2>
          <p className="mb-4">
            Similar to industry-standard policies for food and wellness products (followed by Amazon &amp; Flipkart), we operate on a <strong>Free Replacement First</strong> basis:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>
              If your claim for a damaged, defective, or wrong item is verified and approved, we will immediately dispatch a <strong>free brand-new replacement</strong> to your address at no additional shipping cost.
            </li>
            <li>
              A monetary <strong>refund</strong> will be issued only if the replacement product is temporarily out of stock or unavailable for fulfillment.
            </li>
          </ul>
        </section>

        {/* 3. Return Pickup & Disposal Policy (Point 4) */}
        <section>
          <h2 className="text-2xl font-bold text-primary mb-4">
            3. Return Pickup &amp; Safe Disposal
          </h2>
          <p className="mb-4">
            To maintain zero food-contamination risk and ensure the utmost health standards:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>
              Damaged, opened, or tampered consumable food items are <strong>not picked up or returned</strong> to our warehouse, as they cannot be restocked or resold under food safety laws.
            </li>
            <li>
              Once your photos and uncut unboxing video are verified by our support team, your replacement is dispatched directly. You do not need to incur the hassle or expense of courier returns for damaged consumables.
            </li>
          </ul>
        </section>

        {/* 4. Refund Process & Non-Refundable Charges (Point 5) */}
        <section>
          <h2 className="text-2xl font-bold text-primary mb-4">
            4. Refund Process &amp; Non-Refundable Charges
          </h2>
          <p className="mb-4">
            In cases where a refund is applicable (such as pre-dispatch cancellation or unavailable replacement stock):
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>
              <strong>Product Refund:</strong> 100% of the purchased item price will be credited back to your <strong>original payment method</strong> (UPI, debit/credit card, net banking).
            </li>
            <li>
              <strong>Cash on Delivery (COD) Orders:</strong> Refunds will be transferred directly via bank NEFT or UPI after our team verifies your account details.
            </li>
            <li>
              <strong>Non-Refundable Delivery &amp; Handling Fees:</strong> Standard shipping fees, express courier charges, and advance delivery booking fees (including GST) paid to logistics partners are strictly non-refundable once an order is dispatched.
            </li>
          </ul>
        </section>

        {/* 5. Order Cancellation */}
        <section>
          <h2 className="text-2xl font-bold text-primary mb-4">
            5. Order Cancellation
          </h2>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>
              Orders can be cancelled free of charge <strong>before they are processed and dispatched</strong> from our warehouse. Please contact support immediately with your Order ID.
            </li>
            <li>
              Once an order has been handed over to the courier partner, it cannot be cancelled in transit. You may inspect the package upon arrival and follow the 48–72 hour eligibility policy.
            </li>
          </ul>
        </section>

        {/* 6. Non-Returnable Items & Conditions */}
        <section>
          <h2 className="text-2xl font-bold text-primary mb-4">
            6. Non-Returnable &amp; Non-Refundable Items
          </h2>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Requests reported after the <strong>48–72 hour delivery window</strong>.</li>
            <li>Items that have been opened, unsealed, or used after delivery.</li>
            <li>Items received without mandatory uncut unboxing video proof in cases of missing/empty package claims.</li>
            <li>Products purchased during clearance, flash sales, or promotional giveaways.</li>
            <li>Issues resulting from improper storage, heat exposure, or handling after delivery.</li>
          </ul>
        </section>

        {/* 7. How to Request Support */}
        <section>
          <h2 className="text-2xl font-bold text-primary mb-4">
            7. How to Request a Replacement / Refund
          </h2>
          <p className="mb-4">
            To submit your request, please reach out to our customer care team within 48–72 hours of delivery with your <strong>Order ID</strong>, <strong>description of the issue</strong>, and <strong>photo/video proof</strong>:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>
              Email:{' '}
              <a href="mailto:support@kosmicowellness.com" className="text-primary hover:underline font-semibold">
                support@kosmicowellness.com
              </a>
            </li>
            <li>
              Phone / WhatsApp:{' '}
              <a href="tel:+919795223355" className="text-primary hover:underline font-semibold">
                +91 97952 23355
              </a>
            </li>
          </ul>
          <p className="mb-4">
            Our support desk is active Monday through Saturday, 11:00 AM – 7:00 PM. All verified inquiries will be responded to promptly.
          </p>
        </section>

        {/* 8. Policy Changes */}
        <section>
          <h2 className="text-2xl font-bold text-primary mb-4">
            8. Policy Updates
          </h2>
          <p>
            Kosmico Wellness reserves the right to amend or update this policy at any time to align with legal guidelines and service enhancements. Please review this page periodically.
          </p>
        </section>
      </div>
    </Container>
  );
}
