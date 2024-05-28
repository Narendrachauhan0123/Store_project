"use client";

import Search from "@Icons/search";
import { privateApi } from "@api/privateApi";
import { ISearch } from "@interfaces/index";
import useDebounce from "@utils/debounce";
import Image from "next/image";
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
    if (searchQuery == null) return;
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

  // console.log(searchResults);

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
          <div className="hideScrollbar search-shadow bg-grey-300 absolute z-50 flex max-h-[25rem] lg:max-h-[30rem] mt-2 w-full justify-center rounded-lg  bg-white shadow-lg">
            <div className="w-full  ">
              {searchResults.map((result, index) => {
                return (
                  <div
                    key={index}
                    className="border border-[#EAEAEA] my-3 mx-4 p-1 rounded-xl hover:border-[#2E3192] text-[#6B6B6B] hover:text-[#2E3192] hover:bg-[#EAF0FF]"
                  >
                    <Link
                      key={index}
                      onClick={() => setShowDropdown(false)}
                      href={`/${result.slug}/product-detail?id=${result.id}`}
                      className="flex items-center"
                    >
                      <div>
                        <Image
                          alt="search image"
                          src={result.cover}
                          width={0}
                          height={0}
                          referrerPolicy="no-referrer"
                          className="w-16 xl:w-12 h-12 my-2 ml-1 rounded-lg"
                        />
                      </div>
                      <div className="cursor-pointer  p-2  ">
                        <p className=" font-medium text-xs lg:text-sm xl:text-base  ">
                          {result.name}
                        </p>
                      </div>
                    </Link>
                  </div>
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
