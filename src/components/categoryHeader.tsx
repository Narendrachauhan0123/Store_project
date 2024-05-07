"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import GlobalSection from "./globalSection";
import useWindowSize from "@utils/windowResize";

const CategoryHeader = () => {
  const [active, setActive] = useState<any | null>(null);
  const [windowWidth, setWindowWidth] = useState<number | null>(null);

  const { windowSize } = useWindowSize();

  console.log(windowSize.width);
  useEffect(() => {
    setWindowWidth(windowSize.width);
  }, []);

  // console.log(windowWidth);

  // console.log({ active });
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
      <GlobalSection className=" w-fit overflow-x-scroll overflow-y-scroll md:overflow-visible">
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
                      onClick={() => setActive(null)}
                      className="text-[#232323]  text-xs lg:text-sm xl:text-base font-medium "
                    >
                      {category.parentName}
                    </h2>
                  </Link>
                ) : (
                  <h2
                    onClick={() =>
                      windowWidth! < 768
                        ? active
                          ? setActive(null)
                          : setActive(category.products)
                        : ""
                    }
                    onMouseEnter={() =>
                      windowWidth! > 768 ? setActive(category.products) : ""
                    }
                    onMouseLeave={() =>
                      windowWidth! > 768 ? setActive(null) : ""
                    }
                    className="text-[#232323]  cursor-pointer   text-xs  lg:text-sm xl:text-base font-medium  "
                  >
                    {category.parentName}
                  </h2>
                )}
              </div>
            </div>
          ))}
          {active && (
            <div
              className="absolute z-40 divide-y divide-solid divide-[#EBEBEB] top-12 bg-red-400 rounded-md  w-fit  py-1.5  transition-opacity duration-300 "
              style={{ minWidth: "10rem" }}
            >
              {active.map((product: any, i: number) => (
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
            </div>
          )}
        </div>
      </GlobalSection>
    </div>
  );
};

export default CategoryHeader;
