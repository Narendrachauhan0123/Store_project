import React from "react";
import OrderTimeLine from "./orderTimeLine";
import OrderDetail from "./orderDetail";
import OrderSummary from "./orderSummary";

const OrderInvoicePage = () => {
  return (
    <div className="py-10 px-8 w-7/12 mx-auto">
      <div className="mx-auto">
        <h1 className="text-3xl font-bold flex items-center justify-center">
          Thank you!!
        </h1>
        <p className="text-base flex items-center justify-center my-3">
          Your order status is as follows
        </p>
        <p className="text-lg flex items-center justify-center">
          Order Id :{" "}
          <span className="text-[#2E3192] font-semibold">#0606246</span>
        </p>
      </div>

      <div className="mt-10">
        <OrderTimeLine />
      </div>

      <div className="grid grid-cols-2 gap-4 mt-10">
        <div>
          <div>
            <OrderDetail />
          </div>

          <div className="mt-8 rounded-xl py-4 px-3 border border-gray-200 divide-dashed divide-y-2">
            <p className="font-semibold text-center text-xl pb-3">
              Shipping Address
            </p>
            <div className="pt-5">
              <div className="flex">
                <p className="font-semibold w-20">Name:</p>{" "}
                <span>Will Smith</span>
              </div>
              <div className="flex">
                <p className="font-semibold w-20">Phone:</p>{" "}
                <span>+880 125333344</span>
              </div>
              <div className="flex">
                <p className="font-semibold w-20">Email:</p>{" "}
                <span>customer@example.com</span>
              </div>
              <div className="flex">
                <p className="font-semibold w-20">Address:</p>{" "}
                <span>
                  House :3, Road: 1, Block: C, Mirpur 2
                  Dhaka,Dhaka,Bangladesh,1216
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="">
            <OrderSummary />
        </div>
      </div>

      <div className="mt-10">
        <button className="rounded-full bg-[#F23E14] px-6 py-2 text-white font-semibold">
          Download reciept
        </button>
        <button className="rounded-full border border-[#F23E14] px-6 py-2 ml-4 text-[#F23E14] font-semibold">
          Cancel Order
        </button>
      </div>
    </div>
  );
};

export default OrderInvoicePage;
