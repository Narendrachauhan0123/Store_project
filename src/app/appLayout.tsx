"use client";

import React, { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import useCartStore from "@store/cartStore";
import useWishlistStore from "@store/wishlistStore";
import useOrderStore from "@store/order";
import useTokenStore from "@store/token";
import Footer from "@components/common/Footer";
import Header from "@components/common/Header";
import recentlyViewedStore from "@store/recentlyViewed";
import { simpleDecrypt, simpleEncrypt } from "@utils/helper";
import { setAuthToken } from "@api/get-token";
import { AppProgressBar as ProgressBar } from 'next-nprogress-bar';

interface IProp {
  children: any;
}

export default function AppLayout({ children }: IProp) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const authToken = searchParams.get('auth_token');
  const rSlug = searchParams.get('r_slug');

  const handleAuthToken = () => {
    if (!authToken) return;
    // const encrypted = simpleEncrypt(authToken);
    // if (encrypted) {
    //   const decrypted_token = simpleDecrypt(encrypted);
    //   if (decrypted_token) setAuthToken(decrypted_token);
    // }
    const decrypted_token = simpleDecrypt(authToken);
    if (decrypted_token) setAuthToken(decrypted_token);
    if (rSlug) {
      return router.replace(rSlug);
    }
    return router.replace("/");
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

  return (
    <div className="font-family ">
      <Header />
      <React.StrictMode>
        <div>{children}</div>
        <ProgressBar
          height="4px"
          color="#031287"
          options={{ showSpinner: false }}
          shallowRouting
        />
      </React.StrictMode>
      <Footer />
    </div>
  );
}
