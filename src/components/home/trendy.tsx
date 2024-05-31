"use client";

import React from "react";
import DataSectionCarousel from "./dataSectionCarousel";
import { BOOK_SECTION_RESPONSIVE_CAROUSEL } from "@utils/constant";
import BookCard from "@components/cards/bookCard";
import { PopularProduct, SectionCollection, SectionProduct } from "@interfaces/index";

interface IData {
  trendyProducts: SectionCollection[];
  wishlistData: PopularProduct[];
}

const Trendy = ({ trendyProducts, wishlistData }: IData) => {
    // console.log(trendyProducts)
  return (
 
    <div>
        {trendyProducts &&
          trendyProducts
            .map((product: SectionCollection, index: any) => {
              // console.log({product})
              return (
                <DataSectionCarousel
                  key={product.id}
                  id={product.id!.toString()}
                  slug={product.slug}
                  heading={ product.name }
                  headingStyle="text-lg md:text-2xl"
                  subHeading={product.name}
                  bookData={product.products}
                  breakpoints={BOOK_SECTION_RESPONSIVE_CAROUSEL}
                >
                  {(book : SectionProduct) => (
                    <BookCard
                      bookTitle={book.name!}
                      mrp_price={book.mrp_price!}
                      selling_price={book.price.toString()!}
                      book={book}
                      slug={book.slug!}
                      id={book.id}
                      // rating={Number(book.review_average!)}
                      apiData={wishlistData}
                      image={book.cover}
                    />
                  )}
                </DataSectionCarousel>
              );
            })}
      </div>
  );
};

export default Trendy;
