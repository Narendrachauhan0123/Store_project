"use client";

import React, { useState } from "react";
import Image from "next/image";
import FALLBACK_IMAGE from "@utils/fallbackImage"
import { IProduct } from "@interfaces/Product";

interface IProps {
  images?: Array<string>;
  cover?: string;
}

const MultipleItems = ({ images, cover }: IProps) => {
  const [selectedImage, setSelectedImage] = useState(cover || images?.[0] || FALLBACK_IMAGE)

  const handleCardImage = (image: string) => {
    setSelectedImage(image);
  };

  return (
    <div className="flex flex-row gap-6  w-full" style={{height:"87%"}}>
      <div className="flex flex-col gap-2 w-1/5 overflow-scroll">
        {images?.map((image,index) =>
          <div
            onClick={() => handleCardImage(image)}
            className="bg-[#EDEDED] p-5 cursor-pointer"
            key={index}
          >
            <div className="rounded flex items-center justify-center align-middle mx-auto">
              <Image
                className="w-full "
                referrerPolicy="no-referrer"
                src={image}
                loading="lazy"
                alt="Book"
                height={0}
                width={0}
              />
            </div>
          </div>
        )}
      </div>

      <div className="w-2/3">
        <div className="bg-[#EDEDED] rounded ">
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
