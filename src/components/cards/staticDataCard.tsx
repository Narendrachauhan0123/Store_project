import React from "react";
import Link from "next/link";

interface ICard {
  icon?: any;
  title: string;
  content?: string;
  width?: string;
  link?: string;
  className?:string
}

const StaticDataCard = ({ content, title, icon, width, link , className}: ICard) => {
  return (
    <div className={`rounded-lg bg-[#F8F8F8] ${className}`}>
      <div className={`${width} py-8 text-center mx-auto`}>
        <div className="flex justify-center">{icon}</div>
        <h1 className="my-3 text-[#2E3192] text-2xl font-black">{title}</h1>
        {content && <p className="text-black opacity-60 text-xl">{content}</p>}
        {link && <Link href={link} className="text-[#2E3192] opacity-50 text-xl font-medium ">Click Here</Link>}
      </div>
    </div>
  );
};

export default StaticDataCard;
