"use client";

import { CATEGORY_RESPONSIVE_CAROUSEL } from "@utils/constant";
import ImageCard from "@components/cards/imageCard";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import { Upsc } from "@Image/index";
import { CategoryData } from "@interfaces/index";

interface IData{
  categories:CategoryData[]
}

export default function CategoriesSection({ categories }: IData) {
  // console.log(categories);

  return (
    <>
      <div >
        <DataSectionCarousel
          id={categories?.map((data: any) => data.id).toString()}
          heading={"Browse by Categories "}
          bookData={categories}
          breakpoints={CATEGORY_RESPONSIVE_CAROUSEL}
        >
          {(book:CategoryData) => <ImageCard image={Upsc} title={book.name} slug={book.slug} />}
        </DataSectionCarousel>
      </div>
    </>
  );
}
