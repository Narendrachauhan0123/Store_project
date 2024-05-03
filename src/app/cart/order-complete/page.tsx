import Breadcrumbs from "@components/breadcrumb";
import OrderComplete from "@components/cart/orderComplete";
import GlobalSection from "@components/globalSection";
import React from "react";

const OrderCompletePage = () => {
  return (
    <div className="">
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle="Order Complete" />
      </div>

      <GlobalSection className="w-5/12 mt-10 mb-96">
        <OrderComplete />
      </GlobalSection>
    </div>
  );
};

export default OrderCompletePage;
