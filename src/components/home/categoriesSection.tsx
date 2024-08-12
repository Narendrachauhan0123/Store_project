"use client";

import React, { memo, useRef } from "react";
import { PrevArrow, NextArrow } from "@Icons/index";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Pagination } from "swiper/modules";
import { Swiper as SwiperClass } from "swiper";
import { ICategory } from "@interfaces/index";
import ImageCard from "@components/cards/imageCard";
import ShimmerComponent from "@components/shimmerComponent";
import Link from "next/link";

type IProps = {
  heading?: string;
  subHeading?: any;
  categories?: ICategory[];
  styleClass?: string;
  breakpoints?: any;
  headingStyle?: string;
  childrenStyles?: string;
};

const CategoriesSection: React.FC<IProps> = ({
  categories,
  heading,
  breakpoints,
  styleClass = "w-full mt-7 ",
  headingStyle,
  childrenStyles,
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
    <div className={styleClass}>
      <div className=" flex justify-between items-center py-1 ">
        <h2 className={`text-2xl font-bold text-[#3D2F2F]  ${headingStyle}`}>
          {heading}
        </h2>
        <div className="flex  justify-between items-center gap-2 md:gap-4">
          <div onClick={goPrev} className="cursor-pointer w-7 md:w-10">
            <PrevArrow className="fill-transparent hover:fill-[#C6BDFF]	" />
          </div>
          <div onClick={goNext} className="cursor-pointer w-7 md:w-10">
            <NextArrow className="fill-transparent hover:fill-[#C6BDFF]	" />
          </div>
        </div>
      </div>

      <div className={` mt-5 md:mt-8 flex w-full  ${childrenStyles}`}>
        <Swiper
          onSwiper={(swiper: any) => (swiperRef.current = swiper)}
          slidesPerView={12}
          breakpoints={breakpoints}
          spaceBetween={15}
          freeMode={true}
          modules={[FreeMode, Pagination]}
          className="mySwiper w-full"
          style={{ paddingBottom: 15 }}
        >
          {categories &&
            categories?.map((cat) => (
              <div key={cat.id}>
                <SwiperSlide>
                  <div className="cursor-pointer">
                    {categories !== undefined ? (
                      <ImageCard
                        image={cat.image}
                        title={cat.name}
                        slug={cat.slug}
                      />
                    ) : (
                      <ShimmerComponent type="circle" />
                    )}
                  </div>
                </SwiperSlide>
              </div>
            ))}
        </Swiper>
      </div>

      <div className="!w-full flex items-end justify-end  ">
        <Link
          href={"/categories"}
          className="text-md w-fit text-[#2E3192] sm:text-lg font-medium "
        >
          View All
        </Link>
      </div>
    </div>
  );
};

export default memo(CategoriesSection);
