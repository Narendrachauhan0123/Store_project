"use client";

import Empty from "@components/Empty";
import Button from "@components/customButton";
import { Delivered, DoubleTick, InTransit } from "@Icons/index";
import Image from "next/image";
import { useOrdersQuery } from "@api/order/get-all-orders";
import Loader from "@components/loader";
import { NoOrder } from "@Image/index";

const OrderedItems = () => {
  const { data, isLoading } = useOrdersQuery();
  console.log(data?.data);
  if (isLoading) return <Loader />;
  return (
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
            className="mt-8 divide-y divide-dashed rounded-lg border border-gray-300 md:px-4 lg:px-6 py-4 mb-5"
          >
            <div className=" grid grid-cols-12  h-fit">
              <div className="col-span-12 justify-center flex sm:block sm:col-span-4 md:col-span-6 ">
                <div className="w-fit px-3 md:px-0">
                  <h6 className="md:text-sm lg:text-lg xl:text-xl ">
                    Order Number
                  </h6>
                  <p className="text-center font-semibold text-gray-600">
                    {"#" + order?.s_no}
                  </p>
                </div>
              </div>
              <div className="mt-3 sm:mt-0 col-span-12 sm:col-span-8 md:col-span-6 grid grid-cols-12">
                <div className="mt-1 sm:mt-0 col-span-5  sm:col-span-5 md:col-span-4 ">
                  <div className="w-fit px-3 md:px-0">
                    <h6 className="lg:text-lg xl:text-xl">Total Amount</h6>
                    <p className="text-center font-semibold text-gray-600">
                      &#8377;{order?.total}
                    </p>
                  </div>
                </div>
                <div className="col-span-7 sm:col-span-7 md:col-span-8  0 sm:pt-0 pb-2">
                  <div className=" ">
                    <h6 className="text-lg  xl:text-xl">Ship To</h6>
                    {/* <p className="text-sm lg:text-base font-semibold text-gray-600">
                      {order?.shipping?.map(
                        (address) =>
                          address.address +
                          ", " +
                          address.city +
                          ", " +
                          address.state +
                          ", " +
                          address.country +
                          ", " +
                          address.zip_code
                      )}
                    </p> */}
                  </div>
                </div>
              </div>
            </div>

            {order.products.map((product) => (
              <div key={index} className="pb-6">
                <div className=" ">
                  <div className="mx-2 md:mx-0 mt-5 md:mt-8 grid grid-cols-12 grid-rows-1 ">
                    <div className="col-span-12 sm:col-span-6 grid grid-cols-12">
                      <div className="col-span-3 sm:col-span-4 md:col-span-3 xl:col-span-2 ">
                        <Image
                          src="/images/book-image.png"
                          alt="book-image"
                          width={0}
                          height={0}
                          className="w-60 h-40 xl:w-40 xl:h-36 2xl:w-28 2xl:h-36"
                        />
                      </div>
                      <div className=" col-span-9 sm:col-span-8 md:col-span-9 xl:col-span-8 ml-3  lg:ml-3  ">
                        <h2 className="text-xl font-semibold order-book-name">
                          {/* {product.product_name} */} Khan sir book
                        </h2>
                        <p className="order-book-name mt-2 w-10/12">
                          {/* {product.short_description} */} Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        </p>
                        <p className=" mt-2 font-semibold text-[#797979]">
                          Quantity - 1
                        </p>
                      </div>
                    </div>
                    <div className=" mt-2 sm:mt-0 col-span-12 sm:col-span-6 grid grid-cols-12  mr-0 xl:mr-24 items-center  justify-end">
                      <div className=" col-span-4 sm:col-span-12 md:col-span-6  flex md:justify-end justify-center  ">
                        {/* {order.status_name == "Delivered" ? ( */}
                            <div className="flex ">
                              <DoubleTick />
                              <Delivered />
                            </div>
                          {/* ) : (
                            <div>
                              <InTransit />
                            </div>
                          )} */}
                      </div>
                      <div className=" col-span-8 sm:col-span-12  md:col-span-6 flex md:justify-end justify-center ">
                        <Button
                          type="empty"
                          name="Write a Product Review"
                          className="md:text-sm h-fit w-auto xl:text-lg rounded-xl  hover:bg-indigo-900 hover:text-white px-3 py-4 xl:px-4 "
                          onClick={() => {}}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Empty>
  );
};

export default OrderedItems;
