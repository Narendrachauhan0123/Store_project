import { BookImage } from "@Image/index";
import { IOrder } from "@interfaces/Order";
import Image from "next/image";
import React from "react";

const OrderSummary = (order:{order:IOrder}) => {
  return (
    <div className="border border-gray-200 rounded-xl py-4 px-3 divide-dashed divide-y-2 ">
      <p className="font-semibold text-center text-xl pb-3">Order Summery</p>
      <div className="py-3">
        <div className="flex">
          <Image alt="image" src={BookImage} height={20} width={80} />
          <div className="ml-2">
            <p>Nike Low Sneaker</p>
            <p>Black | L</p>
            <div className="flex font-medium">
              <p>Rs. 110.00</p>
              <p className="ml-3">Quantity : 1</p>
            </div>
          </div>
        </div>
      </div>
      <div className="py-3">
        <div className="flex justify-between">
          <p>Subtotal</p>
          <span>Rs.110.00</span>
        </div>
        <div className="flex justify-between my-1">
          <p>Tax Fee</p>
          <span>Rs.33.00</span>
        </div>
        <div className="flex justify-between">
          <p>Shipping Charge</p>
          <span>Rs.10.00</span>
        </div>
        <div className="flex justify-between mt-1">
          <p>Discount</p>
          <span>Rs.00.00</span>
        </div>
      </div>

      <div className="py-4">
        <div className="flex justify-between">
          <p className="font-semibold">Total</p>
          <span className="font-semibold">Rs.153.00</span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
