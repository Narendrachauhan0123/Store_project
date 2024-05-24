"use client";

import React, { useEffect } from "react";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import useCartStore from "@store/bookStore";
import Empty from "@components/Empty";
import CartBooks from "@components/cart/cartBooks";
import CartPrice from "@components/cart/cartPrice";
import Image from "next/image";
import BookCard from "@components/cards/bookCard";
import { BOOK_SECTION_RESPONSIVE_CAROUSEL } from "@utils/constant";
import { PopularProduct } from "@interfaces/index";

const Cart = ({ setActiveTab, popularProducts, couponData }: any) => {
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

      {/* <div className="my-60">
        <DataSectionCarousel
          id={popularProducts?.map((data: any) => data.id).toString()}
          subHeading={popularProducts.map(
            (data: any) => data.product_category?.name
          )}
          heading={"Popular Add Ons"}
          bookData={popularProducts}
          breakpoints={BOOK_SECTION_RESPONSIVE_CAROUSEL}
        >
          {(book : PopularProduct) => (
                    <BookCard
                      bookTitle={book.name!}
                      mrp_price={book.mrp_price!}
                      selling_price={book.selling_price!}
                      book={book}
                      slug={book.slug!}
                      id={book.id}
                      rating={Number(book.review_average!) || 0}
                    />
                  )}
        </DataSectionCarousel>
      </div> */}

      
    </div>
  );
};

export default Cart;
