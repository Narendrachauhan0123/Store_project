"use client";

import React from "react";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import useCartStore from "@store/bookStore";
import Empty from "@components/Empty";
import CartBooks from "@components/cart/cartBooks";
import CartPrice from "@components/cart/cartPrice";
import Image from "next/image";
import GlobalSection from "@components/globalSection";
import BookCard from "@components/cards/bookCard";
import { BOOK_SECTION_RESPONSIVE_CAROUSEL } from "@utils/constant";

const Cart = ({ setActiveTab, popularProducts, coupenData }: any) => {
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
        <div className="  bg-white  mx-auto  w-11/12 flex flex-row pt-7 gap-8">
          <div className="w-3/5 ">
            <CartBooks />
          </div>

          <div className="w-2/5 ">
            <CartPrice coupenData={coupenData} setActiveTab={setActiveTab} />
          </div>
        </div>
      </Empty>

      <div className="my-60">
        <DataSectionCarousel
          id={popularProducts?.map((data: any) => data.id).toString()}
          subHeading={popularProducts.map(
            (data: any) => data.product_category?.name
          )}
          heading={"Popular Add Ons"}
          bookData={popularProducts}
          breakpoints={BOOK_SECTION_RESPONSIVE_CAROUSEL}
        >
          {({ name, mrp_price, selling_price, slug, id }) => (
            <BookCard
              bookTitle={name}
              mrp_price={mrp_price}
              selling_price={selling_price}
              slug={slug}
              id={id}
            />
          )}
        </DataSectionCarousel>
      </div>
    </div>
  );
};

export default Cart;
