"use client";

import BookCard from "@components/cards/bookCard";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import { IProduct } from "@interfaces/Product";
import recentlyViewedStore from "@store/recentlyViewed";
import { BOOK_SECTION_RESPONSIVE_CAROUSEL } from "@utils/constant";
import React from "react";

const RecentlyViewed = () => {
  const { recentlyViewed } = recentlyViewedStore((state: any) => state);
  if (!recentlyViewed || recentlyViewed.length === 0) {
    return null;
  }

  return (
    <div>
      <DataSectionCarousel
        subHeading={recentlyViewed.map(
          (data: any) => data.product_category?.name
        )}
        heading={"Recently Viewed"}
        products={recentlyViewed ? recentlyViewed.slice().reverse() : []}
        breakpoints={BOOK_SECTION_RESPONSIVE_CAROUSEL}
        isCheckout
      >
        {(book: IProduct) => (
          <BookCard
            bookTitle={book.name!}
            mrp_price={book.mrp_price!}
            selling_price={book.mrp_price!}
            book={book}
            slug={book.slug!}
            id={book.id}
            rating={5}
            image={book.cover!}
          />
        )}
      </DataSectionCarousel>
    </div>
  );
};

export default RecentlyViewed;
