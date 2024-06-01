"use client";

import React, { useContext } from "react";
import { WishlistFill, WishList } from "@Icons/index";
import { toast } from "react-toastify";
import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import { AuthContext } from "@auth/provider";
import { useRouter } from "next/navigation";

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
  // const { token } = useTokenStore.getState();

  // const {
  //   wishlistBooks,
  //   addToWishlist,
  //   removeFromWishlist,
  //   wishlistPending,
  //   setWishlistPendingItem,
  //   removeWishlistFromPending,
  // } = useWishlistStore();

  // const handleWishlistAction = async (id: number) => {
  //   if (token) {
  //     try {
  //       const existingWishlistItem = apiData.find(
  //         (wishlist: any) => wishlist.id === id
  //       );
  //       if (existingWishlistItem) {
  //         await privateApi(
  //           "frontend/wishlist/toggle",
  //           body({ product_id: id, toggle: false }),
  //           { method: "POST" }
  //         );
  //         toast.success("Book removed from wishlist");
  //       } else {
  //         await privateApi(
  //           "frontend/wishlist/toggle",
  //           body({ product_id: id, toggle: true }),
  //           { method: "POST" }
  //         );
  //         toast.success("Book added to wishlist");
  //       }
  //       reload();
  //     } catch (error: any) {
  //       console.error("Error adding item to cart:", error.message);
  //       toast.error("something went wrong");
  //     }
  //   } else {
  //     const isBookInWishlist = wishlistBooks.some(
  //       (wishlistBook) => wishlistBook.id === id
  //     );
  //     if (isBookInWishlist) {
  //       removeFromWishlist(id);
  //       removeWishlistFromPending(id);
  //       toast.success("Book removed from wishlist");
  //     } else {
  //       addToWishlist(book);
  //       setWishlistPendingItem(id);
  //       toast.success("Book added to wishlist");
  //     }
  //   }
  // };

  const [auth] = useContext(AuthContext);
  const router = useRouter();

  const handleWishlist = async (id: number, e: any) => {
    e.preventDefault();
    if (auth?.token) {
      try {
        const existingWishlistItem = apiData.find(
          (wishlist: any) => wishlist?.products?.id === id
        );
        console.log(product_id);
        console.log(apiData);

        if (existingWishlistItem) {
          const [res] = await privateApi(
            "/wishlist/toggle",
            body({ product_id: id, toggle: false }),
            { method: "POST" }
          );
          if (res) {
            router.refresh();
            toast.success("Book removed from wishlist");
          }
        } else {
          console.log(id);
          const [res] = await privateApi(
            "/wishlist/toggle",
            body({ product_id: id, toggle: true }),
            { method: "POST" }
          );
          if (res) {
            router.refresh();
            toast.success("Book added to wishlist");
          }
        }
        router.refresh();
      } catch (error: any) {
        toast.error("something went wrong");
      }
    } else {
      router.push("/login");
    }
  };

  return (
    <>
      <div
        className="cursor-pointer"
        onClick={(e) => handleWishlist(product_id, e)}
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
