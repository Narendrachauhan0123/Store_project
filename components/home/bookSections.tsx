"use client"

import { useEffect, useState } from "react";
import DataSectionCarousel from "./dataSectionCarousel";
import Loader from "components/loader";

export default function BookSections({ categoryProducts }: any) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, [categoryProducts]);
  return (
    <>
      {isLoading ?
        <Loader />
        :
        <div>
          {categoryProducts && (
            categoryProducts
              .filter((section: any) => section.products.length > 0)
              .map((section: any, index: any) => {
                return (
                  <DataSectionCarousel
                    unerlineImage
                    key={section.id}
                    id={section.id!.toString()}
                    slug={section.slug}
                    heading={"Popular " + section.name}
                    subHeading={section.name}
                    bookData={section.products}
                    headingStyle="text-sm sm:text-2xl font-semibold text-[#2F2E41]"
                  />
                )
              })
          )}
        </div>
      }
    </>
  )
}
