"use client";

import { CATEGORY_RESPONSIVE_CAROUSEL } from "@utils/constant";
import ImageCard from "@components/cards/imageCard";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import { Upsc } from "@Image/index";
import { CategoryData } from "@interfaces/index";
import { useEffect } from "react";

interface IData{
  categories:CategoryData[]
}

export default function CategoriesSection({ categories }: IData) {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);
  // console.log(categories);

  return (
    <>
      <div >
        <DataSectionCarousel
          id={categories?.map((data: any) => data.id).toString()}
          heading={"Browse by Categories "}
          bookData={categories}
          breakpoints={CATEGORY_RESPONSIVE_CAROUSEL}
          isCheckout
        >
          {(book:CategoryData) => <ImageCard image={Upsc} title={book.name} slug={book.slug} />}
        </DataSectionCarousel>
      </div>
    </>
  );
}
