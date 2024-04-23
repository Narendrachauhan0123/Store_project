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
import Image from "next/image";

type TProp = {
  id?: string;
  heading?: string;
  slug?: string;
  subHeading?: any;
  bookData?: ProductData[];
  styleClass?: string;
  unerlineImage?: boolean;
  headingStyle?: string;
  children:any
};

const DataSectionCarousel = ({
  id,
  bookData,
  heading,
  subHeading,
  slug = "/",
  styleClass = "w-full mt-7 ",
  children,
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
      <div className=" flex justify-between items-center py-1 ">
        <h1 className={`text-2xl font-bold text-[#3D2F2F]  ${headingStyle}`}>
          {heading}
        </h1>
        <div className="flex mr-2 justify-between items-center gap-1">
          <div onClick={goPrev} >
            <PrevArrow className="fill-transparent hover:fill-[#C6BDFF]	" />
          </div>
          <div onClick={goNext} >
            <NextArrow className="fill-transparent hover:fill-[#C6BDFF]	" />
          </div>
        </div>

      </div>

      <div className="mt-5 md:mt-8 flex w-10/12 mx-auto">
        <Swiper
          onSwiper={(swiper: any) => (swiperRef.current = swiper)}
          slidesPerView={2}
          breakpoints={{
            576: {
              slidesPerView: 2,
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
              slidesPerView: 3,
              spaceBetween: 35,
            },
            1401: {
              slidesPerView: 3,
              spaceBetween: 40,
            },
            1601: {
              slidesPerView: 4,
              spaceBetween: 50,
            },
            1800: {
              slidesPerView: 4,
              spaceBetween: 50,
            },
          }}
          spaceBetween={10}
          freeMode={true}
          modules={[FreeMode, Pagination]}
          className="mySwiper w-full"
          style={{ paddingBottom: 25 }}
        >
          {bookData && (
            bookData?.map((book) => (
              <div key={book.id}>
                <SwiperSlide>
                  <Link href={`/${book.slug}/product-detail?id=${book.id}`}>
                    <div>
                      {/* <CustomCard
                        type="book"
                        subTitle={subHeading}
                        book={book}
                        backgroundColor="bg-white"
                        borderStyles={{
                          className: "border  md:rounded-xl rounded-3xl ",
                        }}
                        className="box-shadow"
                      /> */}
                      {children}
                    </div>
                  </Link>
                </SwiperSlide>
              </div>
            ))
          ) }
        </Swiper>
       
      </div>
      <Link
        href={slug}
        className="text-md  flex items-center justify-end text-[#2E3192] sm:text-lg font-medium"
      >
        View All
      </Link>
    </div>
  );
};

export default DataSectionCarousel;
