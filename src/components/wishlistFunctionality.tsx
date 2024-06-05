"use client";

import React, { useContext, useEffect } from "react";
import { WishlistFill, WishList } from "@Icons/index";
import { toast } from "react-toastify";
import { AuthContext } from "@auth/provider";
import { redirect, useRouter } from "next/navigation";
import { redirectToLogin } from "@utils/helper";
import http from "@api/http";
import { API_ENDPOINTS } from "@api/api-endpoints";

interface IAddWishlist {
  product_id: number;
  apiData: any;
  wishlistIcon: any;
}

const WishlistFunctionality = ({
  product_id,
  apiData,
  wishlistIcon,
}: IAddWishlist) => {

  const { isAuthenticated } = useContext(AuthContext);
  const router = useRouter();

  const handleWishlist = async (id: number, toggle: "add" | "delete" = "add") => {
    if (isAuthenticated) {
      try {
        http.post(API_ENDPOINTS.WISHLIST + "/toggle", {
          product_id: id,
          toggle: toggle
        })
        router.refresh();
      } catch (error: any) {
        toast.error("something went wrong");
      }
    } else {
      return window.location.assign(redirectToLogin("my-wishlist"));
    }
  };

  return (
    <>
      <div
        className="cursor-pointer"
        onClick={(e) => handleWishlist(product_id, "add")}
      >
        {apiData &&
          apiData?.some(
            (wishlist: any) => wishlist?.products?.id === product_id
          ) ? (
          <WishlistFill />
        ) : (
          <div>{wishlistIcon}</div>
        )}
      </div>
    </>
  );
};

export default WishlistFunctionality;
