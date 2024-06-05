"use client";

import { useGetOffersQuery } from "@api/offers/getOffers";
import BookCard from "@components/cards/bookCard";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import { IProduct } from "@interfaces/Product";
// import { PopularProduct } from "@interfaces/index";
import { BOOK_SECTION_RESPONSIVE_CAROUSEL } from "@utils/constant";
import React from "react";

interface IOffer {
  offers: IProduct[];
}

const PopularOffers = () => {
  const { data: offers } = useGetOffersQuery();
  return (
    <div>
      <DataSectionCarousel
        products={offers}
        // id={offers?.map((data: any) => data.id).toString()}
        subHeading={offers?.map((data: any) => data.product_category?.name)}
        heading={"Popular Offers"}
        headingStyle="text-lg md:text-2xl"
        // bookData={offers}
        breakpoints={BOOK_SECTION_RESPONSIVE_CAROUSEL}
        isCheckout
      >
        {(book: IProduct) => (
          <BookCard
            bookTitle={book.name!}
            mrp_price={book.mrp_price!}
            selling_price={book.price!}
            book={book}
            slug={book.slug!}
            id={book.id}
            // rating={Number(book.review_average!)}
            image={book.cover}
          />
        )}
      </DataSectionCarousel>
    </div>
  );
};

export default PopularOffers;
