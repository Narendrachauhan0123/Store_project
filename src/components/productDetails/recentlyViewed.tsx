"use client";

import BookCard from "@components/cards/bookCard";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import recentlyViewedStore from "@store/recentlyViewed";
import { BOOK_SECTION_RESPONSIVE_CAROUSEL } from "@utils/constant";
import React from "react";

const RecentlyViewed = () => {
  const { recentlyViewed } = recentlyViewedStore((state: any) => state);
  return (
    recentlyViewed.length !== 0 && (
      <div>
        <DataSectionCarousel
          id={recentlyViewed?.map((data: any) => data.id).toString()}
          subHeading={recentlyViewed.map(
            (data: any) => data.product_category?.name
          )}
          heading={"Recently Viewed"}
          bookData={recentlyViewed.slice().reverse()}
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
    ) 
  );
};

export default RecentlyViewed;
