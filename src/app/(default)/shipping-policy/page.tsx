"use client";

import Breadcrumbs from "@components/breadcrumb";
import GlobalSection from "@components/globalSection";
import Link from "next/link";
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

          <section>
            <div className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                1. Shipping Locations
              </h2>
              <div className="mb-4">
                <p>
                  - We ship books to all addresses within India shipping options
                  may be available on a case-by-case basis.
                </p>{" "}
                <p>
                  - If the Delivery address belongs to a remote location or in
                  situations of strikes, natural disasters, inclement weather,
                  governmental acts, or any other situation beyond our
                  reasonable control, the delivery might be delayed.
                </p>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">2. Processing Time</h3>
              <div className="mb-4 ">
                {" "}
                <p>
                  - All orders are processed within 1-2 business days (excluding
                  weekends and holidays) depending on the book availability. You
                  will receive another notification when your order has shipped.
                  We understand the importance of timely delivery, so we strive
                  to process and ship your order as quickly as possible. -
                  Orders can be cancelled within 2 hours of placing the order.
                  After this period, we cannot guarantee cancellation as the
                  order may already be in processing.
                </p>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">
                3. Shipping Rates & Delivery Estimates
              </h3>
              <div className="mb-4">
                <p>
                  - Free Standard Shipping: We offer free standard shipping on
                  all orders. Delivery typically occurs within 5-7 business
                  days. Delivery times may vary depending on your location, but
                  we aim to have your books arrive within 5-7 business days of
                  shipment.
                </p>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">
                4. Shipping Confirmation & Order Tracking
              </h3>
              <div className="mb-4">
                <p>
                  - You will receive a shipment confirmation email and message
                  once your order has shipped containing your tracking
                  number(s). The tracking number will be active within 24 hours.
                </p>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                5. Damages, Lost, Wrong and Defective Items
              </h2>
              <div className="mb-4">
                <p>
                  - We stand behind the quality of our books, but in the rare
                  event that your order is wrong, damaged, defective or lost, we
                  offer a free replacement option.
                </p>{" "}
                <p>
                  -If you receive a damaged, defective or wrong item, please
                  contact our customer service team within 48 hours of delivery.
                  Include your order number, registered Phone no and photos of
                  the package and items.
                </p>
                <p>
                  - Please ensure that your shipping address is correct at
                  checkout. We are not responsible for orders shipped to
                  incorrect addresses provided by the customer.
                </p>
                <p>
                  - Please save all packaging materials and damaged goods before
                  contacting us for a replacement.
                </p>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                6. No Refund Policy
              </h2>
              <div className="mb-4">
                <p>
                  - Please note that we do not offer refunds on book orders. Our
                  focus is on providing high-quality educational resources to
                  our students, and we believe that the replacement option is
                  the best way to ensure your satisfaction.
                </p>{" "}
                <p>
                  - Replacements are available for damaged, lost, or defective
                  items only.
                </p>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                7. Customer Service
              </h2>
              <div className="mb-4">
                <p>
                  - For any shipping-related inquiries, please contact our
                  customer service team at{" "}
                  <Link href="https://khanglobalstudies.com/contact-us">
                    Enquiry@khanglobalstudies.com
                  </Link>{" "}
                  or call us at <b>8757354880</b>. We are available from 8 am to
                  9 pm.
                </p>{" "}
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                8. Changes to This Shipping Policy
              </h2>
              <div className="mb-4">
                <p>
                  - We may update our shipping policy from time to time to
                  reflect changes or for other operational, legal, or regulatory
                  reasons. We will notify you of any significant changes by
                  posting the new policy on our website. Thank you for choosing
                  Khan Global Studies! We appreciate your understanding and
                  cooperation.
                </p>{" "}
              </div>
            </div>
          </section>
        </div>
      </GlobalSection>
    </div>
  );
}
