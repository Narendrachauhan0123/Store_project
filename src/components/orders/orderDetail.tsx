import React from "react";

const OrderDetail = () => {
  return (
    <div className="border border-gray-200 rounded-xl py-4 px-3 divide-y-2 divide-dashed">
      <p className="font-semibold text-center text-xl pb-3">Order Details</p>
      <div className="pt-3">
        <div className="flex">
          <p className="font-medium w-40 ">Order ID : </p>
          <span className="font-semibold">#0606246</span>
        </div>

        <div className="flex my-1">
          <p className="font-medium w-40 ">Order Date : </p>
          <span>06-06-2024 08:44 AM</span>
        </div>

        <div className="flex">
          <p className="font-medium w-40 ">Order type : </p>
          <span>Delivery</span>
        </div>

        <div className="flex my-1">
          <p className="font-medium w-40 ">Order Status : </p>
          <span>Pending</span>
        </div>

        <div className="flex">
          <p className="font-medium w-40 ">Payment Status : </p>
          <span>Unpaid</span>
        </div>

        <div className="flex mt-1">
          <p className="font-medium w-40 ">Payment Method : </p>
          <span>Cash on Delivery</span>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
