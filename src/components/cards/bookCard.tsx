import React from "react";
import CartFunctionality from "@components/cartFunctionality";
import WishlistFunctionality from "@components/wishlistFunctionality";
import Image from "next/image";
import CartWithBackground from "../../../public/icons/cartWithBackground";
import BookWishlist from "public/icons/wishlist/bookWishlist";

interface IBookCard {
  bookTitle: string;
  bookSubtitle: string;
  mrp_price: string;
  selling_price: string;
  data: any;
}

const BookCard = ({
  bookSubtitle,
  bookTitle,
  mrp_price,
  selling_price,
  data,
}: IBookCard) => {
  return (
    <div
      className={`card-onhover rounded-xl  overflow-hidden hover:border border-[#2E3192]`}
    >
      <div className="relative  bg-[#F6F7FB] ">
        <div className="absolute items-center p-1.5 hidden card-functions">
          <div className="mr-1">
            <CartWithBackground />
            {/* <CartFunctionality  /> */}
          </div>
          {/* <h1 className="text-black">h,j</h1> */}
          {/* <WishlistFunctionality  /> */}
        </div>
        <div className="flex justify-center pt-5 pb-2 lg:pb-4 lg:pt-7">
          <Image
            src="/images/book-image.png"
            alt="book"
            width={0}
            height={0}
            className="w-24 h-28 sm:h-20 sm:w-20 md:h-36 md:w-28 lg:h-40 lg:w-36 xl:h-48 xl:w-36 2xl:h-52 2xl:w-40"
          />
        </div>

        <div className="viewdetail-button hidden absolute  justify-center w-full bottom-3">
          <button className="text-white bg-[#08D15F] rounded-xl py-1.5 px-2.5 text-xs font-medium">
            View Details
          </button>
        </div>
      </div>
      <div className=" border-b  border-l border-r border-[#EAEAEA] rounded-bl-xl rounded-br-xl ">
        <div className="pt-4 pb-3">
          <h3 className=" book-card-name text-center font-bold text-xl text-[#2E3192]">
            {bookTitle}
          </h3>
          <p className=" book-card-name text-center font-medium text-lg text-[#2E3192] hover:text-[#000000] py-2">
            {bookSubtitle}
          </p>
          <div className=" flex items-center justify-center  ">
            <p className="font-normal text-[#151875] text-sm ">
              &#8377;{Number(selling_price)}
            </p>
            <p className=" text-[#757575] text-sm font-normal line-through px-3">
              &#8377;{Number(mrp_price)}
            </p>
            <p className="saveprice-onhover text-[#249B3E] text-sm font-medium">
              Save - &#8377;{Number(mrp_price) - Number(selling_price!)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
