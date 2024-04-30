"use client";

import React from "react";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import useCartStore from "@store/bookStore";
import Empty from "@components/Empty";
import CartBooks from "@components/cart/cartBooks";
import CartPrice from "@components/cart/cartPrice";
import Image from "next/image";
import GlobalSection from "@components/globalSection";

const Cart = ({ setActiveTab, popularProducts, coupenData }: any) => {
  const { books } = useCartStore((state: any) => state);

  return (
    <GlobalSection>
      <div>
        <Empty
          isEmpty={!books.length}
          EmptyComponent={
            <div>
              <div>
                <Image
                  src="/images/empty-cart.png"
                  width={384}
                  height={384}
                  alt="No Book in Cart"
                />
              </div>
              <div className="ml-10">
                <h1 className="text-2xl font-semibold">Cart Empty</h1>
                <div className="mt-2 text-gray-500">
                  <p>Your cart is empty.</p>
                  <p>Start adding items to enjoy shopping!</p>
                </div>
              </div>
            </div>
          }
        >
          <div className="block  bg-white  md:mx-auto lg:flex ">
            <CartBooks />

            <CartPrice coupenData={coupenData} setActiveTab={setActiveTab} />
          </div>
        </Empty>

        {/* <div className="flex w-full justify-center    border-indigo-100 bg-white pb-9 ">
        <DataSectionCarousel
          id={popularProducts?.map((data: any) => data.id).toString()}
          bookData={popularProducts}
          heading="Popular Books"
          slug="popular-products"
          headingStyle="pl-10 text-2xl "
        />
      </div> */}
      </div>
    </GlobalSection>
  );
};

export default Cart;
