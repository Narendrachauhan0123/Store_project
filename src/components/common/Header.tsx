"use client";
import React, { useContext, useEffect, useRef, useState } from "react";

import Link from "next/link";
import useCartStore from "@store/bookStore";
import Button from "@components/customButton";
import SearchBar from "./searchBar";
import { LOGOUT_MENU } from "@utils/constant";
import { IAddress, UpdateProfile } from "@interfaces/index";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { removeAuth } from "@auth/server";
import { AuthContext } from "@auth/provider";
import { privateApi } from "@api/privateApi";
import { toast } from "react-toastify";
import {
  Cart,
  Cross,
  DownIcon,
  Hamburger,
  Location,
  LoginProfileIcon,
  MobileSearch,
  Offers,
  Profile,
  WishList,
} from "@Icons/index";
import { Shop } from "@Image/index";

interface IHeaderProps {
  user: UpdateProfile | undefined;
}

export default function Header({}: IHeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showMarquee, setShowMarquee] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  // const auth = useAuth()
  const [auth, setAuth] = useContext(AuthContext);

  const router = useRouter();
  // useEffect(() => {
  //   window.location.reload();
  // }, [auth?.token]);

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

  const handleLogout = async () => {
    try {
      if (auth?.token) {
        toast.success("Please wait while Logging out", { delay: 10 });
        setDropdownOpen(false);
        const res = await privateApi("auth/logout", { method: "POST" });
        localStorage.clear();
        toast.success("Logged Out successfully!");
        removeAuth();
        setAuth(null);
        router.refresh();
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  const [pin, setPin] = useState<string | null>(null);

  const handlePin = async () => {
    const getAdd = localStorage.getItem("DEFAULT-ADDRESS");
    // console.log(getAdd);
    const [res] = await privateApi<IAddress>("frontend/address", {
      next: { tags: ["saved-address"] },
    });
    // console.log(res.data);
    if (res.data) {
      const findPin = res.data.find((id) => id.id === Number(getAdd));
      // console.log(findPin?.zip_code);
      if (findPin) {
        setPin(findPin?.zip_code!);
      } else {
        setPin(null);
      }
    }
  };
  // console.log(pin);
  useEffect(() => {
    handlePin();
  }, []);

  // console.log(pin)

  return (
    <div className="w-full ">
      <div className=" bg-[#F5F5F5]  py-1">
        <div className="w-full px-3 lg:px-0 lg:w-10/12 md:mx-auto flex justify-between max-w-[1446px] mx-auto">
          <div>
            <p className="text-[#666666] text-xs md:text-lg">
              Welcome to KGS Store
            </p>
          </div>
          <div className="flex  divide-[#D9D9D9]  divide-x-2">
            {auth?.token && pin && (
              <div className="flex items-center mr-4">
                <Location />
                <p className="text-[#666666] ml-2 text-xs md:text-lg">
                  Deliver to {pin}
                </p>
              </div>
            )}
            <div className="flex items-center pl-2">
              <Offers />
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

      <div className=" grid-rows grid border-[#C2C2C2] border-b-2 ">
        <div className=" flex  items-center py-2.5">
          <div className="w-full mx-3 lg:w-10/12 flex lg:mx-auto justify-between max-w-[1446px] mx-auto">
            <div className="flex">
              <div className="mr-4 flex items-center justify-items-end sm:hidden">
                <div onClick={() => setMenuOpen(true)}>
                  <Hamburger />
                </div>
              </div>
              {menuOpen && (
                <div
                  id="menu-container"
                  className="z-50 fixed left-0 top-0 block h-screen w-4/5 transform overflow-hidden bg-white transition-transform sm:hidden"
                >
                  {auth?.token ? (
                    <ul>
                      <div>
                        <Image
                          src="images/loginBanner.png"
                          alt="login banner"
                          className="w-full "
                          width={0}
                          height={0}
                        />

                        <div className="absolute left-7 top-7 flex">
                          <LoginProfileIcon />
                          <div className="ml-3 ">
                            <p className="text-md font-bold text-indigo-900">
                              {auth.user?.name}
                            </p>
                            <span className="text-sm text-indigo-900">
                              {auth.user?.email}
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
                      <div className="">
                        <Image
                          src="images/loginBanner.png"
                          alt="login banner"
                          className="w-full "
                          width={0}
                          height={0}
                        />

                        <div className="absolute left-5 top-4 w-3/5">
                          <span className="text-md font-semibold text-indigo-900">
                            Empower your learning with Khan Global Studies
                          </span>
                          <p className="text-lg text-indigo-900 font-medium">
                            Sign up / Login
                          </p>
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
                        {LOGOUT_MENU.map((menu, index) => (
                          <li key={index} className="mb-3 w-full px-3 py-2">
                            <Link
                              href={menu.link}
                              onClick={() => setMenuOpen(false)}
                              className="text-[#324054] text-lg font-medium"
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
                  <Image
                    src="/images/logo.svg"
                    alt="logo"
                    width={0}
                    height={0}
                    className="w-28 md:w-32 lg:w-36 xl:w-40"
                  />
                </div>
              </Link>
            </div>

            <div className="flex items-center">
              {/* <Link ">
                <button className="text-lg bg-[#F2F3FF] py-1.5 px-7 lg:px-10 text-[#020887] rounded-lg font-bold">
                  Shop
                </button>
              </Link> */}
              <Link href={`/shop/all-books?page=1`} className="md:mr-3 flex items-center">
                <div className="w-8 lg:w-6">
                  <Image src={Shop} alt="Shop image" width={0} height={0} className="w-full" />
                </div>
                <p className="ml-1 text-[#616161] text-base font-semibold hidden xl:block">
                  Shop
                </p>
              </Link>
              <SearchBar />

              <div className="mx-4">
                <div className="flex items-center  sm:hidden">
                  <div>
                    <MobileSearch />
                  </div>
                </div>

                {auth?.token ? (
                  <div className="z-10 hidden sm:block">
                    <button
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      type="button"
                      ref={buttonRef}
                      className="flex items-center rounded-lg  bg-[#F2F3FF] px-2.5 py-2.5"
                    >
                      <div className="mr-2 flex items-center">
                        <Profile />
                      </div>
                      <span className="text-sm text-[#020887] font-bold">
                        {auth.user?.name.split(" ")[0]}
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
                            className="block px-4 py-2 hover:bg-[#E7EBFC]  hover:rounded-lg"
                          >
                            My Profile
                          </Link>
                        </div>
                        <div className="py-2 text-sm ">
                          <Link
                            href="/saved-addresses"
                            onClick={() => setDropdownOpen(false)}
                            className="block px-4 py-2 hover:bg-[#E7EBFC]  hover:rounded-lg"
                          >
                            Saved Address
                          </Link>
                        </div>

                        <div className="py-2 text-sm ">
                          <Link
                            href="/my-orders"
                            onClick={() => setDropdownOpen(false)}
                            className="block px-4 py-2 hover:bg-[#E7EBFC]  hover:rounded-lg"
                          >
                            My Orders
                          </Link>
                        </div>
                        <div className="py-2 text-sm  ">
                          <Link
                            href="#"
                            onClick={handleLogout}
                            className="block px-4 py-2 hover:bg-[#E7EBFC]  hover:rounded-lg"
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
                        className="rounded-lg sm:px-5 sm:py-1 md:px-8 md:py-1.5 font-medium"
                      />
                    </Link>
                  </div>
                )}
              </div>

              <div className="lg:divide-x divide-[#D9D9D9] flex   md:ml-1 xl:ml-3  items-center">
                <div className="lg:mr-4">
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
                    <span className="absolute left-4 top-0 h-4 w-4 text-center rounded-full bg-red-600 px-1 text-xs font-bold text-white xl:left-3 ">
                      {books.length}
                    </span>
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
    </div>
  );
}
