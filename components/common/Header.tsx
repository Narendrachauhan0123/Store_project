"use client";

import React, { useEffect, useRef, useState } from "react";
import Cross from "../icons/cross";
import Profile from "../icons/profile";
import DownIcon from "../icons/downIcon";
import Hamburger from "../icons/hamburger";
import WishList from "../icons/wishlistIcon";
import LoginProfileIcon from "../icons/loginProfileIcon";
import MobileSearch from "../icons/mobileSearch";
import Cart from "../icons/cart";
import Marquee from "react-fast-marquee";
import Link from "next/link";
import useCartStore from "store/bookStore";
import Button from "components/customButton";
import useTokenStore from "store/token";
import SearchBar from "./searchBar";
import { LOGOUT_MENU } from "utils/constant";
import { UpdateProfile } from "interfaces";

interface IHeaderProps {
  user: UpdateProfile;
}

export default function Header({ user }: IHeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showMarquee, setShowMarquee] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const { token } = useTokenStore();

  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (
        buttonRef.current &&
        !buttonRef.current.contains(event.target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const { books } = useCartStore((state: any) => state);

  useEffect(() => {
    const handleOutsideClick = (event: any) => {
      const menuContainer = document.getElementById("menu-container");
      if (menuContainer && !menuContainer.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("mousedown", handleOutsideClick);
    return () => {
      window.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const loginMenu = [
    { name: "My Profile", link: "/my-profile" },
    { name: "Wishlist", link: "/my-wishlist" },
    // { name: "Notification", link: "/notification" },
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
    { name: "Logout", link: "/" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("Auth_USER");
    window.location.reload();
  };

  return (
    <>
      <div className="grid-rows grid hidden sm:block">
        {showMarquee && (
          <div className="grid grid-cols-12 bg-gray-200 text-center">
            <Marquee direction="left" className="col-span-11">
              <div>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Debitis illum voluptatem perferendis
              </div>
            </Marquee>
            <div className="col-span-1 flex cursor-pointer items-center justify-end pr-4 font-bold">
              <Cross
                onClick={() => setShowMarquee(false)}
                height={10}
                width={10}
              />
            </div>
          </div>
        )}
      </div>

      <div className=" grid-rows grid">
        <div className=" flex  items-center bg-white shadow-lg md:h-28">
          <div className="mx-3 lg:mx-auto grid w-full grid-cols-6 lg:w-10/12 ">
            <div className="col-start-1 col-end-3 flex sm:col-start-1 sm:col-end-2">
              <div className="mr-2 flex items-center justify-items-end sm:hidden">
                <div onClick={() => setMenuOpen(true)}>
                  <Hamburger />
                </div>
              </div>
              {menuOpen && (
                <div
                  id="menu-container"
                  className="z-50 fixed left-0 top-0 block h-screen w-4/5 transform overflow-hidden bg-white transition-transform sm:hidden"
                >
                  {token ? (
                    <ul>
                      <div>
                        <img
                          src="images/loginBanner.png"
                          alt="login banner"
                          className="w-full "
                        />

                        <div className="absolute left-7 top-7 flex">
                          <LoginProfileIcon />
                          <div className="ml-3 ">
                            <p className="text-md font-bold text-indigo-900">
                              {user.name}
                            </p>
                            <span className="text-sm text-indigo-900">
                              {user.email}
                            </span>
                          </div>
                        </div>

                        <div className=" absolute top-2 right-2">
                          <Cross
                            height={10}
                            width={10}
                            onClick={() => setMenuOpen(false)}
                          />
                        </div>
                      </div>
                      <div className="p-5">
                        {loginMenu.map((menu, index) => (
                          <li key={index} className="mb-3 w-full px-3 py-2">
                            <Link
                              href={menu.link}
                              onClick={() => setMenuOpen(false)}
                            >
                              {menu.name}
                            </Link>
                          </li>
                        ))}
                      </div>
                    </ul>
                  ) : (
                    <ul>
                      <div>
                        <img
                          src="images/loginBanner.png"
                          alt="login banner"
                          className="w-full "
                        />
                        <div className="absolute left-5 top-2/4 w-3/5">
                          <span className="text-sm font-bold text-indigo-900">
                            Empower your learning with Khan Global Studies
                          </span>
                          <p className="text-lg text-indigo-900">
                            Sign up / Login
                          </p>
                        </div>
                        <div className="absolute right-2 top-2/4 w-1/3">
                          <img
                            src="images/logoutImage.png"
                            alt="logout Image"
                          />
                        </div>
                      </div>
                      <div className="p-5">
                        {LOGOUT_MENU.map((menu, index) => (
                          <li key={index} className="mb-3 w-full px-3 py-2">
                            <Link
                              href={menu.link}
                              onClick={() => setMenuOpen(false)}
                            >
                              {menu.name}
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
                  <img src="/images/logo.png" alt="logo" className="w-24" />
                </div>
                <div className="flex items-center justify-end text-base ">
                  <img src="/images/kgs-store.png" alt="logo" className="w-20" />
                </div>
              </Link>
            </div>

            <SearchBar />

            <div className=" col-start-5 col-end-7 ml-8 self-center sm:col-start-4 sm:col-end-7 md:col-start-5 md:col-end-7 lg:col-start-5 lg:col-end-7 xl:col-start-5 xl:col-end-7">
              <div className="flex justify-end  px-0 ">
                <div className="flex items-center pr-3 sm:hidden">
                  <div>
                    <MobileSearch />
                  </div>
                </div>

                <div className="grid items-center justify-items-center pr-3 md:pr-4 lg:pr-7">
                  <Link href="/my-wishlist">
                    <WishList />
                  </Link>
                  <p className="header-text hidden text-gray-800 lg:block">
                    My Wishlist
                  </p>
                </div>

                <div className=" pr-5 grid items-center justify-items-center">
                  <Link
                    href="/cart"
                    className="relative flex flex-col items-center justify-items-center"
                  >
                    <span className="absolute left-4 top-0 h-4 w-4 rounded-full bg-red-600 px-1 text-xs font-bold text-white xl:left-4  ">
                      {books.length}
                    </span>
                    <Cart />
                  </Link>
                  <p className="header-text hidden text-gray-800 lg:block  xl:block">
                    My Cart
                  </p>
                </div>

                {token ? (
                  <div className="z-10 hidden sm:block">
                    <button
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      type="button"
                      ref={buttonRef}
                      className="flex items-center rounded-lg  border border-[#DBDDFF] bg-white px-2 py-2 text-indigo-900"
                    >
                      <div className="mr-2 flex items-center">
                        <Profile />
                      </div>
                      <span className="text-sm ">{user.name}</span>
                      <div className="ml-10 text-indigo-700">
                        <DownIcon width="9" height="5" />
                      </div>
                    </button>
                    {dropdownOpen && (
                      <div
                        ref={dropdownRef}
                        className="absolute w-44 divide-y divide-gray-100 rounded-lg bg-white shadow dark:divide-gray-600 dark:bg-gray-700"
                      >
                        <div className="py-2 text-sm text-gray-700 dark:text-gray-200">
                          <Link
                            href="/my-profile"
                            onClick={() => setDropdownOpen(false)}
                            className="block px-4 py-2 hover:bg-[#E7EBFC] hover:mx-3 hover:rounded-lg"
                          >
                            My Profile
                          </Link>
                        </div>
                        <div className="py-2 text-sm text-gray-700 dark:text-gray-200">
                          <Link
                            href="/saved-addresses"
                            onClick={() => setDropdownOpen(false)}
                            className="block px-4 py-2 hover:bg-[#E7EBFC] hover:mx-3 hover:rounded-lg"
                          >
                            Saved Address
                          </Link>
                        </div>

                        <div className="py-2 text-sm text-gray-700 dark:text-gray-200">
                          <Link
                            href="/my-orders"
                            onClick={() => setDropdownOpen(false)}
                            className="block px-4 py-2 hover:bg-[#E7EBFC] hover:mx-3 hover:rounded-lg"
                          >
                            My Orders
                          </Link>
                        </div>
                        <div className="py-2 text-sm text-gray-700 dark:text-gray-200 ">
                          <Link
                            href="#"
                            onClick={() => {
                              setDropdownOpen(false);
                              handleLogout;
                            }}
                            className="block px-4 py-2 hover:bg-[#E7EBFC] hover:mx-3 hover:rounded-lg"
                          >
                            Logout
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="hidden sm:block md:flex md:items-center">
                    <Link href="/login">
                      <Button
                        name="Login"
                        type="filled"
                        className="rounded-md sm:px-5 sm:py-1 md:px-7 md:py-2"
                      />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
