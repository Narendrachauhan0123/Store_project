import Link from "next/link";
import React, { useState } from "react";
import GlobalSection from "./globalSection";

const CategoryHeader = () => {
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
    <div className="border-b border-[#A6A6A6] ">
      <GlobalSection className=" w-fit">
        <div className="flex  justify-center mx-auto " >
          {category.map((category, index) => (
            <div key={index} className="relative mx-4 lg:ml-4 xl:mx-6 2xl:mx-11   menu-heading py-3">
              <div>
                {category.parentName === "Home" ? (
                  <Link href={category.link!}>
                    <h2 className="text-[#232323] text-xs lg:text-sm xl:text-base font-medium ">
                      {category.parentName}
                    </h2>
                  </Link>
                ) : (
                  <h2 className="text-[#232323] text-xs  lg:text-sm xl:text-base font-medium  cursor-pointer ">
                    {category.parentName}
                  </h2>
                )}

                {category.products && (
                  <div className="absolute  divide-y divide-solid divide-[#EBEBEB] left-0 bg-white rounded-lg w-full py-1.5 z-10 transition-opacity duration-300 dropdown-menu">
                    {category.products.map((product, i) => (
                      <div key={i}>
                        <Link href={product.link}>
                          <div className="px-4 py-2 hover:bg-gray-100">
                            <p className="text-[#232323]  text-lg font-medium pl-2">
                              {product.name}
                            </p>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </GlobalSection>
    </div>
  );
};

export default CategoryHeader;
