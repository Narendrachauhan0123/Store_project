"use client";

import React from "react";
import Slider from "react-slick";

import {
 
  BannerRightArrow,
  BannerLeftArrow,
} from "@Icons/index";

function SampleNextArrow(props: any) {
  const { className, style, onClick, rightArrow } = props;
  return (
    <div
      className={`z-30  ${className} `}
      style={{
        ...style,
        display: "block",
        background: "transparent",
      }}
      onClick={onClick}
    >
      <div className="absolute top-0 right-8 md:right-12">
        <BannerRightArrow />
      </div>
    </div>
  );
}

function SamplePrevArrow(props: any) {
  const { className, style, onClick, leftArrow } = props;
  return (
    <div
      className={`z-30  ${className} `}
      style={{
        ...style,
        display: "block",
        background: "transparent",
      }}
      onClick={onClick}
    >
      <div className="absolute top-0 left-8 md:left-12">
        <BannerLeftArrow />
      </div>
    </div>
  );
}

interface ICarousel {
  children: React.ReactNode;
  dots?: boolean;
  numberOfItems?: number;
  numberItemScroll?: number;
  className?: string;
  leftArrow?: any;
  rightArrow?: any;
  responsive?: any;
  multiImage?: boolean;
}

export default function Carousel({
  children,
  className,
  dots,
  leftArrow,
  numberItemScroll,
  numberOfItems,
  responsive,
  rightArrow,
  multiImage,
}: ICarousel) {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: numberOfItems,
    slidesToScroll: numberItemScroll,
    nextArrow: <SampleNextArrow rightArrow={rightArrow} />,
    prevArrow: <SamplePrevArrow leftArrow={leftArrow} />,
    customPaging: (dots: number) => (
      <div
        style={{
          backgroundColor: "#D9D9D9",
        }}
        className="mx-0 mt-3 w-2 h-2 rounded-3xl hover"
      />
    ),
    responsive: responsive,
  };
  return (
    <div
      className={`slider-container  ${
        multiImage ? "multi-image-width flex justify-center mx-auto" : "w-full"
      } `}
    >
      <Slider {...settings} className={`h-full w-full  ${className}`}>
        {children}
      </Slider>
    </div>
  );
}
