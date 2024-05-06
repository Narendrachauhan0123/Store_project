"use client";

import BookCard from "@components/cards/bookCard";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import { BOOK_SECTION_RESPONSIVE_CAROUSEL } from "@utils/constant";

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
                  key={section.id}
                  id={section.id!.toString()}
                  slug={section.slug}
                  heading={"Popular " + section.name}
                  headingStyle="text-lg md:text-2xl"
                  subHeading={section.name}
                  bookData={section.products}
                  breakpoints={BOOK_SECTION_RESPONSIVE_CAROUSEL}
                >
                  {(book) => (
                    <BookCard
                      bookTitle={book.name}
                      mrp_price={book.mrp_price}
                      selling_price={book.selling_price}
                      book={book}
                      slug={book.slug}
                      id={book.id}
                    />
                  )}
                </DataSectionCarousel>
              );
            })}
      </div>
    </>
  );
}
