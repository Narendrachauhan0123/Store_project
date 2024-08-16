"use client";

import Cross from "@Icons/cross";
import Hamburger from "@Icons/hamburger";
import LoginProfileIcon from "@Icons/loginProfileIcon";
import { GroupLogo, LogoImage } from "@Image/index";
import { LOGOUT_MENU } from "@utils/constant";
import Image from "next/image";
import Link from "next/link";
import React, { memo, useContext, useEffect, useRef, useState } from "react";
import SearchBar from "./searchBar";
import MobileSearch from "@Icons/mobileSearch";
import Profile from "@Icons/profile";
import DownIcon from "@Icons/downIcon";
import Button from "@components/customButton";
import { Cart, Shop, WishList } from "@Icons/index";
import { AuthContext } from "@auth/provider";
import useCartStore from "@store/cartStore";
import { redirectToLogin } from "@utils/helper";
import { removeToken } from "@auth/index";

const Navbar = ({ isScroll }: any) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { isAuthenticated, user } = useContext(AuthContext);
  const { products } = useCartStore((state: any) => state);

  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        !buttonRef.current?.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const loginMenu = [
    { name: "My Profile", link: "/my-profile" },
    { name: "Wishlist", link: "/my-wishlist" },
    {
      name: (
        <span className="flex justify-between">
          My Orders{" "}
          <span className="rounded-full bg-red-500 px-3.5 py-0.5 text-white">
            3
          </span>
        </span>
      ),
      link: "/my-orders",
    },
    { name: "Logout", link: "#" },
  ];

  const handleLogout = async () => {
    try {
      removeToken();
      window.location.reload();
    } catch (error) {}
  };

  return (
    <div
      className={` grid-rows grid border-[#C2C2C2] border-b-2  ${
        isScroll
          ? "fixed top-0 w-full bg-white z-50 animatedNavbar stickyNavbar"
          : "h-20 md:h-24 lg:h-24 xl:h-28"
      }`}
    >
      <div
        className={`flex items-center ${
          isScroll ? "py-1.5 lg:py-1" : "md:py-2.5"
        } `}
      >
        <div className="w-full mx-3  lg:w-10/12 flex gap-4 lg:mx-auto justify-between max-w-[1446px] ">
          <div className="flex">
            <div className="mr-4 flex items-center justify-items-end sm:!hidden">
              <div onClick={() => setMenuOpen(true)}>
                <Hamburger />
              </div>
            </div>
            {menuOpen && (
              <div
                id="menu-container"
                className="z-50 fixed left-0 top-0 block h-screen w-4/5 transform overflow-hidden bg-white transition-transform sm:hidden"
              >
                {user ? (
                  <ul>
                    <div>
                      <Image
                        src="images/loginBanner.png"
                        alt="login banner"
                        className="w-full h-[6rem]"
                        width={0}
                        height={0}
                      />

                      <div className="absolute left-7 top-5 flex">
                        <LoginProfileIcon />
                        <div className="ml-3 ">
                          <p className="text-md font-bold text-indigo-900">
                            {user?.name}
                          </p>
                          <span className="text-sm text-indigo-900">
                            {user?.email}
                          </span>
                        </div>
                      </div>

                      <div
                        className=" absolute top-2 right-2"
                        onClick={() => setMenuOpen(false)}
                      >
                        <Cross height={10} width={10} />
                      </div>
                    </div>
                    <div className="p-5">
                      {loginMenu.map((menu, index) => (
                        <li key={index} className="mb-3 w-full px-3 py-2">
                          <Link
                            href={menu.link}
                            onClick={() => {
                              setMenuOpen(false),
                                menu.name == "Logout" && handleLogout();
                            }}
                          >
                            {menu.name}
                          </Link>
                        </li>
                      ))}
                    </div>
                  </ul>
                ) : (
                  <ul>
                    <div className="">
                      <Image
                        src="images/loginBanner.png"
                        alt="login banner"
                        className="w-full h-[6rem]"
                        width={0}
                        height={0}
                      />

                      <div className="absolute left-5 top-4 w-3/5">
                        <span className="text-sm md:text-base font-semibold text-indigo-900">
                          Empower your learning with Khan Global Studies
                        </span>
                      </div>
                      <div className="absolute right-2 top-1 w-1/3">
                        <Image
                          src="images/logoutImage.png"
                          alt="logout Image"
                          width={0}
                          height={0}
                          className="w-11/12"
                        />
                      </div>

                      <div
                        className=" absolute top-2 right-2"
                        onClick={() => setMenuOpen(false)}
                      >
                        <Cross height={10} width={10} />
                      </div>
                    </div>
                    <div className="p-5">
                      {LOGOUT_MENU.map((logout, index) => (
                        <li key={index} className="mb-3 w-full px-3">
                          <Link
                            href={
                              logout.name == "Login"
                                ? redirectToLogin("/")
                                : logout.link
                            }
                            onClick={() => {
                              setMenuOpen(false);
                            }}
                            className="text-[#324054] text-lg font-medium"
                          >
                            {logout.name}
                          </Link>
                        </li>
                      ))}
                    </div>
                  </ul>
                )}
              </div>
            )}
            <Link href="/" className="flex">
              <div className="my-2 flex items-center justify-end text-xl md:my-0">
                {!isScroll ? (
                  <Image
                    src={GroupLogo}
                    alt="KGS Store"
                    width={0}
                    height={0}
                    className="w-28 md:w-32 lg:w-36 xl:w-40 h-auto"
                    quality={10}
                    objectFit="contain"
                  />
                ) : (
                  <Image
                    src={LogoImage}
                    alt="KGS Store"
                    width={0}
                    height={0}
                    className="w-12  lg:w-16"
                  />
                )}
              </div>
            </Link>
          </div>

          <div className="hidden sm:flex items-center w-1/3 lg:w-2/5 2xl:w-1/2">
            <SearchBar />
          </div>
          
          <div className="flex items-center ">
            <div className="mx-4">
              <div className="flex items-center sm:hidden">
                <div>
                  <MobileSearch />
                </div>
              </div>

              {isAuthenticated ? (
                <div className="z-10 hidden sm:block">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    type="button"
                    ref={buttonRef}
                    className="flex items-center rounded-lg  bg-[#F2F3FF] px-2.5 py-2.5 w-fit"
                  >
                    <div className="mr-2 flex items-center">
                      <Profile />
                    </div>
                    <span className="text-sm text-[#020887] font-bold">
                      {(user?.name?.split(" ")[0])?.substring(0, 10)}
                    </span>
                    <div className="ml-10 text-indigo-700">
                      <DownIcon width="9" height="5" />
                    </div>
                  </button>

                  {dropdownOpen && (
                    <div
                      ref={dropdownRef}
                      className="z-40 absolute w-36 divide-y divide-gray-100 rounded-lg bg-white shadow"
                    >
                      <div className="py-2 text-sm">
                        <Link
                          href="/my-profile"
                          onClick={() => {
                            setDropdownOpen(false);
                          }}
                          className="block px-4 py-2 hover:bg-[#E7EBFC]  "
                        >
                          My Profile
                        </Link>
                      </div>

                      <div className="py-2 text-sm ">
                        <Link
                          href="/my-orders"
                          onClick={() => setDropdownOpen(false)}
                          className="block px-4 py-2 hover:bg-[#E7EBFC]  "
                        >
                          My Orders
                        </Link>
                      </div>
                      <div className="py-2 text-sm  ">
                        <Link
                          href="#"
                          onClick={handleLogout}
                          className="block px-4 py-2 hover:bg-[#E7EBFC]  "
                        >
                          Logout
                        </Link>
                      </div>
                    </div>
                  )}

                </div>
              ) : (
                <div className="hidden sm:block md:flex md:items-center">
                  <a href={redirectToLogin("/")}>
                    <Button
                      name="Login"
                      type="filled"
                      className="rounded-lg sm:px-5 sm:py-1 md:px-12 md:py-1.5 font-medium"
                    />
                  </a>
                </div>
              )}
            </div>

            <div className="lg:divide-x divide-[#D9D9D9] flex   md:ml-1 xl:ml-3  items-center">
              <div className="">
                <Link href={`/shop`} className="md:mr-3 flex items-center">
                  <div className="w-7 lg:w-6">
                    <Shop />
                  </div>
                  <p className="ml-1 text-[#616161] text-base font-semibold hidden xl:block">
                    Shop
                  </p>
                </Link>
              </div>
              <div className="lg:mr-4 pl-4">
                <Link href="/my-wishlist" className="flex items-center">
                  <div className="w-8 lg:w-7">
                    <WishList />
                  </div>
                  <p className="ml-1 text-[#616161] text-base font-semibold hidden xl:block">
                    My Wishlist
                  </p>
                </Link>
              </div>

              <div className="pl-4 lg:pl-5">
                <Link href="/cart" className="relative flex items-center">
                  {products?.length > 0 ? (
                    <span className="absolute left-4 top-0 h-4 w-4 text-center rounded-full bg-red-600 px-1 text-xs font-bold text-white xl:left-3 ">
                      {products?.length || 0}
                    </span>
                  ) : (
                    <></>
                  )}
                  <div className="w-8 lg:w-7">
                    <Cart />
                  </div>
                  <p className="ml-2 text-[#616161] font-semibold text-base hidden xl:block ">
                    My Cart
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(Navbar);
