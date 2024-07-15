"use client";

import { useCategoriesQuery } from "@api/category/get-all-categories";
import { useSectionalProductsQuery } from "@api/product/get-sectional-products";
import { useAllPromotionProductsQuery } from "@api/promotions/get-all-promotions";
import GlobalSection from "@components/globalSection";
import ProductsCarousel from "@components/home/ProductsCarousel";
import CategoriesSection from "@components/home/categoriesSection";
import { CATEGORY_RESPONSIVE_CAROUSEL } from "@utils/constant";
import Image from "next/image";
import Link from "next/link";

export default function HomePageOtherList() {
  const { data: categories } = useCategoriesQuery();
  const { data: sections } = useSectionalProductsQuery();
  const { data: promotions } = useAllPromotionProductsQuery();


  return (
    <>
      {categories && (
        <GlobalSection className="px-3 lg:px-0">
          <CategoriesSection
            categories={categories}
            heading="Browse By Categories"
            breakpoints={CATEGORY_RESPONSIVE_CAROUSEL}
          />
        </GlobalSection>
      )}

      {sections?.slice(0, 2)?.map((section) => (
        <GlobalSection className="px-3 lg:px-0" key={section.id}>
          <ProductsCarousel section={section} type="sections" />
        </GlobalSection>
      ))}

      {promotions?.length!==0 && (
        <GlobalSection className="px-3 lg:px-0 my-10">
          <div className="grid grid-cols-3 gap-4 md:gap-8 lg:gap-12">
            {promotions
              ?.filter((data: any) => data.type == 0)
              ?.map((image: any, index: number) => (
                <Link href={`/promotions/${image.slug}`} key={index}>
                  <Image
                    src={image.image}
                    alt="promotion-image"
                    width={0}
                    height={0}
                    className="w-full"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </Link>
              ))}
          </div>
        </GlobalSection>
      )}

      {sections?.slice(2)?.map((section) => (
        <GlobalSection className="px-3" key={section.id}>
          <ProductsCarousel section={section} type="sections" />
        </GlobalSection>
      ))}
    </>
  );
}
