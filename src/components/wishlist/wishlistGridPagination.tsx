"use client";

import { EmptyWishlist } from "@Image/index";
import Empty from "@components/Empty";
import BookCard from "@components/cards/bookCard";
import { IWishlist} from "@interfaces/Wishlist";
import Image from "next/image";

const WishlistGridPagination = ({ wishlistData }: { wishlistData: IWishlist[] }) => {
  // console.log(wishlistData)
  return (
    <Empty
      isEmpty={wishlistData?.length === 0}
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
      <div className="mb-7 pb-12 pt-10 ">
        <h2 className="mb-9 text-3xl font-semibold">My Wishlist</h2>
        <div className="mb-16 mt-5 grid gap-x-4 gap-y-8 md:gap-y-14 lg:gap-y-20 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-5">
          {wishlistData?.map((item: IWishlist, index: number) => {
            return item.product ? <BookCard
              key={index}
              bookTitle={item?.product?.name}
              mrp_price={item.product.mrp_price!}
              selling_price={item.product.price.toString()!}
              book={item.product}
              slug={item.product.slug!}
              id={item.product.id}
              image={item.product.cover}
            /> : <></>
          })}
        </div>
      </div>
    </Empty>
  );
};

export default WishlistGridPagination;
