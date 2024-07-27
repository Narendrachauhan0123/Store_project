import Breadcrumbs from "@components/breadcrumb";
import Checkout from "@components/cart/checkout";
import GlobalSection from "@components/globalSection";
import React from "react";


const CheckoutPage = async () => {

  return (
    <div className="my-10">
      {/* <div className="">
        <Breadcrumbs
          category={{ name: "Checkout", url: "checkout" }}
          currentPageTitle="Shipping"
        />
      </div> */}

      <GlobalSection className="px-3">
        <Checkout />
      </GlobalSection>
    </div>
  );
};

export default CheckoutPage;
