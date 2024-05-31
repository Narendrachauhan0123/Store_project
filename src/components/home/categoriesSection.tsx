"use client";

import { CATEGORY_RESPONSIVE_CAROUSEL } from "@utils/constant";
import ImageCard from "@components/cards/imageCard";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import { Upsc } from "@Image/index";
import { CategoryData } from "@interfaces/index";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import FALLBACK_IMAGE from "@utils/fallbackImage";

interface IData {
  categories: CategoryData[];
}

export default function CategoriesSection({ categories }: IData) {
  const router = useRouter();
  useEffect(() => {
    // window.location.reload()
    router.refresh();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);
  // console.log(categories);

  return (
    <>
      <div>
        <DataSectionCarousel
          id={categories?.map((data: any) => data.id).toString()}
          heading={"Browse by Categories "}
          bookData={categories}
          breakpoints={CATEGORY_RESPONSIVE_CAROUSEL}
          isCheckout
        >
          {(book: CategoryData) => (
            <ImageCard
              // image={book.image}
              image={FALLBACK_IMAGE}
              title={book.name}
              slug={book.slug}
            />
          )}
        </DataSectionCarousel>
      </div>
    </>
  );
}
