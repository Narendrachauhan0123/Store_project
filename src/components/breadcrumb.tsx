import React from "react";
import Link from "next/link";
import GlobalSection from "./globalSection";

type TBreadcrumb = {
  currentPageTitle: any;
};

export default function Breadcrumbs({ currentPageTitle }: TBreadcrumb) {
  return (
    <GlobalSection>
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
        {currentPageTitle && (
          <>
            <span>{">"}</span>
            <span className={"text-black font-light "}>{currentPageTitle}</span>
          </>
        )}
      </div>
    </GlobalSection>
  );
}
