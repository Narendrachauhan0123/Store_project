"use client";

import CustomCard from "@components/CustomCard";
import Carousel from "@components/home/carousel";
import React, { useState } from "react";
import { BOOK_DETAIL_RESPONSIVE_CAROUSEL } from "@utils/constant";

interface IProps {
  className?: string;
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
  ];

  const [selectedImage, setSelectedImage] = useState(data[0]?.image);

  const handleCardImage = (image: string) => {
    setSelectedImage(image);
  };

  return (
    <div className="h-full flex flex-col md:gap-0 sm:gap-6 gap-8">
      <div className=" h-3/4">
        <CustomCard
          type="image"
          image={selectedImage}
          styleClass="w-full "
          width="2xl:w-5/12 xl:w-7/12 lg:w-10/12 md:w-11/12 sm:w-6/12 w-7/12"
          height="h-5/6"
        />
      </div>
      <div className=" h-1/4 ">
        <Carousel
          multiImage
          numberOfItems={4}
          numberItemScroll={4}
          responsive={BOOK_DETAIL_RESPONSIVE_CAROUSEL}
          leftArrow="black"
          rightArrow="black"
        >
          {data?.map((item, index) => (
            <div
              className="  px-2"
              key={index}
              onClick={() => handleCardImage(item.image)}
            >
              <CustomCard
                type="image"
                image={item.image}
                width="w-4/12 md:w-6/12 lg:w-8/12"
                styleClass="py-3 cursor-pointer"
              />
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  );
};

export default MultipleItems;
