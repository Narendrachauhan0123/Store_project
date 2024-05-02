"use client";

import { PopularProduct, ProductDetail } from "@interfaces/index";
import React, { useState } from "react";
import ProductDesc from "@components/productDetails/productDesc";
import Review from "@components/productDetails/review";
import SubmitReview from "@components/productDetails/submitReview";
import Details from "./details";

type TDescReview = {
  data: ProductDetail;
  submit: any;
};

const DescReview = ({ data, submit }: TDescReview) => {
  const [activeTab, setActiveTab] = useState("1");
  const handleTabChange = (key: any) => {
    setActiveTab(key);
  };

  return (
    <div className="mt-15 bg-[#F9F8FE]">
      <div className="w-10/12 mx-auto pt-12 pb-32">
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
                className={` tab ${activeTab === "2" ? "active" : ""}`}
                onClick={() => handleTabChange("2")}
              >
                Product Details
              </div>
            </li>
            <li className="md:me-2">
              <div
                className={` tab ${activeTab === "3" ? "active" : ""} ${
                  data.reviews.length == 0 && "text-[#DFDFDF]"
                }`}
                onClick={() => {
                  if (data.reviews.length > 0) {
                    handleTabChange("3");
                  }
                }}
              >
                Reviews ({data.reviews.length})
              </div>
            </li>
            
          </ul>
        </div>
        <div className="tab-content">
          {activeTab === "1" && <ProductDesc data={data} />}
          {activeTab === "2" && <Details data={data} />}
          {activeTab === "3" && <Review data={data} />}
        </div>
      </div>
    </div>
  );
};

export default DescReview;
