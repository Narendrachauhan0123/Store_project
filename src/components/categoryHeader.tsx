"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import GlobalSection from "./globalSection";
import useWindowSize from "@utils/windowResize";
import { useRouter } from "next/navigation";

const CategoryHeader = () => {
  const router = useRouter();

  const category = [
    { parentName: "Home", link: "/" },
    {
      parentName: "UPSC & State PSC",
      products: [
        { name: "UPSC", link: "/upsc" },
        { name: "BPSC", link: "/bpsc" },
        { name: "UPPSC", link: "/uppsc" },
        { name: "MPPSC", link: "/mppsc" },
        { name: "RAS", link: "/ras" },
        { name: "JPSC", link: "/jpsc" },
      ],
    },
    {
      parentName: "Other Government Exams",
      products: [
        { name: "UPSC", link: "/upsc" },
        { name: "BPSC", link: "/bpsc" },
        { name: "UPPSC", link: "/uppsc" },
        { name: "MPPSC", link: "/mppsc" },
        { name: "RAS", link: "/ras" },
        { name: "JPSC", link: "/jpsc" },
      ],
    },
    {
      parentName: "UG/PG Exntrace Exam",
      products: [
        { name: "UPSC", link: "/upsc" },
        { name: "BPSC", link: "/bpsc" },
        { name: "UPPSC", link: "/uppsc" },
        { name: "MPPSC", link: "/mppsc" },
        { name: "RAS", link: "/ras" },
        { name: "JPSC", link: "/jpsc" },
      ],
    },
    {
      parentName: "KGS Stationary",
      products: [
        { name: "UPSC", link: "/upsc" },
        { name: "BPSC", link: "/bpsc" },
        { name: "UPPSC", link: "/uppsc" },
        { name: "MPPSC", link: "/mppsc" },
        { name: "RAS", link: "/ras" },
        { name: "JPSC", link: "/jpsc" },
      ],
    },
    {
      parentName: "KGS Merchandise",
      products: [
        { name: "UPSC", link: "/upsc" },
        { name: "BPSC", link: "/bpsc" },
        { name: "UPPSC", link: "/uppsc" },
        { name: "MPPSC", link: "/mppsc" },
        { name: "RAS", link: "/ras" },
        { name: "JPSC", link: "/jpsc" },
      ],
    },
  ];

  return (
    <div className="border-b border-[#A6A6A6] hidden md:block">
      <GlobalSection className=" w-fit">
        <div className="relative flex w-max  mx-auto  ">
          {category.map((category, index) => (
            <div
              key={index}
              className=" mx-2 md:mx-4 lg:ml-4 xl:mx-6 2xl:mx-11   menu-heading py-3"
            >
              <div className="">
                {category.parentName === "Home" ? (
                  <Link href={category.link!}>
                    <h2
                      onClick={() => router.push}
                      className="text-[#232323]  text-xs lg:text-sm xl:text-base font-medium "
                    >
                      {category.parentName}
                    </h2>
                  </Link>
                ) : (
                  <h2 className="text-[#232323]  cursor-pointer   text-xs  lg:text-sm xl:text-base font-medium  ">
                    {category.parentName}
                  </h2>
                )}
              </div>

             {category.products &&  <div
                className="absolute z-40  divide-y divide-solid divide-[#EBEBEB]  bg-white rounded-lg w-full py-1.5  transition-opacity duration-300 dropdown-menu"
                style={{ maxWidth: "10.5rem",   boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.1)"  }}
                
              >
                {category.products?.map((product: any, i: number) => (
                  <div key={i}>
                    <Link href={product.link}>
                      <div className="  px-4 py-2 hover:bg-gray-100">
                        <p className="text-[#232323] text-base lg:text-lg font-medium pl-2">
                          {product.name}
                        </p>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>}
            </div>
          ))}
        </div>
      </GlobalSection>
    </div>
  );
};

export default CategoryHeader;
