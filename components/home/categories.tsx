"use client";

import CustomCard from "components/CustomCard";
import Empty from "components/Empty";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CATEGORY_RESPONSIVE_CAROUSEL } from "utils/constant";
import Carousel from "./carousel";
import GlobalCarousel from "components/globalCarousel";

export default function CategoriesSection({ categories }: any) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, [categories]);

  return (
    <>
    
        <div className="flex justify-center ">
          {/* <Carousel
              numberOfItems={6}
              numberItemScroll={6}
              leftArrow="grey"
              rightArrow="grey"
              responsive={CATEGORY_RESPONSIVE_CAROUSEL}
              multiImage
            >
              {categories?.map((book: any, index: any) => (
                <Link
                  className=" px-4"
                  key={index}
                  href={`${book.slug?.toLowerCase().replace(" ", "-")}`}
                >
                  <CustomCard
                    type="image"
                    image="images/book-type/upsc.png"
                    title={book.name}
                  />
                </Link>
              ))}
            </Carousel> */}

          {/* <GlobalCarousel
            numberOfItems={6}
            numberItemScroll={6}
            
            responsive={CATEGORY_RESPONSIVE_CAROUSEL}
          >
            {categories?.map((book: any, index: any) => (
              <Link
                className=" px-4"
                key={index}
                href={`${book.slug?.toLowerCase().replace(" ", "-")}`}
              >
                <CustomCard
                  type="image"
                  image="images/book-type/upsc.png"
                  title={book.name}
                />
              </Link>
            ))}
          </GlobalCarousel> */}
        </div>
      
    </>
  );
}
