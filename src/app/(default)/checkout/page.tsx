import Breadcrumbs from "@components/breadcrumb";
import Checkout from "@components/cart/checkout";
import GlobalSection from "@components/globalSection";
import React from "react";


const CheckoutPage = async () => {

  return (
    <div className="">
      <div className="mb-10 mt-8">
        <Breadcrumbs
          category={{ name: "Checkout", url: "checkout" }}
          currentPageTitle="Shipping"
        />
      </div>

      <GlobalSection className="px-3">
        <Checkout />
      </GlobalSection>
    </div>
  );
};

export default CheckoutPage;
