"use client";

import Search from "@Icons/search";
import { privateApi } from "@api/privateApi";
import { ISearch } from "@interfaces/index";
import useDebounce from "@utils/debounce";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

const SearchBar = () => {
  const [searchQuery, setSearchQuery] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const searcRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (searcRef.current && !searcRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSearch = async (searchQuery: any) => {
    if(searchQuery==null) return
    // console.log(searchQuery)
    try {
      const [res] = await privateApi<ISearch>(
        `frontend/product?name=${searchQuery}`
      );
      // console.log("Search Results:", res.data)

      setSearchResults(res.data);
      setShowDropdown(true);
    } catch (error) {
      console.log(error);
    }
  };

  useDebounce(handleSearch, searchQuery);

  return (
    <>
      <div ref={searcRef} className="hidden sm:block relative">
        <div className="py-2.5 pl-3 pr-16 lg:pr-28 xl:pr-60 2xl:pr-80 flex items-center bg-[#F2F3FF]  rounded-lg  ">
          <div className="ml-1 mr-2 sm:text-gray-400">
            <Search />
          </div>

          <input
            className=" w-full  text-sm placeholder-[#666666] font-medium outline-none sm:bg-transparent "
            type="text"
            placeholder="Search for a Product .."
            aria-label="Search"
            value={searchQuery!}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {showDropdown && (
          <div className="hideScrollbar bg-grey-300 absolute z-50 flex max-h-[30rem] mt-2 w-full justify-center rounded-lg border border-gray-300 bg-white shadow-lg">
            <div className="w-full  ">
              {searchResults.map((result, index) => {
                return (
                  <Link
                    key={index}
                    onClick={() => setShowDropdown(false)}
                    href={`/${result.slug}/product-detail?id=${result.id}`}
                  >
                    <div
                      key={index}
                      className="cursor-pointer  p-2  hover:bg-gray-100"
                    >
                      {result.name}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default SearchBar;
