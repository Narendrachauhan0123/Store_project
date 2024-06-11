import { AppStore, FooterPhone, PlayStore } from "@Image/index";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const FooterSection = () => {
  return (
    <div className="grid grid-cols-1 h-full border-t-2 lg:grid-cols-2 ">
      {/* Image */}
      <div className="order-2 sm:relative lg:order-2 sm:h-full -z-10">
        <Image
          height={0}
          width={0}
          style={{ height: "100%", width: "100%", objectFit: "contain" }}
          src={FooterPhone}
          alt="footer image"
        />
      </div>

      {/* Content */}
      <div className="order-1 mx-4 lg:relative lg:mx-0 md:mx-0 sm:mx-0 lg:order-1 lg:flex lg:justify-center lg:items-center">
        <div className="lg:px-12 md:px-10 sm:px-10 pb-2 mt-10 md:mt-0">
          <p className="text-2xl md:text-5xl font-semibold mb-4 leading-[1.2]">
            The Most Trusted Learning Platform on your Phone
          </p>

          <p className="text-sm md:text-base font-normal">
            With our training programs, learning online can be a very exciting
            experience! Take the next step toward achieving your professional
            and personal objectives
          </p>

          <div>
            {/* <p className="mt-12 font-bold text-md text-[#3C3C3C]">
             Get Link in sms to download the app
            </p>
            <div className="relative mt-2 mb-8 w-full lg:w-9/12 md:w-9/12 border border-[#EFF0F6] rounded-full">
              <input
                type="text"
                placeholder="Enter the mobile number"
                className="px-4 py-3 w-full text-md font-bold footer-shadow placeholder-[#6F6C90] rounded-full default-shadow border-gray-300"/>
              <button
                type="submit"
                className="absolute top-[5px] flex justify-end items-center right-2 px-9 py-1.5 rounded-full font-bold text-white bg-blue-900  hover:bg-blue-800 focus:outline-none"
              >
                Get The Link
              </button>
            
            </div> */}
            <div className="flex gap-2 items-center mt-10 ">
              <Link
                href={
                  "https://apps.apple.com/in/app/khan-global-studies/id6446599376"
                }
                className="w-1/5"
              >
                <Image
                  height={0}
                  width={0}
                  style={{ height: "100%", width: "90%", objectFit: "cover" }}
                  src={AppStore}
                  alt="appstore"
                />
              </Link>
              <Link
                href={
                  "https://play.google.com/store/apps/details?id=xyz.penpencil.khansirofficial&hl=en&gl=US&utm_source=web&utm_medium=bigradar&utm_campaign=br_web"
                }
                className="w-1/5"
              >
                <Image
                  height={0}
                  width={0}
                  style={{ height: "100%", width: "100%", objectFit: "cover" }}
                  src={PlayStore}
                  alt="playstore"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterSection;