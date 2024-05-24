"use client";
import {BackwardIcon, ForwardIcon,} from "@Icons/index";
import { useRouter } from "next/navigation";
import React from "react";

export interface PaginationItem {
  label: string;
  url?: string | undefined;
  active: boolean;
}

interface PaginationProps {
  pagingArray: PaginationItem[];
  currentPage: Number;
}

const Pagination: React.FC<PaginationProps> = ({
  pagingArray,
  currentPage,
}) => {
  const router = useRouter();
  const handlePagination = (page: PaginationItem) => {
    if (page.url == null) return;
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    let newPageNo;
    if (page.label === "&laquo; Previous") {
      newPageNo = +currentPage - 1;
    } else if (page.label === "Next &raquo;") {
      newPageNo = +currentPage + 1;
    } else {
      newPageNo = Number(page.label);
    }
    router.push(`?page=${newPageNo}`);
  };
  // console.log(pagingArray)
  return (
    <div className="flex flex-wrap justify-center overflow-x-auto">
      {pagingArray?.map((p, index) => (
        <button
          key={p.label}
          onClick={() => handlePagination(p)}
          className={`m-2 px-4 py-2 sm:py-2 border rounded-md ${
            p.active
              ? "font-bold text-[#2E3192] bg-gray-200"
              : p.url === null
              ? "!disabled:bg-slate-500"
              : " text-[#2E3192] "
          }`}
          disabled={p.url === null}
          style={{ minWidth: "fit-content" }}
        >
          {p.label === "&laquo; Previous" && (
            <BackwardIcon className={`fill-black  lg:!w-4 lg:!h-4 !w-4 !h-4 ${
              p.url === null ? "cursor-not-allowed opacity-15 " : ""
            }`} />
          )}
          {p.label === "Next &raquo;" && (
            <ForwardIcon
              className={`fill-black  lg:!w-4 lg:!h-4 !w-4 !h-4 ${
                p.url === null ? "cursor-not-allowed opacity-15 " : ""
              }`}
            />
          )}
          {p.label !== "&laquo; Previous" &&
            p.label !== "Next &raquo;" &&
            p.label}
        </button>
      ))}
    </div>
  );
};

export default Pagination;
