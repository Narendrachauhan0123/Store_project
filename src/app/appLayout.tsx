"use client";

import React, { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import useCartStore from "@store/cartStore";
import useOrderStore from "@store/order";
import useTokenStore from "@store/token";
import Footer from "@components/common/Footer";
import Header from "@components/common/Header";
import recentlyViewedStore from "@store/recentlyViewed";
import { getTokenLocal, setAuthToken } from "@api/get-token";
import { AppProgressBar as ProgressBar } from "next-nprogress-bar";
import { STATIC_END_POINT } from "@utils/baseUrl";
import { useWishlistDataQuery } from "@api/wishlist/getWishlist";
import useWishlistStore from "@store/wishlistStore";

interface IProp {
  children: any;
}

export default function AppLayout({ children }: IProp) {
  const searchParams = useSearchParams();
  const authToken = searchParams.get("auth_token");
  const rSlug = searchParams.get("r_slug");
  const { data: wishlistData } = useWishlistDataQuery();
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlistStore(
    (state) => state
  );

  const handleAuthToken = () => {
    if (!authToken) return;
    setAuthToken(authToken);
    // const encrypted = simpleEncrypt(authToken);
    // const decrypted_token = simpleDecrypt(authToken);
    // if (decrypted_token) setAuthToken(decrypted_token);
    if (rSlug && getTokenLocal()) {
      return window.location.assign(STATIC_END_POINT + "/" + rSlug);
    }
    return window.location.assign(STATIC_END_POINT);
  };

  const handleWishlistData = () => {
    if (!wishlistData) {
      wishlist.forEach((id) => removeFromWishlist(id));
      return;
    }
    const wishlistProductIds = wishlistData.map((datum) => datum.product_id);
    const newItems = wishlistProductIds.filter(
      (productId) => !wishlist.includes(productId)
    );
    newItems.forEach(addToWishlist);
    const removeItems = wishlist.filter(
      (productId) => !wishlistProductIds.includes(productId)
    );
    removeItems.forEach(removeFromWishlist);
  }

  useEffect(() => {
    handleAuthToken();
  }, [authToken]);

  useEffect(() => {
    useCartStore.persist.rehydrate();
    useOrderStore.persist.rehydrate();
    useTokenStore.persist.rehydrate();
    useWishlistStore.persist.rehydrate();
    recentlyViewedStore.persist.rehydrate();
  }, []);


  useEffect(() => {
    handleWishlistData()
  }, [wishlistData]);

  return (
    <div className="font-family">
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
