"use client";

import React, { Suspense, useEffect } from "react";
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
import { AppProgressBar as ProgressBar } from "next-nprogress-bar";
import { STATIC_END_POINT } from "@utils/baseUrl";

interface IProp {
  children: any;
}

export default function AppLayout({ children }: IProp) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const authToken = searchParams.get("auth_token");
  const rSlug = searchParams.get("r_slug");

  const handleAuthToken = () => {
    if (!authToken) return;
    setAuthToken(authToken);
    // const encrypted = simpleEncrypt(authToken);
    // const decrypted_token = simpleDecrypt(authToken);
    // if (decrypted_token) setAuthToken(decrypted_token);
    if (rSlug) {
      return window.location.assign(STATIC_END_POINT + rSlug);
    }
    return window.location.assign(STATIC_END_POINT);
  };

  useEffect(() => {
    handleAuthToken();
  }, [authToken]);

  useEffect(() => {
    useCartStore.persist.rehydrate();
    useOrderStore.persist.rehydrate();
    useTokenStore.persist.rehydrate();
    recentlyViewedStore.persist.rehydrate();
  }, []);

  return (
    <div className="font-family ">
      <Header />
      <React.StrictMode>
        <div>{children}</div>
        <Suspense>
          <ProgressBar
            height="4px"
            color="#031287"
            options={{ showSpinner: false }}
            shallowRouting
          />
        </Suspense>
      </React.StrictMode>
      <Footer />
    </div>
  );
}
