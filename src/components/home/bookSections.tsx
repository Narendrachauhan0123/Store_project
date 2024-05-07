"use client";

import BookCard from "@components/cards/bookCard";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import { ProductCategoryData, ProductData } from "@interfaces/index";
import { BOOK_SECTION_RESPONSIVE_CAROUSEL } from "@utils/constant";

interface IProducts{
  categoryProducts: ProductCategoryData[]
}

export default function BookSections({ categoryProducts }: IProducts  ) {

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
                  {(book : ProductData) => (
                    <BookCard
                      bookTitle={book.name!}
                      mrp_price={book.mrp_price!}
                      selling_price={book.selling_price!}
                      book={book}
                      slug={book.slug!}
                      id={book.id}
                      rating={Number(book.average_rating!)}
                    />
                  )}
                </DataSectionCarousel>
              );
            })}
      </div>
    </>
  );
}
