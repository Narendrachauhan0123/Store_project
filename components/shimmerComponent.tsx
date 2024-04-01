"use client";

import React, { useEffect, useState } from "react";
import { Shimmer } from "react-shimmer";

export default function ShimmerComponent() {
  const [numberOfItems, setNumberOfItems] = useState(0);
  useEffect(() => {
    const getWindowWidth = () => {
      if (typeof window !== "undefined") {
        return (
          window.innerWidth ||
          document.documentElement.clientWidth ||
          document.body.clientWidth
        );
      }
      return 0;
    };

    const getNumberOfItems = () => {
      const width = getWindowWidth();
      if (width < 576) {
        return 1;
      } else if (width < 768) {
        return 2;
      } else if (width < 992) {
        return 2;
      } else if (width < 1200) {
        return 3;
      } else if (width < 1401) {
        return 3;
      } else {
        return 4;
      }
    };

    setNumberOfItems(getNumberOfItems());
  }, []);
  return (
    <div className="">
      <div className="mb-5">
        <Shimmer height={40} width={400} className="rounded-lg" />
      </div>
      <div className="flex gap-12">
        {Array.from({ length: numberOfItems }, (_, index) => (
          <div key={index} className="w-full ">
            <div className="rounded-lg  border">
              <div className="relative bg-gray-100 pb-2 pt-5 lg:pb-2 lg:pt-8">
                <div className="flex justify-center ">
                  <Shimmer
                    width={150}
                    height={200}
                    className="mb-2 rounded-lg"
                  />
                </div>
              </div>
              <div className="px-4 py-2">
                <Shimmer
                  width={200}
                  height={20}
                  className="mt-5 rounded-full"
                />
                <Shimmer
                  width={150}
                  height={15}
                  className="mb-2 mt-4 rounded-full"
                />
              </div>
              <hr className="h-0.5 border-t-0 bg-neutral-100 opacity-100" />
              <div className="flex items-center justify-between px-3 py-2 ">
                <div className="flex">
                  <Shimmer width={50} height={20} className="rounded-full" />
                  <Shimmer
                    width={50}
                    height={20}
                    className="ml-4 rounded-full"
                  />
                </div>
                <div>
                  <Shimmer width={90} height={25} className="rounded-full" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
