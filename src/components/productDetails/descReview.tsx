"use client";

import { PopularProduct } from "@interfaces/index";
import React, { useState } from "react";
import ProductDesc from "@components/productDetails/productDesc";
import Review from "@components/productDetails/review";
import SubmitReview from "@components/productDetails/submitReview";

type TDescReview = {
  data: PopularProduct;
  submit: any;
};

const DescReview = ({ data, submit }: TDescReview) => {
  const [activeTab, setActiveTab] = useState("1");
  const handleTabChange = (key: any) => {
    setActiveTab(key);
  };

  return (
    <div className="mt-15 ">
      <div className="text-sm md:text-lg font-medium text-center  text-[#5F5F5F] mb-6">
        <ul className="flex flex-wrap">
          <li className="md:me-2">
            <div
              className={` tab ${activeTab === "1" ? "active" : ""} ${
                data.reviews.length === 0 ? "disabled" : ""
              }`}
              onClick={() => handleTabChange("1")}
            >
              Product Description
            </div>
          </li>
          <li className="md:me-2">
            <div
              className={` tab ${activeTab === "2" ? "active" : ""} ${
                data.reviews.length == 0 && "text-[#DFDFDF]"
              }`}
              onClick={() => {
                if (data.reviews.length > 0) {
                  handleTabChange("2");
                }
              }}
            >
              Reviews ({data.reviews.length})
            </div>
          </li>
          <li className="md:me-2">
            <div
              className={` tab ${activeTab === "3" ? "active" : ""}`}
              onClick={() => handleTabChange("3")}
            >
              Submit Review
            </div>
          </li>
        </ul>
        <div className="w-full md:w-10/12 lg:w-4/5 xl:w-1/2 border-b bg-gray-300"></div>
      </div>
      <div className="tab-content">
        {activeTab === "1" && <ProductDesc data={data} />}
        {activeTab === "2" && <Review data={data} />}
        {activeTab === "3" && <SubmitReview onSubmit={submit} />}
      </div>
    </div>
  );
};

export default DescReview;
