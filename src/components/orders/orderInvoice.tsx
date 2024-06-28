import React, { useState } from "react";
import OrderTimeLine from "./orderTimeLine";
import OrderDetail from "./orderDetail";
import OrderSummary from "./orderSummary";
import { IOrder } from "@interfaces/Order";
import PrintInvoice from "./printInvoice";
import { Cancel } from "@Icons/index";

interface IProps {
  order: IOrder;
}

const OrderInvoicePage = ({ order }: IProps) => {
  if (!order) return <></>;
  return (
    <div className="py-10 mx-auto">
      <div className="mx-auto">
        <h1 className="text-3xl font-bold flex items-center justify-center">
          Thank you!!
        </h1>
        <p className="text-base flex items-center justify-center my-3">
          Your order status is as follows
        </p>
        <p className="text-lg flex items-center justify-center">
          Order Id :{" "}
          <span className="text-[#2E3192] font-semibold">#{order.id}</span>
        </p>
      </div>

      <div className="mt-10">
        <OrderTimeLine />
      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-10">
        <div>
          <div>
            <OrderDetail order={order} />
          </div>

          <div className="mt-8 rounded-xl py-4 px-3 border border-gray-200 divide-dashed divide-y-2">
            <p className="font-semibold text-center text-xl pb-3">
              Shipping Address
            </p>
            <div className="pt-5">
              <div className="flex">
                <p className="font-semibold w-20">Name:</p>{" "}
                <span>{order?.shipping_address?.full_name}</span>
              </div>
              <div className="flex">
                <p className="font-semibold w-20">Phone:</p>{" "}
                <span>{order?.shipping_address?.phone}</span>
              </div>
              <div className="flex">
                <p className="font-semibold w-20">Email:</p>{" "}
                <span>{order?.shipping_address?.email}</span>
              </div>
              <div className="flex">
                <p className="font-semibold w-20">Address:</p>{" "}
                <span>
                  {order?.shipping_address?.address},{" "}
                  {order?.shipping_address?.city},{" "}
                  {order?.shipping_address?.state}, IN,{" "}
                  {order?.shipping_address?.pincode}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="">
          <OrderSummary order={order} />
        </div>
      </div>

      <div className="mt-10 md:flex">
        <PrintInvoice invoiceData={order} />

        <button className="rounded-full text-lg bg-[#F6F5FF] mt-4 md:mt-0 w-full md:w-5/12 lg:w-4/12 xl:w-3/12 py-4 md:ml-4 text-[#2E3192] font-normal flex justify-center items-center  border border-transparent  hover:border-[#2E3192]" >
          <Cancel />
          <span className="ml-2">Cancel Order</span>
        </button>
      </div>
    </div>
  );
};

export default OrderInvoicePage;
