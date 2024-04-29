"use client";

import React, { useState } from "react";
import { BookImage, BookImage1 } from "@Image/index";
import Image from "next/image";

interface IProps {
  className?: string;
}

const MultipleItems = ({ className }: IProps) => {
  const data = [
    { image: BookImage1 },
    { image: BookImage },
    { image: BookImage1 },
  ];

  const [selectedImage, setSelectedImage] = useState(data[0]?.image);

  const handleCardImage = (image: string) => {
    setSelectedImage(image);
  };

  return (
    <div className="h-full flex flex-row gap-6  w-full">
      <div className=" flex flex-col gap-3 w-1/3">
        {data.map((book, index) => (
          <div
            key={index}
            onClick={() => handleCardImage(book.image)}
            className="bg-[#EDEDED] py-6 h-full"
          >
            <div className="rounded w-1/2 flex items-center justify-center align-middle mx-auto cursor-pointer">
              <Image
                className="w-full "
                src={book.image}
                alt="Book"
                height={0}
                width={0}
              />
            </div>
          </div>
        ))}
      </div>

      <div className=" h-full bg-blue-200 w-2/3">
        <div className="h-full bg-[#EDEDED] rounded ">
          <Image
            className="w-full h-full p-10"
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
