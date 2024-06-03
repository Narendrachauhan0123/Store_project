"use client";

import React, { useEffect, useState } from "react";
import Cart from "@components/cart/cart";
import CheckoutPage from "@components/cart/checkout";
import PaymentPage from "@components/cart/payment";
import OrderComplete from "@components/cart/orderComplete";

const CartTabs = ({
  popularProducts,
  couponData,
  paymentOption,
  onSubmit,
  addressData,
  onEdit,
}: any) => {
  const [activeTab, setActiveTab] = useState(1);
  const [visited, setVisited] = useState<number[]>([1]);

  useEffect(() => {
    const currentTab = localStorage.getItem("ACTIVE_TAB");
    const visitedTabs = localStorage.getItem("VISITED_TABS");
    if (currentTab) {
      setActiveTab(Number(currentTab));
    }
    if (visitedTabs) {
      setVisited(JSON.parse(visitedTabs) as number[]);
    }
  }, []);

  const handleActiveTab = (tab: any) => {
    localStorage.setItem("ACTIVE_TAB", tab);
    setActiveTab(tab);
    if (!visited.includes(tab)) {
      const updatedVisited = [...visited, tab];
      setVisited(updatedVisited);
      localStorage.setItem("VISITED_TABS", JSON.stringify(updatedVisited));
    }
  };

  const tabHeading = [
    {
      heading: "My Cart",
      child: (
        <Cart
          couponData={couponData}
          // popularProducts={popularProducts}
          setActiveTab={handleActiveTab}
        />
      ),
    },
    {
      heading: "Checkout",
      child: (
        <CheckoutPage
          onSubmit={onSubmit}
          addressData={addressData}
          onEdit={onEdit}
          setActiveTab={handleActiveTab}
        />
      ),
    },
    {
      heading: "Payments",
      child: (
        <PaymentPage
          paymentOption={paymentOption}
          setActiveTab={handleActiveTab}
        />
      ),
    },
    { heading: "Order Complete", child: <OrderComplete /> },
  ];

  const tags = tabHeading.map((tab, index) => (
    <button
      key={index + 1}
      onClick={() => visited.includes(index + 1) && handleActiveTab(index + 1)}
      className="mr-8 cursor-pointer rounded-3xl px-6 py-1  md:mr-0 "
      style={{
        backgroundColor:
          activeTab === index + 1
            ? "#2E3192"
            : visited.includes(index + 1)
            ? "rgba(36, 155, 62, 1)"
            : "#E1E2FF",
        color:
          activeTab === index + 1
            ? "#FFFFFF"
            : visited.includes(index + 1)
            ? "white"
            : "#2E3192",
      }}
    >
      {tab.heading}
    </button>
  ));

  const tabData = tabHeading.map((tab, index) => (
    <div
      key={index}
      className={`${activeTab === index + 1 ? "block" : "hidden"}`}
    >
      {tab.child}
    </div>
  ));

  return (
    <div className="">
      <div className="mb-8  w-full rounded-xl bg-white py-7 pl-5 font-semibold cart-tabs-shadow md:flex">
        {tags.map((tag, index) => (
          <React.Fragment key={index}>
            {tag}
            {index < tags.length - 1 && (
              <div className=" hidden items-center md:flex">
                <hr className="h-0   border-t border-gray-300 md:w-12  lg:w-24 xl:w-32" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <div>{tabData}</div>
    </div>
  );
};

export default CartTabs;
