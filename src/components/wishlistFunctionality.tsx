"use client";

import React, { useContext, useEffect } from "react";
import { WishlistFill, WishList } from "@Icons/index";
import { toast } from "react-toastify";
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

  const [auth] = useContext(AuthContext);
  const router = useRouter();


  useEffect(() => {
    console.log(router);
  }, [router]);

  const handleWishlist = async (id: number, e: any) => {
    // e.preventDefault();
    // if (auth?.token) {
    //   try {
    //     const existingWishlistItem = apiData.find(
    //       (wishlist: any) => wishlist?.products?.id === id
    //     );
    //     // console.log(product_id);
    //     // console.log(apiData);

    //     if (existingWishlistItem) {
    //       const [res] = await privateApi(
    //         "/wishlist/toggle",
    //         body({ product_id: id, toggle: false }),
    //         { method: "POST" }
    //       );
    //       if (res) {
    //         router.refresh();
    //         toast.success("Book removed from wishlist");
    //       }
    //     } else {
    //       console.log(id);
    //       const [res] = await privateApi(
    //         "/wishlist/toggle",
    //         body({ product_id: id, toggle: true }),
    //         { method: "POST" }
    //       );
    //       if (res) {
    //         router.refresh();
    //         toast.success("Book added to wishlist");
    //       }
    //     }
    //     router.refresh();
    //   } catch (error: any) {
    //     toast.error("something went wrong");
    //   }
    // } else {
    //   router.push("/login");
    // }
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
