import { IOrder } from "@interfaces/Order";
import { DemoImage } from "@public/images";
import Image from "next/image";
import React from "react";

const OrderSummary = (order: { order: IOrder }) => {
  return (
    <div className="border border-gray-200 rounded-xl py-4 px-3 ">
      <div className="divide-dashed divide-y-2 ">
        <p className="font-semibold text-center text-xl pb-3">Order Summary</p>
        {order.order.order_items?.map((orderDatum, index) => (
          <div className="py-3" key={index}>
            <div className="flex">
              <Image
                alt="image"
                src={orderDatum?.cover}
                onError={(error) => {
                  return (error.currentTarget.src = DemoImage);
                }}
                height={20}
                width={60}
                className="rounded-lg"
              />
              <div className="ml-2">
                <p className="font-semibold text-lg">{orderDatum?.name}</p>
                <div className="flex font-medium">
                  <p>&#8377; {Number(orderDatum?.price).toFixed(2)}</p>
                  <p className="ml-3">Quantity : {orderDatum?.quantity}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
        <div className="py-3">
          <div className="flex justify-between">
            <p>Subtotal</p>
            <span>&#8377; {Number(order?.order?.subtotal).toFixed(2)}</span>
          </div>
          <div className="flex justify-between my-1">
            <p>Tax Fee</p>
            <span>&#8377; {Number(order?.order?.tax).toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <p>Shipping Charge</p>
            <span>
              &#8377; {Number(order?.order?.shipping_charge).toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between mt-1">
            <p>Discount</p>
            <span>&#8377; {Number(order?.order?.discount).toFixed(2)}</span>
          </div>
        </div>

        <div className="py-4">
          <div className="flex justify-between">
            <p className="font-semibold">Total</p>
            <span className="font-semibold">
              &#8377; {Number(order?.order?.total).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
