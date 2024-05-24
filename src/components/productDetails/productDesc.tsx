"use client";

import React from "react";

const ProductDesc = (data: any) => {
  return (
    <div className="rounded-lg   pl-5 ">
      {data && (
        <div className="w-11/12 xl:w-10/12">
          <h1 className="text-2xl font-semibold mb-10 mt-12">
            Product Description
          </h1>

          <p className=" mb-5">{data?.data?.details}</p>
        </div>
      )}
    </div>
  );
};

export default ProductDesc;
