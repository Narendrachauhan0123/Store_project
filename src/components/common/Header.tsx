"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Cross, Offers } from "@Icons/index";
import Navbar from "./navbar";
import { IUser } from "@interfaces/Order";

export default function Header() {
  const [pin, setPin] = useState<string | null>(null);

  // const handlePin = async () => {
  //   const getAdd = localStorage.getItem("DEFAULT-ADDRESS");
  //   // console.log(getAdd);
  //   const [res] = await privateApi<Address>("frontend/address", {
  //     next: { tags: ["saved-address"] },
  //   });
  //   // console.log(res.data);
  //   if (res.data) {
  //     const findPin = res.data.find((id:any) => id.id === Number(getAdd));
  //     // console.log(findPin?.zip_code);
  //     if (findPin) {
  //       setPin(findPin?.zip_code!);
  //     } else {
  //       setPin(null);
  //     }
  //   }
  // };
  // console.log(pin);
  // useEffect(() => {
  //   handlePin();
  // }, []);

  // console.log(pin)

  const [isScrollDown, setIsScrollDown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrollDown(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const [showMarquee, setShowMarquee] = useState(true);

  return (
    <div className="w-full ">
      {/* {showMarquee && (
        <div className="text-white text-lg font-semibold flex justify-between  bg-[#00024C] p-1 px-10">
            <marquee behavior="scroll" direction="left" scrollamount="12">
              Big news 🎉 ! We are now accepting Cash On Delivery (COD).
              Discover a world of knowledge and imagination in one place.
            </marquee>
          <button
            onClick={() => setShowMarquee(false)}
            className="px-3 text-white"
          >
            x
          </button>
        </div>
      )} */}
      {!isScrollDown && (
        <div className=" bg-[#F5F5F5]  py-1">
          <div className="w-full px-3 lg:px-0 lg:w-10/12 md:mx-auto flex justify-between max-w-[1446px] mx-auto">
            <div>
              <p className="text-[#666666] text-xs md:text-lg">
                Welcome to KGS Store
              </p>
            </div>
            <div className="flex  divide-[#D9D9D9]  divide-x-2">
              {/* {auth?.token && pin && (
                <div className="flex items-center mr-4">
                  <Location />
                  <p className="text-[#666666] ml-2 text-xs md:text-lg">
                    Deliver to {pin}
                  </p>
                </div>
              )} */}
              <div className="flex items-center pl-2">
                <Offers height={18} width={18} />
                <Link
                  href="/offers"
                  className="text-[#666666] ml-2 text-xs md:text-lg"
                >
                  All Offers
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {!isScrollDown ? <Navbar /> : <Navbar isScroll />}
    </div>
  );
}
