"use client";

import "@styles/.nProgress.css";
import React, { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import useCartStore from "@store/bookStore";
import useWishlistStore from "@store/wishlistStore";
import useApiCartStore from "@store/cartStore";
import useOrderStore from "@store/order";
import api from "@api/dynamic";
import useTokenStore from "@store/token";
import Footer from "@components/common/Footer";
import Header from "@components/common/Header";
import nProgress from "nprogress";
import { IUser } from "@auth/provider";
import CategoryHeader from "@components/categoryHeader";
import recentlyViewedStore from "@store/recentlyViewed";
import {  IHeader } from "@interfaces/index";

interface IProp {
  children: any;
  tokenValue: any;
  user?: IUser;
  category:IHeader[]
}

export default function AppLayout({ children, tokenValue, user,category }: IProp) {
  useEffect(() => {
    const { token, addToken } = useTokenStore.getState();
    if (!token) {
      addToken(tokenValue);
    }
  }, [tokenValue]);

  useEffect(() => {
    useCartStore.persist.rehydrate();
    useWishlistStore.persist.rehydrate();
    useApiCartStore.persist.rehydrate();
    useOrderStore.persist.rehydrate();
    useTokenStore.persist.rehydrate();
    recentlyViewedStore.persist.rehydrate()
    const { wishlistPending, removeWishlistFromPending } =
      useWishlistStore.getState();
    const { token } = useTokenStore.getState();

    const fetchWishlistData = async () => {
      if (token && wishlistPending.length) {
        wishlistPending.forEach(async (id: any) => {
          try {
            const res = await api.post(`frontend/wishlist/toggle`, {
              id: id,
              toggle: true,
            });
            removeWishlistFromPending(id);
          } catch (error) {
            console.error("Error making POST request:", error);
          }
        });
      }
    };

    fetchWishlistData();
  }, []);

  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isLogin = pathname === "/login";
  const isRegister = pathname === "/register";

  useEffect(() => {
    nProgress.start();
  }, [pathname]);
  useEffect(() => {
    nProgress.done();
  }, [searchParams]);

  useEffect(() => {
    window.scrollTo({
      top:0,
      behavior: "smooth",
    });
  }, []);


  return (
    <div className="font-family ">
      <div className="w-full">
        {!isLogin && !isRegister && <Header user={user} />}
        {!isLogin && !isRegister && <CategoryHeader category={category} />}
      </div>
      <React.StrictMode>
        <div className="">{children}</div>
      </React.StrictMode>
      {!isLogin && !isRegister && <Footer />}
    </div>
  );
}
