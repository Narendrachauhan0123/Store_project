"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import FALLBACK_IMAGE from "@utils/fallbackImage";
import { IProduct } from "@interfaces/Product";

interface IProps {
  images?: Array<string>;
  cover?: string;
}

const MultipleItems = ({ images, cover }: IProps) => {
  const [selectedImage, setSelectedImage] = useState(
    cover || images?.[0] || FALLBACK_IMAGE
  );

  const handleCardImage = (image: string) => {
    setSelectedImage(image);
  };

  return (
    <div className="  h-fit md:h-full flex flex-col-reverse md:!grid md:grid-cols-[20%_75%] md:gap-2 lg:gap-4 ">
      <div className={`mt-5 md:mt-0 flex flex-row md:flex-col gap-2 md:w-full md:overflow-y-scroll mostly-customized-scrollbar md:h-[55vh] lg:h-[65vh]`} >
        {images?.map((image, index) => (
          <div
            onClick={() => handleCardImage(image)}
            className="bg-[#EDEDED] p-2 md:p-5 cursor-pointer "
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
          />
        </div>
      </div>
    </div>
  );
};

export default MultipleItems;
