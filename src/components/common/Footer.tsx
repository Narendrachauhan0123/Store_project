import React from "react";
import Link from "next/link";
import {
  KNOW_US,
  POPULAR_SEARCHES,
  SUPPORTS,
  USE_FULL_LINKS,
} from "@utils/constant";
import Image from "next/image";
import { AppStore, LogoImage, PlayStore } from "public/images";

import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Telegram,
  Twitter,
  Youtube,
} from "@Icons/index";
import { redirectToDashboard } from "@utils/helper";
import { redirect, useRouter } from "next/navigation";

export default function Footer() {
  const [showSubscribe, setShowSubscribe] = React.useState(true);
  const router = useRouter();
  React.useEffect(() => {
    const handleResize = () => {
      setShowSubscribe(window.innerWidth > 600);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const socialMedia = [
    { label: <Facebook />, link: "https://www.facebook.com/livekgs" },
    {
      label: <Instagram />,
      link: "https://www.instagram.com/khanglobalstudies_official/",
    },
    { label: <Twitter />, link: "https://twitter.com/kgs_live" },
    {
      label: <Linkedin />,
      link: "https://www.linkedin.com/company/khan-global-studies/",
    },
    {
      label: <Youtube />,
      link: "https://www.youtube.com/@khanglobalstudies/featured",
    },
    { label: <Telegram />, link: "https://t.me/khanglobalstudies" },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  const handleNavigation = (e: any, item: any) => {
    e.preventDefault();
    if (item.name === "User Dashboard") {
      window.open(redirectToDashboard(), "_blank");
    } else {
      window.open(item.link);
    }
  };

  return (
    <div className="w-full bg-[#282747] ">
      <div className="mx-3 lg:mx-auto w-11/12 lg:w-10/12 max-w-[1446px]">
        <div className="  grid   grid-cols-2 sm:grid-cols-3 md:grid-cols-3  lg:grid-cols-5  sm:grid-rows-2 lg:grid-rows-1   py-20 ">
          <div className=" col-span-2 w-full row-start-3 sm:row-start-2 lg:row-start-1  lg:justify-center  xl:grid xl:justify-start">
            <div className="">
              <Link href="/">
                <Image
                  src={LogoImage}
                  alt="logo"
                  width={96}
                  height={0}
                  className="mb-3  cursor-pointer"
                  priority
                />
              </Link>
              <div className="w-3/4  text-white">
                <p
                  // onClick={() =>
                  //   window.open(
                  //     "https://maps.google.com/maps?q=Khan Global Studies Pvt. Ltd. 5th Floor,A13A, Graphix 1 Tower B, Sector 62,Noida, Uttar Pradesh 201309",
                  //     "_blank"
                  //   )
                  // }
                  // className="cursor-pointer"
                >
                  Khan Global Studies Pvt. Ltd. 5th Floor, A13A, Graphix 1 Tower
                  B, Sector 62, Noida, Uttar Pradesh 201309
                </p>
                <Link
                  href={"mailto:enquiry@khanglobalstudies.com"}
                  type="email"
                  className="my-3 flex items-center cursor-pointer gap-2"
                >
                  <Mail /> store@khanglobalstudies.com
                </Link>
              </div>
            </div>

            <div className="mt-0 flex flex-col">
              <div className="mb-5 flex h-auto w-full items-center  rounded-md  ">
                <p className="mr-2 font-semibold text-white">Contact Us</p>
                <button
                  title="8757354880"
                  onClick={() => (window.location.href = "tel:8757354880")}
                  className="button-size-md flex items-center gap-2 p-2 rounded-3xl bg-[#ec7954] font-semibold text-white"
                >
                  <Phone /> <span>+91 8757354880</span>
                </button>
              </div>
              {/* <p className="font-weight-600 sub-font-family pb-4 text-white">
              Subscribe to the Newsletter
            </p> */}
              {/* <div className="relative flex md:w-4/5   xl:w-3/5">
              <input
                type="search"
                className="flex-grow rounded-lg border border-gray-300 bg-gray-50 p-4 text-sm"
                placeholder="Enter your email"
              />
              <button className="affect-button absolute  bottom-2.5 end-2.5 rounded-lg bg-indigo-800 px-4  py-1 font-bold text-white hover:bg-indigo-900 ">
                Subscribe
              </button>
            </div> */}
              <div className="mt-5 flex flex-wrap gap-4 ">
                {socialMedia.map((item, index) => (
                  <div key={index} className="flex cursor-pointer items-center justify-center"  onClick={scrollToTop} >
                    <Link href={item.link} target="_blank" className="hover:border-white border-2 border-transparent rounded-full ">
                      {item.label}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className=" mb-0 sm:mb-10  justify-center sm:px-4 text-white  lg:grid xl:grid">
            <div>
              <p className="mb-3 text-xl font-bold">Links</p>
              {SUPPORTS.map((item: any, index: any) => (
                <div key={index} className="mb-3 cursor-pointer">
                  <Link href={item.link}>{item.name}</Link>
                </div>
              ))}
            </div>
          </div>

          <div className=" mb-0 sm:mb-10  justify-center sm:px-4 text-white  lg:grid xl:grid">
            <div>
              <p className="mb-3 text-xl font-bold">Explore</p>
              {KNOW_US.map((item: any, index: number) => (
                <div key={index} className="mb-3 cursor-pointer">
                  <Link target="_blank" href={item.link}>{item.name}</Link>
                </div>
              ))}
            </div>
          </div>

          <div className=" sm:mt-0 mt-10 mb-10 sm:mb-10  justify-center sm:px-4 text-white  lg:grid xl:grid">
            <div>
              <p className="mb-3 text-xl  font-bold">Our APP</p>
              {USE_FULL_LINKS.map((item: any, index: any) => (
                <div className="mb-3 cursor-pointer" key={index}>
                  <a
                    target="_blank"
                    onClick={(e: any) => handleNavigation(e, item)}
                  >
                    {item.name}
                  </a>
                </div>
              ))}
              {/* <div className="mt-6">
                <Link
                  href="https://apps.apple.com/in/app/khan-global-studies/id6446599376"
                  target="_blank"
                >
                  <Image
                    alt="app store"
                    src={AppStore}
                    width={0}
                    height={0}
                    className="h-1/2 w-1/2"
                  />
                </Link>
              </div>

              <div className="mt-4">
                <Link
                  href="https://play.google.com/store/apps/details?id=xyz.penpencil.khansirofficial&hl=en&gl=US&utm_source=web&utm_medium=bigradar&utm_campaign=br_web&pli=1"
                  target="_blank"
                >
                  <Image
                    alt="app store"
                    src={PlayStore}
                    width={0}
                    height={0}
                    className="h-1/2 w-1/2"
                  />
                </Link>{" "}
              </div> */}
            </div>
          </div>
        </div>

        <div className="pb-20">
          <div className="text-white">
            <p className="mb-3 text-xl font-bold ">Popular Searches</p>
            <div className="">
              {POPULAR_SEARCHES.map((item: any, index: number) => (
                <span key={index} className="pr-2">
                  <Link target="_blank" href={item.link}>{item.name}</Link> |{" "}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
