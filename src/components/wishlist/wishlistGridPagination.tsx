import { EmptyWishlist } from "@Image/index";
import { useAuth } from "@auth/useAuth";
import Empty from "@components/Empty";
import BookCard from "@components/cards/bookCard";
import {  Wishlist } from "@interfaces/Wishlist";
import Image from "next/image";
import React from "react";

const WishlistGridPagination = ({ wishlistData }: { wishlistData : Wishlist[] }) => {
    const auth = useAuth();
    // console.log(wishlistData)
  return (
    <Empty
      isEmpty={wishlistData.length===0}
      EmptyComponent={
        <div className="mb-40">
          <div>
            <Image
              src={EmptyWishlist}
              className="w-96 h-96 "
              width={0}
              height={0}
              alt="empty wishlist "
            />
          </div>
          <div className="ml-10">
            <h1 className="text-2xl font-bold">No Favorites</h1>
            <div className="mt-2 text-gray-500">
              <p>You have nothing on your list yet</p>
              <p>Its never too lateto change it :)</p>
            </div>
          </div>
        </div>
      }
    >
      <div className="mb-7   pb-12 pt-10 ">
        <h2 className="mb-9 text-3xl font-semibold">My Wishlist</h2>
        <div className="mb-16 mt-5 grid grid-cols-2  gap-x-4 lg:gap-x-8 2xl:gap-x-16 gap-y-8 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 ">
          {auth?.token &&
            wishlistData?.map((book:Wishlist, index: number) => {
              return (
                <BookCard
                  key={index}
                  bookTitle={book.products.name}
                  mrp_price={book.products.mrp_price}
                  selling_price={book.products.price}
                  book={book.products}
                  slug={book.products.slug}
                  id={book.product_id}
                  // rating={Number(book.review_average)}
                  apiData={wishlistData}
                  image={book.products.cover}
                />
              );
            })}
        </div>
      </div>
    </Empty>
  );
};

export default WishlistGridPagination;
