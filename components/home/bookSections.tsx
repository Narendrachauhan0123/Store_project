"use client";

import BookCard from "components/cards/bookCard";
import DataSectionCarousel from "./dataSectionCarousel";

export default function BookSections({ categoryProducts }: any) {
  return (
    <>
      <div>
        {categoryProducts &&
          categoryProducts
            .filter((section: any) => section.products.length > 0)
            .map((section: any, index: any) => {
              return (
                <DataSectionCarousel
                  unerlineImage
                  key={section.id}
                  id={section.id!.toString()}
                  slug={section.slug}
                  heading={"Popular " + section.name}
                  subHeading={section.name}
                  bookData={section.products}
                >
                  <BookCard
                    bookSubtitle="UPSC"
                    bookTitle="UPSC"
                    mrp_price="66"
                    selling_price="67"
                  />
                </DataSectionCarousel>
              );
            })}
      </div>
    </>
  );
}
