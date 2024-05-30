"use client";

import BookCard from "@components/cards/bookCard";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import {
  PopularProduct,
} from "@interfaces/index";
import { BOOK_SECTION_RESPONSIVE_CAROUSEL } from "@utils/constant";
import FALLBACK_IMAGE from "@utils/fallbackImage";

interface IProducts {
  popularProducts: PopularProduct[];
  wishlistData: PopularProduct[];
}

export default function PopularSection({
    popularProducts,
  wishlistData,
}: IProducts) {

  // console.log(wishlistData)
  return (
    <div>
      <DataSectionCarousel
        id={popularProducts?.map((data: any) => data.id).toString()}
        subHeading={popularProducts.map(
          (data: any) => data.product_category?.name
        )}
        heading={"Popular Books"}
        bookData={popularProducts}
        breakpoints={BOOK_SECTION_RESPONSIVE_CAROUSEL}
        slug="popular-products"
      >
        {(book: PopularProduct) => (
          <BookCard
            bookTitle={book.name!}
            mrp_price={book.mrp_price!}
            selling_price={book.price!}
            book={book}
            slug={book.slug!}
            id={book.id}
            // rating={Number(book.review_average!) || 0}
            // apiData={wishlistData}
            // image={book.cover}
            image={FALLBACK_IMAGE}
          />
        )}
      </DataSectionCarousel>
    </div>
  );
}
