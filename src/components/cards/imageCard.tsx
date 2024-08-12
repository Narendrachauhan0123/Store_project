import Image from "next/image";
import Link from "next/link";
import React from "react";

interface IImage {
  title?: string;
  image: string;
  width?: string;
  height?: string;
  className?: string;
  slug: string
}

const ImageCard = ({ image, title="KGS Books", height, width, className, slug }: IImage) => {
  return (
    <div>
      {title ? (
        <div className="w-full h-full">
          <Link href={slug=="all-books" ?`/shop` : `/shop?categories=${slug}&sort_by=newest`}>
            <div className="flex justify-center ">
              <Image
                src={image}
                alt={title}
                referrerPolicy="no-referrer"
                width={0}
                height={0}
                className="w-full  min-h-[6rem] max-h-[6rem] md:min-h-[7rem] md:max-h-[7rem] lg:min-h-[9rem] lg:max-h-[9rem] object-contain"
                loading="lazy"
              />
            </div>
            <div className="text-center bg-white mt-6">
              <p className="font-medium text-xs md:text-sm lg:text-base">{title}</p>
            </div>
          </Link>
        </div>
      ) : (
        <div className={`rounder ${className} w-1/2`}>
          <Image
            className={`${width} ${height}  `}
            referrerPolicy="no-referrer"
            src={image}
            alt={title}
            height={0}
            width={0}
          />
        </div>
      )}
    </div>
  );
};

export default ImageCard;
