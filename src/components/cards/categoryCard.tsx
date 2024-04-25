import Image from "next/image";
import React from "react";

interface IImage {
  title?: string;
  image: string;
  width?: string;
  height?: string;
}

const CategoryCard = ({ image, title, height, width }: IImage) => {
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
          className={` grid justify-items-center items-center rounded-2xl bg-[#F8F8F8] `}
        >
          <Image className={`${width}  ${height}`} src={image} alt="Book" height={0} width={0} />

          {/* <Image src={props.image!} alt="Book" width={350} height={350} style={{objectFit:"cover"}}  /> */}
        </div>
      )}
    </div>
  );
};

export default CategoryCard;
