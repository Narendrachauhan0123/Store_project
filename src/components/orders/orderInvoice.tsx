import React, { useState } from "react";
import OrderTimeLine from "./orderTimeLine";
import OrderDetail from "./orderDetail";
import OrderSummary from "./orderSummary";
import { IOrder } from "@interfaces/Order";
import CustomModal from "@components/modal";
import PrintImage from "./printImage";



interface IProps {
  order: IOrder;
}

const OrderInvoicePage = ({ order }: IProps) => {
  // const handlePrint = () => {
  //   const printWindow = window.open('https://media.springernature.com/lw703/springer-static/image/art%3A10.1038%2F528452a/MediaObjects/41586_2015_Article_BF528452a_Figg_HTML.jpg', '_blank');
  //   printWindow!.onload = () => {
  //     printWindow!.print();
  //   };
  // };
 
  const [downloadReciept, setDownloadReciept] = useState(false);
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

      <div className="grid grid-cols-2 gap-4 mt-10">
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
                <span>{order.shipping_address?.full_name}</span>
              </div>
              <div className="flex">
                <p className="font-semibold w-20">Phone:</p>{" "}
                <span>{order.shipping_address?.phone}</span>
              </div>
              <div className="flex">
                <p className="font-semibold w-20">Email:</p>{" "}
                <span>{order.shipping_address?.email}</span>
              </div>
              <div className="flex">
                <p className="font-semibold w-20">Address:</p>{" "}
                <span>
                  {order.shipping_address?.address},{" "}
                  {order.shipping_address?.city},{" "}
                  {order.shipping_address?.state}, IN,{" "}
                  {order.shipping_address?.pincode}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="">
          <OrderSummary order={order} />
        </div>
      </div>

      <div className="mt-10 flex">
       
        <PrintImage imageUrl="https://media.springernature.com/lw703/springer-static/image/art%3A10.1038%2F528452a/MediaObjects/41586_2015_Article_BF528452a_Figg_HTML.jpg" />
        <button className="rounded-full border border-[#F23E14] px-6 py-2 ml-4 text-[#F23E14] font-semibold">
          Cancel Order
        </button>
      </div>

      <CustomModal
        show={downloadReciept}
        data={
          <div style={{ height: "100%" }}>
            <div
              className="flex p-4 cursor-pointer items-center"
              onClick={() => setDownloadReciept(false)}
            >
              {/* <MultiImagePrevArrow /> */}
              <p className="text-lg text-gray-700 pl-1">Back to Store</p>
            </div>
            <div className="border-b border-gray-200"></div>
            <div style={{ height: "calc(100% - 40px)" }}>
              <iframe
                src="https://s3.ap-northeast-1.wasabisys.com/kgs/ncert/English/Class-6/Geography/lesson-8.pdf"
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        }
        className="w-9/12 h-5/6"
      />
    </div>
  );
};

export default OrderInvoicePage;
