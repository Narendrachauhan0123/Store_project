"use client";

import React, { memo, useRef } from "react";
import { PrevArrow, NextArrow } from "@Icons/index";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Pagination } from "swiper/modules";
import { Swiper as SwiperClass } from "swiper";
import { IProduct } from "@interfaces/Product";
import ShimmerComponent from "@components/shimmerComponent";

type IProps = {
  heading?: string;
  slug?: string;
  subHeading?: any;
  products?: IProduct[];
  styleClass?: string;
  underlineImage?: boolean;
  breakpoints?: any;
  headingStyle?: string;
  children?: (book?: any) => React.ReactNode;
  childrenStyles?: string;
  isCheckout?: boolean;
};

const DataSectionCarousel: React.FC<IProps> = ({
  products,
  heading,
  breakpoints,
  slug,
  styleClass = "w-full mt-7 ",
  headingStyle,
  children,
  childrenStyles,
  isCheckout,
}) => {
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
    products?.length !== 0 && (
      <div className={styleClass}>
        <div className=" flex justify-between items-center py-1 ">
          <h1 className={`text-2xl font-bold text-[#3D2F2F]  ${headingStyle}`}>
            {heading}
          </h1>
          <div className="flex  justify-between items-center gap-2 md:gap-4">
            <div onClick={goPrev} className="cursor-pointer w-7 md:w-10">
              <PrevArrow className="fill-transparent hover:fill-[#C6BDFF]	" />
            </div>
            <div onClick={goNext} className="cursor-pointer w-7 md:w-10">
              <NextArrow className="fill-transparent hover:fill-[#C6BDFF]	" />
            </div>
          </div>
        </div>

        {products ? (
          <div
            className={`mt-5 md:mt-8 flex w-full  ${childrenStyles}`}
          >
            <Swiper
              onSwiper={(swiper: any) => (swiperRef.current = swiper)}
              slidesPerView={2}
              breakpoints={breakpoints}
              spaceBetween={10}
              freeMode={true}
              modules={[FreeMode, Pagination]}
              className="mySwiper w-full "
              // style={{ paddingBottom: 25 }}
            >
              {products &&
                products?.map((book: any) => (
                  <div key={book.id}>
                    <SwiperSlide>
                      <div className="cursor-pointer">{children!(book)}</div>
                    </SwiperSlide>
                  </div>
                ))}
            </Swiper>
          </div>
        ) : (
          <ShimmerComponent type="banner" />
        )}

        {!isCheckout && (
          <Link
            href={"/products?categories=" + slug}
            className="text-md mt-3 flex items-center justify-end text-[#2E3192] sm:text-lg font-medium"
          >
            View All
          </Link>
        )}
      </div>
    )
  );
};

export default memo(DataSectionCarousel);
