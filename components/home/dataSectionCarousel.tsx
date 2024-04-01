"use client";

import React, { useRef } from "react";
import ViewArrow from "components/icons/viewArrow";
import PrevArrow from "components/icons/navigation-arrow/prevArrow";
import NextArrow from "components/icons/navigation-arrow/nextArrow";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import { FreeMode, Pagination } from "swiper/modules";
import { Swiper as SwiperClass } from "swiper";
import CustomCard from "components/CustomCard";
import { ProductData } from "interfaces";
import ShimmerComponent from "components/shimmerComponent";

type TProp = {
  id?: string;
  heading?: string;
  slug?: string;
  subHeading?: any;
  bookData?: ProductData[];
  styleClass?: string;
  unerlineImage?: boolean;
  headingStyle?: string;
};

const DataSectionCarousel = ({
  id,
  bookData,
  heading,
  subHeading,
  slug = "/",
  styleClass = "w-full mt-7 ",
  unerlineImage,
  headingStyle,
}: TProp) => {
  const swiperRef = useRef<SwiperClass | null>(null);

  const goNext = () => {
    if (swiperRef.current && swiperRef.current.slideNext) {
      if (swiperRef.current.isEnd) {
        swiperRef.current.slideTo(0);
      } else {
        swiperRef.current.slideNext();
      }
    }
  };

  const goPrev = () => {
    if (swiperRef.current && swiperRef.current.slidePrev) {
      if (swiperRef.current.isBeginning) {
        swiperRef.current.slideTo(swiperRef.current.slides.length - 1);
      } else {
        swiperRef.current.slidePrev();
      }
    }
  };

  return (
    <div className={styleClass}>
      <div className="mx-7 flex justify-between sm:mx-0 ">
        <h1 className={`mt-5 md:mt-8 font-bold   ${headingStyle}`}>
          {heading}
          {unerlineImage && <img src="/images/underline.png" />}
        </h1>
      </div>

      <div className="mt-5 md:mt-8 flex ">
        <div
          className="mr-4 flex cursor-pointer  items-center "
          onClick={goPrev}
        >
          <PrevArrow className="h-4 w-4 md:h-6 md:w-6" />
        </div>

        <Swiper
          onSwiper={(swiper: any) => (swiperRef.current = swiper)}
          slidesPerView={2.5}
          breakpoints={{
            576: {
              slidesPerView: 1.75,
              spaceBetween: 10,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            992: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
            1200: {
              slidesPerView: 3.5,
              spaceBetween: 35,
            },
            1401: {
              slidesPerView: 3.5,
              spaceBetween: 40,
            },
            1601: {
              slidesPerView: 4,
              spaceBetween: 50,
            },
            1800: {
              slidesPerView: 4.5,
              spaceBetween: 50,
            },
          }}
          spaceBetween={10}
          freeMode={true}
          pagination={{
            clickable: true,
          }}
          modules={[FreeMode, Pagination]}
          className="mySwiper  w-full"
          style={{ paddingBottom: 25 }}
        >
          {bookData ? (
            bookData?.map((book) => (
              <div key={book.id}>
                <SwiperSlide>
                  <Link href={`${book.slug}/product-detail?id=${book.id}`}>
                    <div>
                      <CustomCard
                        type="book"
                        subTitle={subHeading}
                        book={book}
                        backgroundColor="bg-white"
                        borderStyles={{
                          className: "border  md:rounded-xl rounded-3xl ",
                        }}
                        // className="hover-shadow"
                      />
                    </div>
                  </Link>
                </SwiperSlide>
              </div>
            ))
          ) : (
            <ShimmerComponent type="book" />
          )}
        </Swiper>
        <div className="ml-4 flex cursor-pointer items-center" onClick={goNext}>
          <NextArrow className="h-4 w-4 md:h-6 md:w-6" />
        </div>
      </div>
      <Link
        href={slug}
        className="text-md  flex items-center justify-end text-indigo-800 sm:text-lg"
      >
        View All <ViewArrow />{" "}
      </Link>
    </div>
  );
};

export default DataSectionCarousel;
