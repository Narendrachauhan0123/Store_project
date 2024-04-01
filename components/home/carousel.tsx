'use client'

import React, { ReactElement, useRef } from "react"
import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import PrevArrow from "components/icons/navigation-arrow/prevArrow"
import NextArrow from "components/icons/navigation-arrow/nextArrow"
import RoundPrev from "components/icons/navigation-arrow/roundPrev"
import RoundNext from "components/icons/navigation-arrow/roundNext"

function SampleNextArrow(props: any) {
  const { className, style, onClick } = props
  return (
    <div
      className={`z-50  ${className}  custom-arrow next`}
      style={{ ...style, display: "block", background: "transparent" }}
      onClick={onClick}
    >
      {props.rightArrow === "white" ? (
        <div className="banner-arrow absolute bottom-2 right-2 sm:right-3">
          <RoundNext className="h-3 w-3 md:h-5 md:w-5" />
        </div>
      ) : (
        <div className="absolute top-0">
          <NextArrow className="h-4 w-4 md:h-6 md:w-6" />
        </div>
      )}
    </div>
  )
}

function SamplePrevArrow(props: any) {
  const { className, style, onClick, leftArrow } = props
  return (
    <div
      className={`z-50  ${className} custom-arrow prev`}
      style={{ ...style, display: "block", background: "transparent" }}
      onClick={onClick}
    >
      {leftArrow === "white" ? (
        <div className="banner-arrow absolute bottom-2 left-4 sm:left-3">
          <RoundPrev className="h-3 w-3 md:h-5 md:w-5" />
        </div>
      ) : (
        <div className="absolute top-0">
          <PrevArrow className="h-4 w-4 md:h-6 md:w-6" />
        </div>
      )}
    </div>
  )
}

interface ICarousel {
  children: React.ReactNode
  dots?: boolean
  numberOfItems?: number
  numberItemScroll?: number
  className?: string
  leftArrow?: any
  rightArrow?: any
  responsive?: any
}

export default function Carousel ({children,className,dots,leftArrow,numberItemScroll,numberOfItems,responsive,rightArrow}:ICarousel) {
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
    responsive:responsive,
  }
  return (
    <div className="slider-container">
      <Slider {...settings} className={`h-full w-full ${className}`}>
         {children}
      </Slider>
    </div>
  )
}


