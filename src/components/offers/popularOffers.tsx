import BookCard from "@components/cards/bookCard";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import Image from "next/image";
import React from "react";

const PopularOffers = () => {
  return (
    <div>

    {/* <DataSectionCarousel
      key={section.id}
      id={section.id!.toString()}
      slug={section.slug}
      heading={section.name}
      headingStyle="text-lg md:text-2xl"
      subHeading={section.name}
      bookData={section.products}
      breakpoints={BOOK_SECTION_RESPONSIVE_CAROUSEL}
    >
      {(book: ProductData) => (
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
    </DataSectionCarousel> */}
    </div>
  );
};

export default PopularOffers;
