"use client";

import "@styles/.nProgress.css";
import React, { useEffect } from "react";
import { redirect, usePathname, useSearchParams } from "next/navigation";
import useCartStore from "@store/cartStore";
import useWishlistStore from "@store/wishlistStore";
import useOrderStore from "@store/order";
import useTokenStore from "@store/token";
import Footer from "@components/common/Footer";
import Header from "@components/common/Header";
import nProgress from "nprogress";
import recentlyViewedStore from "@store/recentlyViewed";
import { simpleDecrypt, simpleEncrypt } from "@utils/helper";
import { setAuthToken } from "@api/get-token";

interface IProp {
  children: any;
}

export default function AppLayout({ children }: IProp) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const authToken = searchParams.get('auth_token');
  const rSlug = searchParams.get('r_slug');

  const handleAuthToken = () => {
    if (!authToken) return;
    const encrypted = simpleEncrypt(authToken);
    if(encrypted){
      const decrypted_token = simpleDecrypt(encrypted);
      if(decrypted_token) setAuthToken(decrypted_token);
      console.log("Auth Token Setup", decrypted_token);
    }

    if(rSlug){
      return redirect(rSlug)
    }

    return redirect("/");
  }

  useEffect(() => {
    handleAuthToken();
  }, [authToken]);

  useEffect(() => {
    useCartStore.persist.rehydrate();
    useWishlistStore.persist.rehydrate();
    useOrderStore.persist.rehydrate();
    useTokenStore.persist.rehydrate();
    recentlyViewedStore.persist.rehydrate()
  }, []);

  useEffect(() => {
    nProgress.start();
  }, [pathname]);

  useEffect(() => {
    nProgress.done();
  }, [searchParams]);

  return (
    <div className="font-family ">
      <Header />
      <React.StrictMode>
        <div>{children}</div>
      </React.StrictMode>
      <Footer />
    </div>
  );
}
