import React from "react";

interface ICard {
  icon?: any;
  title: string;
  content: string;
  width?:string
}

const StaticDataCard = ({ content, title, icon,width }: ICard) => {
  return (
    <div className="rounded-lg bg-[#F8F8F8]">
      <div className={`${width} py-8 text-center mx-auto`}>
        <div className="flex justify-center">
          {icon}
        </div>
        <h1 className="my-3 text-[#2E3192] text-2xl font-black">{title}</h1>
        <p className="text-black opacity-60 text-xl">
          {content}
        </p>
      </div>
    </div>
  );
};

export default StaticDataCard;
