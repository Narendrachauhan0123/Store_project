"use client"

import CustomCard from "components/CustomCard"
import Carousel from "components/home/carousel"
import React, { useState } from "react"
import { BOOK_DETAIL_RESPONSIVE_CAROUSEL } from "utils/constant"

interface IProps {
  className?: string
}

const MultipleItems = ({ className }: IProps) => {
  const data = [
    { image: "/images/book-image.png" },
    { image: "/images/book-image.png" },
    { image: "/images/book-image.png" },
    { image: "/images/book-image.png" },
    { image: "/images/book-image.png" },
    { image: "/images/book-image.png" },
    { image: "/images/book-image.png" },
  ]

  const [selectedImage, setSelectedImage] = useState(data[0]?.image)

  const handleCardImage = (image: string) => {
    setSelectedImage(image)
  }

  return (
    <div className="mx-auto   w-10/12 md:w-11/12  lg:w-11/12 xl:w-11/12 2xl:w-10/12 ">
      <CustomCard
        type="image"
        image={selectedImage}
        styleClass="pt-10 pb-5 w-full"
        width="md:w-8/12 w-6/12 "
        height="full"
      />

      <div className={`mt-5  w-full`}>
        <Carousel numberOfItems={4} numberItemScroll={4} responsive={BOOK_DETAIL_RESPONSIVE_CAROUSEL}>
          {data?.map((item, index) => (
            <div className=" px-5" key={index} onClick={() => handleCardImage(item.image)}>
              <CustomCard
                type="image"
                image={item.image}
                width="w-8/12"
                styleClass="py-3 cursor-pointer"
              />
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  )
}

export default MultipleItems
