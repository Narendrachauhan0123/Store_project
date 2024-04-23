"use client";
import React, { useContext, useEffect, useRef, useState } from "react";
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
import SearchBar from "./searchBar";
import { LOGOUT_MENU } from "utils/constant";
import { UpdateProfile } from "interfaces";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { removeAuth } from "auth/server";
import { useAuth } from "auth/useAuth";
import { AuthContext } from "auth/provider";
import { privateApi } from "api/privateApi";
import { getAuth } from "auth";
import { toast } from "react-toastify";

interface IHeaderProps {
  user: UpdateProfile | undefined;
}

export default function Header({  }: IHeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showMarquee, setShowMarquee] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  // const auth = useAuth()
  const [auth,setAuth] = useContext(AuthContext);
  // console.log(auth?.token)

  // const { token, removeToken } = useTokenStore();

  const router = useRouter();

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
        toast.success("Please wait while Logging out",{delay:10});
        setDropdownOpen(false);
        const res = await privateApi("auth/logout",{ method:'POST' })
        localStorage.clear()
        toast.success("Logged Out successfully!");
        removeAuth()
        setAuth(null)
        router.refresh()
      }
    } catch (error) {

      console.log("error",error);
    }
  };


  // console.log({auth},"client component")
  
  return (
    <>
      <div className="grid-rows grid hidden sm:block">
        {showMarquee && (
          <div className="grid grid-cols-12 bg-[#EEEEEE] text-center">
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
        <div className=" flex  items-center bg-white header-shadow md:h-28">
          <div className="mx-3 lg:mx-auto grid w-full grid-cols-12  lg:w-10/12 ">
            <div className="col-start-1 col-end-5 flex sm:col-start-1  sm:col-end-3">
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
                  {auth?.token ? (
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
                              {auth.user?.name}
                            </p>
                            <span className="text-sm text-indigo-900">
                              {auth.user?.email}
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
                  <Image
                    src="/images/logo.svg"
                    alt="logo"
                    width={150}
                    height={150}
                  />
                </div>
              </Link>
            </div>

            <SearchBar />

            <div className=" col-start-10 col-end-13 ml-8 self-center  sm:col-start-8 sm:col-end-13 md:col-start-9 md:col-end-13 lg:col-start-9 lg:col-end-13 xl:col-start-10 xl:col-end-13">
              <div className="flex justify-end  px-0 ">
                <div className="flex items-center pr-3 sm:hidden">
                  <div>
                    <MobileSearch />
                  </div>
                </div>

                <div className="grid  items-center justify-items-center pr-3 md:pr-4 lg:pr-6">
                  <Link href="/my-wishlist">
                    <WishList />
                  </Link>
                  {/* <p className="header-text hidden text-[#616161] font-semibold lg:block">
                    My Wishlist
                  </p> */}
                </div>

                <div className=" pr-5 grid items-center justify-items-center">
                  <Link href="/cart" className="relative ">
                    <span className="absolute left-4 top-0 h-4 w-4 text-center rounded-full bg-red-600 px-1 text-xs font-bold text-white xl:left-4  ">
                      {books.length}
                    </span>
                    <Cart />
                  </Link>
                  {/* <p className="header-text hidden text-[#616161] font-semibold lg:block  ">
                    My Cart
                  </p> */}
                </div>

                {auth?.token ? (
                  <div className="z-10 hidden sm:block">
                    <button
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      type="button"
                      ref={buttonRef}
                      className="flex items-center rounded-lg  border border-[#DBDDFF] bg-white px-2 py-2"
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
                        className="absolute w-44 divide-y divide-gray-100 rounded-lg bg-white shadow"
                      >
                        <div className="py-2 text-sm">
                          <Link
                            href="/my-profile"
                            onClick={() => {console.log("clicked");setDropdownOpen(false)}}
                            className="block px-4 py-2 hover:bg-[#E7EBFC] hover:mx-3 hover:rounded-lg"
                          >
                            My Profile
                          </Link>
                        </div>
                        <div className="py-2 text-sm ">
                          <Link
                            href="/saved-addresses"
                            onClick={() => setDropdownOpen(false)}
                            className="block px-4 py-2 hover:bg-[#E7EBFC] hover:mx-3 hover:rounded-lg"
                          >
                            Saved Address
                          </Link>
                        </div>

                        <div className="py-2 text-sm ">
                          <Link
                            href="/my-orders"
                            onClick={() => setDropdownOpen(false)}
                            className="block px-4 py-2 hover:bg-[#E7EBFC] hover:mx-3 hover:rounded-lg"
                          >
                            My Orders
                          </Link>
                        </div>
                        <div className="py-2 text-sm  ">
                          <Link
                            href="#"
                            onClick={handleLogout}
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
                        className="rounded-lg sm:px-5 sm:py-1 md:px-8 md:py-1.5 font-medium"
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
