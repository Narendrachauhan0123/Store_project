"use client";

import Empty from "components/Empty";
import Button from "components/customButton";
import Delivered from "components/icons/delivered";
import DoubleTick from "components/icons/doubleTick";
import CustomModal from "components/modal";
import SubmitReview from "components/productDetails/submitReview";
import { GetOrder } from "interfaces";
import Image from "next/image";
import React, { useState } from "react";

interface IOrderData {
  orderData: GetOrder[]
  onSubmit:any
}

const OrderedItems = ({ orderData, onSubmit }: IOrderData) => {
  const [modal, setModal] = useState(false);
  console.log(orderData)
  return (
    <Empty
      isEmpty={orderData.length===0}
      EmptyComponent={
        <div className="mt-10">
          <div>
            <Image src="/images/no-order.png" alt="no-order placed" width={384} height={384} />
          </div>
          <div className="ml-10">
            <h1 className="text-2xl font-bold">No Orders</h1>
            <div className="mt-2 text-gray-500">
              <p>No Orders has been Placed yet!</p>
            </div>
          </div>
        </div>
      }
    >
      <div>
        {orderData.map((order, index) => (
          <div
            key={index}
            className="mt-8 divide-y divide-dashed rounded-lg border border-gray-300 md:px-4 lg:px-6 py-4"
          >
            <div className="grid grid-cols-12 grid-rows-2 md:grid-rows-1 h-fit">
              <div className="col-span-6 md:col-span-2   flex md:justify-center justify-start">
                <div className="w-fit px-3 md:px-0">
                  <h6 className="md:text-sm lg:text-lg xl:text-xl ">
                    Order Number
                  </h6>
                  <p className="text-center font-semibold text-gray-600">
                    {order.order_serial_no}
                  </p>
                </div>
              </div>
              <div className="col-span-6 md:col-span-2  flex md:justify-center justify-end">
                <div className="w-fit px-3 md:px-0">
                  <h6 className="lg:text-lg xl:text-xl">Total Amount</h6>
                  <p className="text-center font-semibold text-gray-600">
                    &#8377;{order.total_amount_price}
                  </p>
                </div>
              </div>
              <div className="col-span-12 md:col-span-4  lg:col-span-5 xl:col-span-4 ">
                <div className="w-fit  px-3 xl:px-0">
                  <h6 className="text-lg  xl:text-xl">Ship To</h6>
                  <p className="md:text-sm lg:text-base font-semibold text-gray-600">
                    {/* {order.shipping} */}
                  </p>
                </div>
              </div>
              <div className="mt-5 md:mt-0 col-span-12 md:col-span-4 lg:col-span-3 xl:col-span-4  flex md:justify-end justify-center items-center ">
                <Button
                  type="empty"
                  name="Write a Product Review"
                  className="md:text-sm h-fit w-auto xl:text-lg rounded-xl  hover:bg-indigo-900 hover:text-white px-3  xl:px-4 "
                  onClick={() => setModal(!modal)}
                />
              </div>
            </div>

            <div className="mt-5 md:mt-7">
              <div className="mx-2 md:mx-0 mt-5 md:mt-10 grid grid-cols-12 grid-rows-1 ">
                <div className="col-span-4 md:col-span-3 lg:col-span-2 xl:col-span-1 ">
                  <Image src="/images/book-image.png" alt="book-image" width={112} height={144} />
                  {/* <img
                    src="images/book-image.png"
                    alt="book-image"
                    className="h-36 w-28"
                  /> */}
                </div>
                <div className="col-span-8 md:col-span-6  xl:col-span-4 ml-3 md:ml-0 lg:ml-3 self-center ">
                  {/* <h2 className="text-2xl font-semibold">{order.bookName}</h2> */}
                  {/* <p className="lg:w-3/5">{order.desc}</p> */}
                </div>
                <div className="col-span-12 mt-7 md:mt-0  md:col-span-3 lg:col-span-4  xl:col-span-7   flex items-center justify-end  mr-0 xl:mr-24">
                  <div className="flex ">
                    <DoubleTick />
                    <Delivered />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        <CustomModal
          show={modal}
          data={
            <SubmitReview
              close={true}
              onClick={() => setModal(false)}
              onSubmit={onSubmit}
            />
          }
        />
      </div>
    </Empty>
  );
};

export default OrderedItems;
