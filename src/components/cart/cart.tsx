"use client";

import React, { useEffect } from "react";
import useCartStore from "@store/bookStore";
import Empty from "@components/Empty";
import CartBooks from "@components/cart/cartBooks";
import CartPrice from "@components/cart/cartPrice";
import Image from "next/image";

const Cart = ({ setActiveTab,  couponData }: any) => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);
  const { books } = useCartStore((state: any) => state);

  return (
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
        <div className="  bg-white w-full lg:w-10/12  lg:mx-auto lg:flex lg:flex-row pt-7 gap-8 xl:gap-12">
          <div className="w-full sm:w-10/12 mx-auto lg:w-3/5 ">
            <CartBooks />
          </div>

          <div className="w-full sm:w-10/12 mx-auto lg:w-2/5 lg:mt-0 mt-10 ">
            <CartPrice couponData={couponData} setActiveTab={setActiveTab} />
          </div>
        </div>
      </Empty>
    </div>
  );
};

export default Cart;
