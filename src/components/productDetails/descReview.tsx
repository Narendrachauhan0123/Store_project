"use client";

import React, { useState } from "react";
import ProductDesc from "@components/productDetails/productDesc";
import Review from "@components/productDetails/review";
import Details from "./details";
import { IProduct } from "@interfaces/Product";

type IProps = {
  product?: IProduct;
};

const DescReview = ({ product }: IProps) => {
  const {reviews, detail} = product ?? {}
  const [activeTab, setActiveTab] = useState("1");
  const handleTabChange = (key: any) => {
    setActiveTab(key);
  };

  if(!detail) return <></>;
  if(!detail.description) return <></>;

  return (
    <div className="mt-16 bg-[#F9F8FE]">
      <div className="w-full px-3 lg:px-0 lg:w-10/12 lg:mx-auto pt-12 pb-32 max-w-[1446px] mx-auto">
        <div className="text-xs md:text-lg font-medium text-center  text-[#5F5F5F] mb-6">
          <ul className="flex flex-wrap">
            <li className="md:me-2">
              <div
                className={` tab ${activeTab === "1" ? "active" : ""} ${
                  reviews?.length === 0 ? "disabled" : ""
                }`}
                onClick={() => handleTabChange("1")}
              >
                Product Description
              </div>
            </li>
            {/* <li className="md:me-2">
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
                  reviews?.length == 0 && "text-[#DFDFDF]"
                }`}
                onClick={() => {
                  if (reviews?.length! > 0) {
                    handleTabChange("3");
                  }
                }}
              >
                Reviews ({reviews?.length})
              </div>
            </li> */}
          </ul>
        </div>
        <div className="tab-content">
          {activeTab === "1" && <ProductDesc detail={detail!} />}
          {activeTab === "2" && <Details product={product} />}
          {activeTab === "3" && <Review reviews={reviews!} />}
        </div>
      </div>
    </div>
  );
};

export default DescReview;
