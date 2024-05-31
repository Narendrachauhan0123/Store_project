"use client";

import React, { useState } from "react";
import { BookImage, BookImage1 } from "@Image/index";
import Image from "next/image";
import { ProductDetail } from "@interfaces/index";
import FALLBACK_IMAGE from "@utils/fallbackImage"

interface IData {
  data: ProductDetail;
}

const MultipleItems = ({ data }: IData) => {
 
  // const [selectedImage, setSelectedImage] = useState(data?.images[0]);
  const [selectedImage, setSelectedImage] = useState(FALLBACK_IMAGE)

  const handleCardImage = (image: string) => {
    setSelectedImage(image);
  };

  return (
    <div className="h-full flex flex-row gap-6  w-full">
      <div className=" flex flex-col gap-3 w-1/3">
        {/* {data.images.slice(0,3).map((book, index) => ( */}
          <div
            // key={index}
            // onClick={() => handleCardImage(book)}
            onClick={() => handleCardImage(FALLBACK_IMAGE)}
            className="bg-[#EDEDED] py-8 xl:py-6 h-full"
          >
            <div className="rounded w-1/2 flex items-center justify-center align-middle mx-auto cursor-pointer">
              <Image
                className="w-full "
                referrerPolicy="no-referrer"
                src={FALLBACK_IMAGE}
                alt="Book"
                height={0}
                width={0}
              />
            </div>
          </div>
        {/* ))} */}
      </div>

      <div className="   w-2/3">
        <div className="!h-full bg-[#EDEDED] rounded ">
          <Image
            className="w-full h-full p-10"
            referrerPolicy="no-referrer"
            src={selectedImage!}
            alt="Book"
            height={0}
            width={0}
          />
        </div>
      </div>
    </div>
  );
};

export default MultipleItems;
