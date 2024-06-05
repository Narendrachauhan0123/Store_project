"use client";

import React, { useContext, useEffect } from "react";
import { useWishlistDataQuery } from "@api/wishlist/getWishlist";
import WishlistGridPagination from "./wishlistGridPagination";
import { redirectToLogin } from "@utils/helper";
import { AuthContext } from "@auth/provider";

const WishlistPage = () => {
  const { data: wishlist } = useWishlistDataQuery();
  const { isAuthenticated} = useContext(AuthContext);

  useEffect(() => {
    if(!isAuthenticated) return window.location.assign(redirectToLogin("my-wishlist"));
  }, [])
  
  return <WishlistGridPagination wishlistData={wishlist!} />;
};

export default WishlistPage;
