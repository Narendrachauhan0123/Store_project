"use client";

import BookCard from "@components/cards/bookCard";
import GlobalSection from "@components/globalSection";
import { PopularProduct, TrendyCollection } from "@interfaces/index";
import FALLBACK_IMAGE from "@utils/fallbackImage";
import React from "react";

interface IBookType {
  type: string;
  popularProducts: PopularProduct[];
  trendyProducts?: TrendyCollection[];
  wishlistData: PopularProduct[];
}

const Books = ({
  popularProducts,
  trendyProducts,
  type,
  wishlistData,
}: IBookType) => {
  return (
    <div className="grid grid-cols-12 ">
      <div className=" col-span-12 ">
        <div className="">
          <div>
            <div className="relative lg:flex lg:justify-between ">
              <h1 className=" text-lg font-semibold text-gray-800  sm:text-2xl ">
                {type === "trendy-collections"
                  ? "Trendy Collection"
                  : "Popular Products"}
              </h1>
            </div>

            <div className=" mt-8 w-full  grid grid-cols-2 gap-x-4 sm:gap-x-14 gap-y-8 md:gap-y-14 lg:gap-y-20 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 ">
              {type === "trendy-collections"
                // ? trendyProducts.map((book) =>
                //     book.products.map((product, index) => (
                //       <BookCard
                //         key={index}
                //         bookTitle={product.name}
                //         mrp_price={product.mrp_price}
                //         selling_price={product.selling_price.toString()}
                //         book={product}
                //         slug={product.slug}
                //         id={product.id}
                //         rating={Number(product.review_average)}
                //         apiData={wishlistData}
                //         image={product.cover}
                //       />
                //     ))
                //   ) 
                ? ""
                : popularProducts?.map((book, index) => (
                    <BookCard
                      key={index}
                      bookTitle={book.name}
                      mrp_price={book.mrp_price}
                      selling_price={book.price}
                      book={book}
                      slug={book.slug}
                      id={book.id}
                      // rating={Number(book.review_average)}
                      apiData={wishlistData}
                      // image={book.cover}
                      image={FALLBACK_IMAGE}
                    />
                  ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Books;
