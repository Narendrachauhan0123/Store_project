import Image from "next/image";
import React from "react";

interface IImage {
  title?: string;
  image: string;
  width?: string;
  height?: string;
  className?:string
}

const ImageCard = ({ image, title, height, width, className }: IImage) => {
  return (
    <div>
      {title ? (
        <div className="w-full h-full">
          <div className="flex justify-center ">
            <Image src={image} alt="category logo" width={0} height={0} className="w-full"  />
          </div>
          <div className="text-center bg-white mt-6">
            <p className="font-medium text-base">{title}</p>
          </div>
        </div>
      ) : (
        <div
          className={`  rounder  ${className} w-1/2`}

        >
          <Image className={`${width} ${height}  `} src={image} alt="Book" height={0} width={0} />
        </div>
      )}
    </div>
  );
};

export default ImageCard;
