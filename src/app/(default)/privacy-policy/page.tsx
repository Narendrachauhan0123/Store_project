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
        <Breadcrumbs currentPageTitle="Privacy Policy" />
      </div>

      <GlobalSection className="px-3 lg:px-0">
        <div className="mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
            <p className="mb-4">Welcome to our bookstore. We value your privacy and are committed to protecting your personal information. This Privacy Policy outlines how we collect, use, and safeguard your data.</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
            <div className="mb-4">
              <h3 className="text-xl font-semibold">Personal Information:</h3>
              <p>When you create an account, place an order, or subscribe to our newsletter, we collect personal information such as your name, email address, shipping address, and payment details.</p>
            </div>
            <div className="mb-4">
              <h3 className="text-xl font-semibold">Non-Personal Information:</h3>
              <p>We may also collect non-personal information such as your browser type, operating system, IP address, and browsing behavior on our site to enhance your user experience.</p></div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">How We Use Your Information</h2>
            <div className="mb-4">
              <h3 className="text-xl font-semibold">To Process Transactions:</h3>
              <p>We use your personal information to process your orders and provide you with the products and services you request.</p>
            </div>
            <div className="mb-4">
              <h3 className="text-xl font-semibold">To Improve Our Services:</h3>
              <p>Your information helps us to better respond to your customer service requests and support needs.</p>
            </div>
            <div className="mb-4">
              <h3 className="text-xl font-semibold">To Send Periodic Emails:</h3>
              <p>The email address you provide for order processing may be used to send you information and updates pertaining to your order, in addition to receiving occasional company news, updates, and related product or service information.</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">How We Protect Your Information</h2>
            <p>We implement a variety of security measures to maintain the safety of your personal information when you place an order or enter, submit, or access your personal information. These measures include encryption, secure servers, and regular security audits.</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Cookies</h2>
            <p>We use cookies to enhance your experience on our site. Cookies are small files that a site or its service provider transfers to your computer's hard drive through your web browser (if you allow) that enables the site's or service provider's systems to recognize your browser and capture and remember certain information.</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Third-Party Disclosure</h2>
            <p>We do not sell, trade, or otherwise transfer to outside parties your personally identifiable information. This does not include trusted third parties who assist us in operating our website, conducting our business, or servicing you, so long as those parties agree to keep this information confidential.</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Your Consent</h2>
            <p>By using our site, you consent to our website's privacy policy.</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Changes to Our Privacy Policy</h2>
            <p>If we decide to change our privacy policy, we will post those changes on this page. Policy changes will apply only to information collected after the date of the change.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Contacting Us</h2>
            <p>If you have any questions regarding this privacy policy, you may contact us using the information below:</p>
            <ul className="list-disc list-inside">
                <li><strong>Email:</strong> <a href="mailto:enquiry@khanglobalstudies.com" className="text-blue-500">enquiry@khanglobalstudies.com</a></li>
                <li><strong>Phone:</strong> 8757354880</li>
                <li><strong>Address:</strong> Khan Global Studies Pvt. Ltd. 5th Floor, A13A, Graphix 1 Tower B, Sector 62, Noida, Uttar Pradesh 201309, India</li>
            </ul>
          </section>
        </div>
      </GlobalSection>
    </div>
  );
}
