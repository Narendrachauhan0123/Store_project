import React from "react";
import Link from "next/link";
import GlobalSection from "./globalSection";

type TBreadcrumb = {
  currentPageTitle: any;
  category?: any
  subCategory?:any
};

export default function Breadcrumbs({ currentPageTitle, category,subCategory }: TBreadcrumb) {
  return (
    <GlobalSection className="px-3 lg:px-0">
      <div
        className="flex items-center space-x-1 text-sm text-gray-500"
        style={{
          width: "100%",
          display: "-webkit-box",
          WebkitLineClamp: 1,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        <Link
          href="/"
          className={
            "text-gray-500 font-light hover:bg-gray-100 hover:rounded-lg hover:px-2 py-4"
          }
        >
          Home
        </Link>
        {category?.name && (
          <>
            <span>{">"}</span>
            <Link
              href={`/${category.url}`}
              className={
                "text-gray-500 font-light hover:bg-gray-100 hover:rounded-lg hover:px-2 py-4"
              }
            >
              {category?.name}
            </Link>
          </>
        )}
        {subCategory?.name && (
          <>
            <span>{">"}</span>
            <Link
              href={`/${subCategory.url}`}
              className={
                "text-gray-500 font-light hover:bg-gray-100 hover:rounded-lg hover:px-2 py-4"
              }
            >
              {subCategory?.name}
            </Link>
          </>
        )}
        {currentPageTitle && (
          <>
            <span>{">"}</span>
            <span className={"text-black font-light "}>{currentPageTitle}</span>
          </>
        )}

        {/* {checkout && } */}
      </div>
    </GlobalSection>
  );
}
