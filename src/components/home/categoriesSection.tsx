"use client";

import { CATEGORY_RESPONSIVE_CAROUSEL } from "@utils/constant";
import ImageCard from "@components/cards/imageCard";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import FALLBACK_IMAGE from "@utils/fallbackImage";
import { ICategory } from "@interfaces/index";

interface IProps {
  categories: ICategory[];
}

export default function CategoriesSection({ categories }: IProps) {
  const router = useRouter();

  useEffect(() => {
    router.refresh();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return (
    <div>
      <DataSectionCarousel
        id={categories?.map((data: any) => data.id).toString()}
        heading={"Browse by Categories "}
        bookData={categories}
        breakpoints={CATEGORY_RESPONSIVE_CAROUSEL}
        isCheckout
      >
        {(book) => (
          <ImageCard
            image={FALLBACK_IMAGE}
            title={book.name}
            slug={book.slug}
          />
        )}
      </DataSectionCarousel>
    </div>
  );
}
