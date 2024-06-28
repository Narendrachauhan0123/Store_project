"use client";

import Empty from "@components/Empty";
import Button from "@components/customButton";
import { Delivered, DoubleTick, InTransit } from "@Icons/index";
import Image from "next/image";
import { useOrdersQuery } from "@api/order/get-all-orders";
import Loader from "@components/loader";
import { DemoImage, NoOrder } from "@Image/index";
import OrderFilters from "./orderFilters";
import { parsePrice } from "@utils/helper";
import { ORDER_STATUS } from "@utils/constant";
import { useState } from "react";
import CustomModal from "@components/modal";
import SubmitReview from "@components/productDetails/submitReview";
import { API_ENDPOINTS } from "@api/api-endpoints";
import http from "@api/http";
import Link from "next/link";

const OrderedItems = () => {
  const { data, isLoading } = useOrdersQuery();
  const [submitReview, setSubmitReview] = useState(false);

  const submitreview = () => {
    const res = http.post(API_ENDPOINTS.PRODUCT_REVIEW);
    return res;
  };
  if (isLoading) return <Loader />;
  return (
    <>
      <div className="md:flex justify-between">
        <h1 className="flex items-center  text-3xl  font-bold text-gray-800 ">
          My Orders
        </h1>
        <div className="mt-4 md:mt-0">
          <OrderFilters />
        </div>
      </div>
      <Empty
        isEmpty={!data?.data.length}
        EmptyComponent={
          <div className="mt-10">
            <div>
              <Image
                src={NoOrder}
                alt="no-order placed"
                width={384}
                height={384}
              />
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
          {data?.data?.map((order, index) => (
            <div
              key={index}
              className="mt-5 divide-y divide-dashed rounded-lg border border-gray-300 md:px-4 lg:px-6 py-4 mb-5"
            >
              <div className="grid grid-cols-12 h-fit">
                <div className="col-span-12 justify-center flex sm:block sm:col-span-4 md:col-span-3">
                  <div className="w-fit px-3 md:px-0">
                    <h3 className="text-sm">Order Number</h3>
                    <p className="text-center font-semibold text-gray-600">
                      {"#" + order?.s_no || "oooid" + order?.id}
                    </p>
                  </div>
                </div>
                <div className="mt-3 sm:mt-0 col-span-12 sm:col-span-8 md:col-span-8 grid grid-cols-12">
                  <div className="  col-span-4 sm:pt-0 pb-2">
                    <div className="w-fit px-1.5 md:px-0">
                      <h6 className="text-sm">Total Amount</h6>
                      <p className="text-center font-semibold text-gray-600">
                        &#8377; {parsePrice(+order?.total)}
                      </p>
                    </div>
                  </div>
                  <div className=" col-span-4 sm:pt-0 pb-2">
                    <div className=" ">
                      <h6 className="text-sm">Ship To</h6>
                      <p className="text-sm font-semibold text-gray-600">
                        {order.shipping_address?.full_name},{" "}
                        {order.shipping_address?.address},{" "}
                        {order.shipping_address?.pincode}
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-center col-span-4 sm:pt-0 pb-2">
                    <div className="w-fit  md:px-0">
                      <h6 className="text-sm">Payment Status</h6>
                      <p className="text-center font-semibold text-gray-600">
                        {order?.payment_status}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                {order?.products?.map((orderItem) => (
                  <div key={orderItem.product_id} className="pb-6">
                    <div className=" ">
                      <div className="mx-2 mt-3 grid grid-cols-12 grid-rows-1 ">
                        <div className="col-span-12 sm:col-span-6 grid grid-cols-12">
                          <div className="col-span-3 sm:col-span-4 md:col-span-3 xl:col-span-2 ">
                            <Image
                              src={orderItem?.item?.cover || DemoImage}
                              alt="book-image"
                              width={0}
                              height={0}
                              className="w-52 h-45 xl:w-40 xl:h-36 2xl:w-28 2xl:h-36"
                            />
                          </div>
                          <div className=" col-span-9 sm:col-span-8 md:col-span-9 xl:col-span-8 ml-3  lg:ml-3  ">
                            <h3 className="text-sm md:text-lg lg:text-xl font-semibold order-book-name">
                              {orderItem?.item?.name}
                            </h3>
                            {/* <p className="order-book-name mt-2 w-10/12 text-xs">
                            {orderItem?.item?.short_desc}
                          </p> */}
                            <p className="mt-2 font-semibold text-[#797979]">
                              Quantity - {orderItem?.quantity}
                            </p>
                          </div>
                        </div>
                        <div className=" mt-5 sm:mt-0 col-span-12 sm:col-span-6 grid grid-cols-12  mr-0 xl:mr-24 items-center justify-end">
                          <div className=" col-span-4 sm:col-span-12 md:col-span-4 xl:col-span-6   flex md:justify-end justify-center  ">
                            <div className="flex ">
                              {ORDER_STATUS?.find(
                                (f) => f.value === order?.status
                              )?.name === "Delivered" ? (
                                <Delivered />
                              ) : (
                                <InTransit />
                              )}
                            </div>
                          </div>
                          <div className=" col-span-8 sm:col-span-12 md:col-span-8 xl:col-span-6 flex md:justify-end justify-center ">
                            <Button
                              type="empty"
                              name="Write a Product Review"
                              className="rounded-xl hover:bg-indigo-900 hover:text-white px-4 py-2"
                              onClick={() => setSubmitReview(true)}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <Link
                  href={`/my-orders/${order.id}`}
                  className="w-full flex justify-end pr-2 md:pr-0"
                >
                  <Button
                    type="empty"
                    name="View Details"
                    className="rounded-lg hover:bg-indigo-900 hover:text-white px-4 py-1 text-sm"
                  />
                </Link>
              </div>
            </div>
          ))}

          <CustomModal
            show={submitReview}
            data={
              <div>
                <SubmitReview
                  onSubmitReview={submitreview}
                  close
                  onClick={() => setSubmitReview(false)}
                />
              </div>
            }
            className="w-7/12 h-fit"
          />
        </div>
      </Empty>
    </>
  );
};

export default OrderedItems;
