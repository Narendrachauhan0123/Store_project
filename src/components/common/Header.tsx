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
import Navbar from "./navbar";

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

  return (
    <div className="w-full ">
      {!isScrollDown && (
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
      )}

      {!isScrollDown ? <Navbar /> : <Navbar isScroll />}
    </div>
  );
}
