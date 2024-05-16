"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import GlobalSection from "./globalSection";
import useWindowSize from "@utils/windowResize";
import { useRouter } from "next/navigation";
import { privateApi } from "@api/privateApi";
import { Children, Header } from "@interfaces/index";

const CategoryHeader = () => {
  const router = useRouter();
  const [categories, setCategories] = useState<Header[]>([]);

  const handleCategories = async () => {
    try {
      const [res] = await privateApi<Header[]>(
        "frontend/product-category/tree",
        {
          next: { revalidate: 1800 },
        }
      );
      // console.log(res);
      if (res) {
        setCategories(res);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    handleCategories();
  }, []);

  // console.log(categories);s

  return (
    <div className="border-b border-[#A6A6A6] hidden md:block">
      <GlobalSection className=" w-fit">
        <div className="relative flex w-max  mx-auto  ">
          <Link
            href="/"
            className="py-3 mx-2 md:mx-4 lg:ml-4 xl:mx-6 2xl:mx-11   "
          >
            <h2 className="text-[#232323]  cursor-pointer   text-xs  lg:text-sm xl:text-base font-medium">
              Home
            </h2>
          </Link>
          {categories!.map((category, index) => (
            <div
              key={index}
              className=" mx-2 md:mx-4 lg:ml-4 xl:mx-6 2xl:mx-11 w-[6.5rem] lg:w-32 xl:w-44  menu-heading py-3"
            >
              {category.children.length === 0 ? (
                <Link href={category.slug}>
                  <h2 className="text-[#232323] text-center cursor-pointer text-xs lg:text-sm xl:text-base font-medium">
                    {category.name}
                  </h2>
                </Link>
              ) : (
                <h2 className="text-[#232323] text-center cursor-pointer text-xs lg:text-sm xl:text-base font-medium">
                  {category.name}
                </h2>
              )}

              {category.children.length !== 0 && (
                <div
                  className="absolute z-40  divide-y divide-solid divide-[#EBEBEB]  bg-white rounded-lg w-[14%] lg:w-[15%] 2xl:w-[13%] py-1.5  transition-opacity duration-300 dropdown-menu"
                  style={{
                    // maxWidth: "13%",
                    boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  {category.children?.map((product: Children, i: number) => (
                    <div key={i}>
                      <Link href={product.slug}>
                        <div className="  px-4 py-2 hover:bg-gray-100">
                          <p className="text-[#232323] text-xs lg:text-base  xl:text-lg font-medium text-center lg:text-left lg:pl-2">
                            {product.name}
                          </p>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </GlobalSection>
    </div>
  );
};

export default CategoryHeader;
