"use client";

import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import PrevArrow from "components/icons/navigation-arrow/prevArrow";
import NextArrow from "components/icons/navigation-arrow/nextArrow";
import RoundPrev from "components/icons/navigation-arrow/roundPrev";
import RoundNext from "components/icons/navigation-arrow/roundNext";
import MultiImagePrevArrow from "components/icons/navigation-arrow/multiImagePrevArrow";
import MultiImageNextArrow from "components/icons/navigation-arrow/multiImageNextArrow";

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
      {rightArrow === "white" && (
        <div className="absolute top-0 right-8 md:right-10">
          <RoundNext className="h-3 w-3 md:h-5 md:w-5" />
        </div>
      )}

      {rightArrow === "grey" && (
        <div className="absolute top-0 right-4 md:right-[.65rem] lg:right-2 xl:right-0">
          <NextArrow className="h-4 w-4 md:h-5 md:w-5 lg:h-6 lg:w-6" />
        </div>
      )}

      {rightArrow === "black" && (
        <div className="absolute top-0 right-2">
          <MultiImageNextArrow />
        </div>
      )}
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
      {leftArrow === "white" && (
        <div className="absolute top-0 left-8 md:left-10">
          <RoundPrev className="h-3 w-3 md:h-5 md:w-5" />
        </div>
      )}

      {leftArrow === "grey" && (
        <div className="absolute top-0 left-4 md:left-[.65rem] lg:left-2 xl:left-0">
          <PrevArrow className="h-4 w-4 md:h-5 md:w-5 lg:h-6 lg:w-6" />
        </div>
      )}

      {leftArrow === "black" && (
        <div className="absolute top-0 left-[.65rem] lg:left-2 xl:left-1">
          <MultiImagePrevArrow />
        </div>
      )}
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
      ></div>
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
