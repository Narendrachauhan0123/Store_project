"use client";

import React, { useContext, useEffect } from "react";
import WishlistGridPagination from "./wishlistGridPagination";
import { redirectToLogin } from "@utils/helper";
import { AuthContext } from "@auth/provider";
import { useWishlistProductsQuery } from "@api/product/get-wishlist-product";

const WishlistPage = () => {
  const { data: wishlist } = useWishlistProductsQuery();
  const { isAuthenticated} = useContext(AuthContext);

  useEffect(() => {
    if(isAuthenticated === false) return window.location.assign(redirectToLogin("my-wishlist"));
  }, [])
  
  return <WishlistGridPagination wishlistData={wishlist!} />;
};

export default WishlistPage;
