"use client";

import BookCard from "@components/cards/bookCard";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import { ProductData } from "@interfaces/index";
import recentlyViewedStore from "@store/recentlyViewed";
import { BOOK_SECTION_RESPONSIVE_CAROUSEL } from "@utils/constant";
import React from "react";

const RecentlyViewed = () => {
  const { recentlyViewed } = recentlyViewedStore((state: any) => state);

  if (!recentlyViewed || recentlyViewed.length === 0) {
    return null;
  }
  return (
    // recentlyViewed &&
    // recentlyViewed.length !== 0 && (
      <div>
        <DataSectionCarousel
          id={recentlyViewed?.map((data: any) => data.id).toString()}
          subHeading={recentlyViewed.map(
            (data: any) => data.product_category?.name
          )}
          heading={"Recently Viewed"}
          bookData={recentlyViewed ? recentlyViewed.slice().reverse() : []}
          breakpoints={BOOK_SECTION_RESPONSIVE_CAROUSEL}
          isCheckout
        >
          {(book: ProductData) => (
            <BookCard
              bookTitle={book.name!}
              mrp_price={book.mrp_price!}
              selling_price={book.selling_price!}
              book={book}
              slug={book.slug!}
              id={book.id}
              rating={Number(book.average_rating!) || 0}
            />
          )}
        </DataSectionCarousel>
      </div>
    )
  // );
};

export default RecentlyViewed;
