"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import FALLBACK_IMAGE from "@utils/fallbackImage";
import { IProduct } from "@interfaces/Product";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Pagination } from "swiper/modules";
import { Swiper as SwiperClass } from "swiper";
import { DownCircleOutlined, UpCircleOutlined } from "@ant-design/icons";
import { MULTI_IMAGE_RESPONSIVE_CAROUSEL } from "@utils/constant";
import {
  DownArrow,
  DownIcon,
  MultiImagePrevArrow,
  UpArrow,
} from "@Icons/index";

interface IProps {
  images?: Array<string>;
  cover?: string;
}

const MultipleItems = ({ images, cover }: IProps) => {
  const [selectedImage, setSelectedImage] = useState(
   images?.[0] || FALLBACK_IMAGE
  );

  const handleCardImage = (image: string) => {
    setSelectedImage(image);
  };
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
    <div className="  h-fit md:h-full flex flex-col-reverse md:!grid md:grid-cols-[20%_75%] md:gap-2 lg:gap-4 ">
      {/* <div
        className={`mt-5 md:mt-0 flex flex-row md:flex-col gap-2 md:w-full md:overflow-y-scroll mostly-customized-scrollbar md:h-[55vh] lg:h-[65vh]`}
      > */}
      <div
        className={`mt-5 md:mt-0  md:h-[55vh] lg:h-[65vh] sm:flex flex-col items-center hidden `}
      >
        {(window.innerWidth > 1440 ? images?.length! > 3 : images?.length! > 4) &&   (
          <div
            onClick={goPrev}
            className=" cursor-pointer w-7 md:w-10 flex items-center justify-center flex-shrink-0  "
            style={{ height: "5%" }}
          >
            <UpArrow />
          </div>
        )}
        <Swiper
          onSwiper={(swiper: any) => (swiperRef.current = swiper)}
          slidesPerView={3}
          direction="vertical"
          breakpoints={MULTI_IMAGE_RESPONSIVE_CAROUSEL}
          spaceBetween={10}
          freeMode={true}
          modules={[FreeMode, Pagination]}
          className="mySwiper w-full "
          style={{ paddingBottom: 25, height: "90%" }}
        >
          {images &&
            images.slice(0,4)?.map((image: any, index: number) => (
              <div key={index}>
                <SwiperSlide>
                  <div
                    onMouseEnter={() => handleCardImage(image)}
                    className={`bg-[#EDEDED] p-3 cursor-pointer rounded flex items-center justify-center align-middle mx-auto ${image === selectedImage ? "   border-2 border-[#2E3192] carousel-image-shadow" : ""}`}
                  >
                    <Image
                      className="w-full "
                      referrerPolicy="no-referrer"
                      src={image}
                      alt="Book"
                      height={0}
                      width={0}
                      priority
                    />
                  </div>
                </SwiperSlide>
              </div>
            ))}
        </Swiper>
        {(window.innerWidth > 1440 ? images?.length! > 3 : images?.length! > 4) &&  (
          <div
            onClick={goNext}
            className=" cursor-pointer w-7 md:w-10 mx-auto flex-shrink-0 flex items-center justify-center"
            style={{ height: "5%" }}
          >
            <DownIcon height={20} width={20} />
          </div>
        )}
      </div>
      <div className="sm:hidden flex flex-row">
        {images &&
          images?.map((image: any, index: number) => (
            <div key={index}>
              <div
                onClick={() => handleCardImage(image)}
                className="cursor-pointer rounded flex items-center justify-center align-middle mx-1 mt-5"
              >
                <Image
                  className="w-full max-w-[4rem]"
                  referrerPolicy="no-referrer"
                  src={image}
                  loading="lazy"
                  alt="Book"
                  height={0}
                  width={0}
                />
              </div>
            </div>
          ))}
      </div>
      <div className="">
        <div className="bg-[#EDEDED] rounded h-full  ">
          <Image
            className="w-full h-full p-10"
            referrerPolicy="no-referrer"
            src={selectedImage!}
            alt="Book"
            height={0}
            width={0}
            priority
          />
        </div>
      </div>
    </div>
  );
};

export default MultipleItems;
