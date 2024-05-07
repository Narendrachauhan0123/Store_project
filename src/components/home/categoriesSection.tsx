"use client";

import { CATEGORY_RESPONSIVE_CAROUSEL } from "@utils/constant";
import ImageCard from "@components/cards/imageCard";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import { Upsc } from "@Image/index";

export default function CategoriesSection({ categories }: any) {
  // console.log(categories);

  return (
    <>
      <div >
        <DataSectionCarousel
          id={categories.id!}
          heading={"Browse by Categories "}
          bookData={categories}
          breakpoints={CATEGORY_RESPONSIVE_CAROUSEL}
        >
          {(book) => <ImageCard image={Upsc} title={book.name} slug={book.slug} />}
        </DataSectionCarousel>
      </div>
    </>
  );
}
