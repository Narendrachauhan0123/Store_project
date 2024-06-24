"use client";

import Breadcrumbs from "@components/breadcrumb";
import GlobalSection from "@components/globalSection";
import { useEffect } from "react";

export default function Page() {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);
  return (
    <div className="mx-3 lg:mx-auto mb-96">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle="Shipping Policy" />
      </div>
      <GlobalSection className="px-3 lg:px-0">
        <div className="mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">Shipping Policy</h1>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Domestic Shipping (Within India)</h2>
            <div className="mb-4">
              <h3 className="text-xl font-semibold">Processing Time:</h3>
              <p>Orders are typically processed within 1-2 business days. Orders placed after 12 PM (IST) on Fridays will be processed the following Monday.</p>
            </div>
            <div className="mb-4">
              <h3 className="text-xl font-semibold">Shipping Methods and Costs:</h3>
              <ul className="list-disc list-inside">
                <li><strong>Standard Shipping:</strong> 3-7 business days - ₹50</li>
                <li><strong>Expedited Shipping:</strong> 2-3 business days - ₹150</li>
                <li><strong>Next-Day Shipping:</strong> 1 business day - ₹300</li>
              </ul>
            </div>
            <div className="mb-4">
              <h3 className="text-xl font-semibold">Free Shipping:</h3>
              <p>Orders over ₹999 qualify for free standard shipping. Promotional free shipping offers will be advertised when applicable.</p>
            </div>
            <div className="mb-4">
              <h3 className="text-xl font-semibold">Tracking Your Order:</h3>
              <p>Once your order has shipped, you will receive a shipping confirmation email with a tracking number. You can track your order via the carrier’s website or through your account on our store.</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Order Issues</h2>
            <div className="mb-4">
              <h3 className="text-xl font-semibold">Lost or Stolen Packages:</h3>
              <p>We are not responsible for lost or stolen packages. If your tracking information shows that your package was delivered and you have not received it, please contact the carrier directly.</p>
            </div>
            <div className="mb-4">
              <h3 className="text-xl font-semibold">Damaged Items:</h3>
              <p>If you receive a damaged item, please contact our customer service team within 7 days of receiving your order. Include your order number and photos of the damaged item.</p>
            </div>
            <div className="mb-4">
              <h3 className="text-xl font-semibold">Incorrect Addresses:</h3>
              <p>Please ensure that all shipping information is correct. If a package is returned due to an incorrect address, we will contact you for an updated address and you may be responsible for additional shipping charges.</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Returns and Exchanges</h2>
            <div className="mb-4">
              <h3 className="text-xl font-semibold">Returns:</h3>
              <p>We accept returns within 30 days of purchase. Items must be in their original condition and packaging. Return shipping costs are the responsibility of the customer.</p>
            </div>
            <div className="mb-4">
              <h3 className="text-xl font-semibold">Exchanges:</h3>
              <p>If you wish to exchange an item, please contact our customer service team. You will be responsible for return shipping costs and any price difference between the items.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Customer Service</h2>
            <p>If you have any questions or concerns about our shipping policy, please contact us at:</p>
            <ul className="list-disc list-inside">
              <li><strong>Email:</strong> <a href="mailto:support@khanglobalstudies.com" className="text-blue-500">enquiry@khanglobalstudies.com</a></li>
              <li><strong>Phone:</strong> 8757354880</li>
              <li><strong>Hours:</strong> Monday to Friday, 9 AM - 7 PM (IST)</li>
            </ul>
          </section>
        </div>
      </GlobalSection>
    </div>
  );
}
