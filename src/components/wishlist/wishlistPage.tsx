"use client";

import { useAuth } from "@auth/useAuth";
import Empty from "@components/Empty";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { toast } from "react-toastify";
import Image from "next/image";
import BookCard from "@components/cards/bookCard";
import { Wishlist } from "@interfaces/Wishlist";
import { useWishlistDataQuery } from "@api/wishlist/getWishlist";
import WishlistGridPagination from "./wishlistGridPagination";

interface IData {
  removeWishlist: any;
}

const WishlistPage = ({  removeWishlist }: IData) => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);
  const router = useRouter();
  const auth = useAuth();

  const { data: wishlist } = useWishlistDataQuery();

  const handleRemoveFromWishlist = (id: number) => {
    try {
      if (auth?.token) {
        removeWishlist(id);
        router.refresh();
        toast.success("Book removed from Wishlist");
      }
    } catch (error) {
      toast.error("Something went wrong ");
    }
  };

  return (
    // <>
    //   <Empty
    //     isEmpty={!(auth?.token && wishlistData?.length)}
    //     EmptyComponent={
    //       <div className="mb-40">
    //         <div>
    //           <Image
    //             src="images/empty-wishlist.png"
    //             className="w-96 h-96 "
    //             width={0}
    //             height={0}
    //             alt="empty wishlist "
    //           />
    //         </div>
    //         <div className="ml-10">
    //           <h1 className="text-2xl font-bold">No Favorites</h1>
    //           <div className="mt-2 text-gray-500">
    //             <p>You have nothing on your list yet</p>
    //             <p>Its never too lateto change it :)</p>
    //           </div>
    //         </div>
    //       </div>
    //     }
    //   >
    //     <div className="mb-7   pb-12 pt-10 ">
    //       <h2 className="mb-9 text-3xl font-semibold">My Wishlist</h2>
    //       <div className="mb-16 mt-5 grid grid-cols-2  gap-x-4 lg:gap-x-8 2xl:gap-x-16 gap-y-8 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 ">
    //         {auth?.token &&
    //           wishlistData?.map((book, index: number) => {
    //             return (
    //               <BookCard
    //                 key={index}
    //                 bookTitle={book.name}
    //                 mrp_price={book.mrp_price}
    //                 selling_price={book.price}
    //                 book={book}
    //                 slug={book.slug}
    //                 id={book.id}
    //                 // rating={Number(book.review_average)}
    //                 apiData={wishlistData}
    //                 image={book.cover}
    //               />
    //             );
    //           })}
    //       </div>
    //     </div>
    //   </Empty>
    // </>

    <WishlistGridPagination wishlistData={wishlist?.products!} />
  );
};

export default WishlistPage;
