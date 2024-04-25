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
        <div>
          <div className="flex justify-center">
            <img src={image} />
          </div>
          <div className="text-center bg-white">
            <p className="font-semibold category-text">{title}</p>
          </div>
        </div>
      ) : (
        <div
          className={` grid justify-items-center items-center rounded-2xl bg-[#F8F8F8] `}
        >
          <img className={`${width}  ${height}`} src={image} alt="Book" />
          {/* <Image src={props.image!} alt="Book" width={350} height={350} style={{objectFit:"cover"}}  /> */}
        </div>
      )}
    </div>
  );
};

export default CategoryCard;
