"use client";

import React, { memo, useContext } from "react";
import { WishlistEmpty, WishlistFill } from "@Icons/index";
import { AuthContext } from "@auth/provider";
import http from "@api/http";
import { API_ENDPOINTS } from "@api/api-endpoints";
import { message } from "antd";
import useWishlistStore from "@store/wishlistStore";
import { useRouter } from "next/navigation";

interface IAddWishlist {
  product_id: number;
}

const WishlistFunctionality = ({ product_id }: IAddWishlist) => {
  const { isAuthenticated, wishlistProductIds } = useContext(AuthContext);
  const { wishlist } = useWishlistStore((state) => state);

  const router = useRouter();

  const handleWishlist = async (
    id: number,
    toggle: "add" | "delete" = "add",
    e: any
  ) => {
    e.preventDefault();
    if (isAuthenticated) {
      try {
        const isItemWishlist = wishlist.some((datumId) => datumId === id);
        const action = isItemWishlist ? "delete" : "add";
        const messageText = isItemWishlist ? "removed from" : "added to";

        const { data } = await http.post(API_ENDPOINTS.ADD_TO_WISHLIST, {
          product_id: id,
          toggle: action,
        });

        if (data) {
          message.success(`Product ${messageText} your wishlist`);
        }

        router.refresh();
      } catch (error) {
        message.error("Something went wrong");
      }
    }
  };

  return (
    <>
      <div
        className="cursor-pointer"
        onClick={(e) => handleWishlist(product_id, "add", e)}
      >
        {wishlist?.find((p) => p == product_id) ? (
          <WishlistFill />
        ) : (
          <WishlistEmpty />
        )}
      </div>
    </>
  );
};

export default memo(WishlistFunctionality);
