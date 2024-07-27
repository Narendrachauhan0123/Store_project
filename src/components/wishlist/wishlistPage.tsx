"use client";

import React, { useContext, useEffect } from "react";
import WishlistGridPagination from "./wishlistGridPagination";
import { redirectToLogin } from "@utils/helper";
import { AuthContext } from "@auth/provider";
import { useWishlistProductsQuery } from "@api/product/get-wishlist-product";
import { useSearchParams } from "next/navigation";

const WishlistPage = () => {
  const { data: wishlist } = useWishlistProductsQuery();
  const { isAuthenticated } = useContext(AuthContext);
  const searchParams = useSearchParams();
  const authToken = searchParams.get("auth_token");
  // useEffect(() => {
  //   if (authToken) return;
  //   if (isAuthenticated === false)
  //     return window.location.assign(redirectToLogin("my-wishlist"));
  // }, [authToken,isAuthenticated]);


  return <WishlistGridPagination wishlistData={wishlist!} />;
};

export default WishlistPage;
