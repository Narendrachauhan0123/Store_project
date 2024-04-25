"use client";
import React, { useState } from "react";
import Slider from "react-slick";
import PrevArrow from "../../public/icons/navigation-arrow/prevArrow";
import NextArrow from "../../public/icons/navigation-arrow/nextArrow";

interface ICarouselvalue {
  children: React.ReactNode;
  dots?: boolean;
  numberOfItems?: number;
  numberItemScroll?: number;
  className?: string;
  title?: string;
  subTitle?: string;
  button?: boolean;
  buttonTitle?: string | React.ReactElement;
  sectionClass?: string;
  containerClass?: string;
  buttonClass?: string;
  showUnderline?: boolean;
  onClick?: () => void;
  icon?: any;
  titleClassName?: string;
  link?: string;
  isSticky?: boolean;
  homeButton?: string;
  sliderRef?: any;
  innerCarousel?: string;
  sliderClass?: string;
  responsive?: any;
}
const GlobalCarousel = ({
  children,
  dots,
  numberOfItems,
  numberItemScroll,
  className,
  title,
  subTitle,
  icon,
  showUnderline = true,
  titleClassName,
  button = true,
  isSticky,
  sectionClass,
  buttonClass,
  link,
  buttonTitle: buttontitle,
  homeButton,
  innerCarousel,
  sliderClass,
  responsive,
  onClick,
}: ICarouselvalue) => {
  let sliderRef = React.useRef<Slider>(null);
  const next = () => {
    // @ts-ignore
    sliderRef?.slickNext();
  };
  const previous = () => {
    // @ts-ignore
    sliderRef?.slickPrev();
  };

  const settings = {
    dots: dots,
    infinite: true,
    speed: 500,
    initialSlide: 0,
    slidesToScroll: numberItemScroll,
    responsive: responsive,
    customPaging: (dots: number) => (
      <div
        style={{
          backgroundColor: "#D9D9D9",
        }}
        className="mx-0 w-[0.6rem] h-[0.6rem] rounded-3xl hover"
      ></div>
    ),
  };
  if (numberOfItems) {
    // @ts-ignore
    settings["slidesToShow"] = numberOfItems as number;
  }
  return (
    <div
      className={`${sectionClass} w-full ${
        isSticky ? "" : "overflow-hidden"
      } mt-24`}
    >
      <div className={`mb-2 flex justify-center items-center ${innerCarousel}`}>
        <div className={`w-full flex justify-between max-sm:mb-8`}>
          <h1 className="text-3xl font-bold text-[#3D2F2F]">{title}</h1>
        </div>
        <div className="flex mb-2 mr-2 justify-between items-center gap-5">
          <div onClick={previous}>
            <PrevArrow className="fill-transparent hover:fill-[#C6BDFF]	" />
          </div>
          <div onClick={next}>
            <NextArrow className="fill-transparent hover:fill-[#C6BDFF]	" />
          </div>
        </div>
      </div>
      <div className={`${sliderClass} slider-container`}>
        <Slider
          ref={(slider) => {
            // @ts-ignore
            sliderRef = slider;
          }}
          {...settings}
          className={`h-full w-full ${className}`}
        >
          {children}
        </Slider>
      </div>
      {/* {button == true && (
        <div className={`${buttonClass} flex justify-end w-full `}>
          <Button
            link={link}
            onClick={onClick ? () => onClick!() : undefined}
            title={buttontitle as string}
            className={`button button-default  font-weight-500 font-size-md button-size-lg ${homeButton}`}
          />
        </div>
      )} */}
    </div>
  );
};
export default GlobalCarousel;
