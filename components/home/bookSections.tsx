"use client";

import BookCard from "components/cards/bookCard";
import DataSectionCarousel from "./dataSectionCarousel";

export default function BookSections({ categoryProducts }: any) {
  console.log(categoryProducts);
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
                  {(book) => (
                    <BookCard
                      bookSubtitle={section.name}
                      bookTitle={book.name}
                      mrp_price={book.mrp_price}
                      selling_price={book.selling_price}
                      data={book}
                    />
                  )}
                </DataSectionCarousel>
              );
            })}
      </div>
    </>
  );
}
