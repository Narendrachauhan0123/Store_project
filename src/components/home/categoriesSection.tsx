"use client";
import { CATEGORY_RESPONSIVE_CAROUSEL } from "@utils/constant";
import CategoryCard from "@components/cards/categoryCard";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import { Upsc } from "@Image/index";

export default function CategoriesSection({ categories }: any) {
  console.log(categories);

  return (
    <>
      <div>
        <DataSectionCarousel
          id={categories.id!}
          heading={"Browse by Categories "}
          bookData={categories}
          breakpoints={CATEGORY_RESPONSIVE_CAROUSEL}
        >
          {(book) => <CategoryCard image={Upsc} title={book.name} />}
        </DataSectionCarousel>
      </div>
    </>
  );
}
