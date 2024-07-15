import React from "react";

interface ICard {
  icon?: any;
  title: string;
  content?: string;
  width?: string;
  className?:string
}

const StaticDataCard = ({ content, title, icon, width,  className}: ICard) => {
  return (
    <div className={`rounded-lg bg-[#F8F8F8] ${className}`}>
      <div className={`${width} py-3 md:py-8 text-center mx-auto`}>
        <div className="flex justify-center w-1/4 md:w-1/4 mx-auto lg:w-full">{icon}</div>
        <h2 className="md:my-3 text-[#2E3192] text-sm md:text-xl lg:text-2xl font-black">{title}</h2>
        {content && <p className="text-black opacity-60 text-xl">{content}</p>}
      </div>
    </div>
  );
};

export default StaticDataCard;
