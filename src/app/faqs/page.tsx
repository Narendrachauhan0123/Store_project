import Breadcrumbs from "@components/breadcrumb";
import Faqs from "@components/productDetails/faqs";
import React from "react";

const FAQs = () => {
  return (
    <div className="mx-3 lg:mx-auto mb-96">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle="FAQ's" />
      </div>
      <div>
        <Faqs />
      </div>
    </div>
  );
};

export default FAQs;
