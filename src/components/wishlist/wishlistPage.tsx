"use client";

import React, { useEffect } from "react";
import { useWishlistDataQuery } from "@api/wishlist/getWishlist";
import WishlistGridPagination from "./wishlistGridPagination";

const WishlistPage = () => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  const { data: wishlist } = useWishlistDataQuery();

  return <WishlistGridPagination wishlistData={wishlist!} />;
};

export default WishlistPage;
