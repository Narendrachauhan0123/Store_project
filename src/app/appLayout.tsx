"use client";

import "@styles/.nProgress.css";
import React, { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import useCartStore from "@store/cartStore";
import useWishlistStore from "@store/wishlistStore";
import useOrderStore from "@store/order";
import useTokenStore from "@store/token";
import Footer from "@components/common/Footer";
import Header from "@components/common/Header";
import nProgress from "nprogress";
import recentlyViewedStore from "@store/recentlyViewed";
import { IUser } from "@interfaces/Order";

interface IProp {
  children: any;
}

export default function AppLayout({ children }: IProp) {

  useEffect(() => {
    useCartStore.persist.rehydrate();
    useWishlistStore.persist.rehydrate();
    useOrderStore.persist.rehydrate();
    useTokenStore.persist.rehydrate();
    recentlyViewedStore.persist.rehydrate()
    // const { wishlistPending, removeWishlistFromPending } = useWishlistStore.getState();

    // const fetchWishlistData = async () => {
    //   // if (token && wishlistPending.length) {
    //   //   wishlistPending.forEach(async (id: any) => {
    //   //     try {
    //   //       const res = await http.post(`frontend/wishlist/toggle`, {
    //   //         id: id,
    //   //         toggle: true,
    //   //       });
    //   //       removeWishlistFromPending(id);
    //   //     } catch (error) {
    //   //       console.error("Error making POST request:", error);
    //   //     }
    //   //   });
    //   // }
    // };

    // fetchWishlistData();
  }, []);

  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    nProgress.start();
  }, [pathname]);

  useEffect(() => {
    nProgress.done();
  }, [searchParams]);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);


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
