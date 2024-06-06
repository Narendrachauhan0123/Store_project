import React from "react";
import Image from "next/image";
import { CartWithBackground, WishList } from "@Icons/index";
import Link from "next/link";
import recentlyViewedStore from "@store/recentlyViewed";
import ReactStarRatings from "react-star-ratings";
import useCartStore from "@store/cartStore";
import WishlistFunctionality from "@components/wishlistFunctionality";
import { generateCartItem } from "@utils/generate-cart-item";
import { message } from "antd";

interface IBookCard {
  bookTitle: string;
  mrp_price: string | number;
  selling_price: string | number;
  book?: any;
  slug: string;
  id: number;
  rating?: number;
  apiData?: any[];
  image?: string;
}

const BookCard = ({
  bookTitle,
  mrp_price,
  selling_price,
  book,
  slug,
  id,
  rating,
  apiData,
  image,
}: IBookCard) => {
  const { addToViewed } = recentlyViewedStore((state: any) => state);

  const handleAddToView = (data: any) => {
    addToViewed(data, id);
  };

  const { addToCart } = useCartStore((state: any) => state);

  const handleAddToCart = async (e:any) => {
    e.preventDefault();
    const item = generateCartItem(book, 1);
    addToCart(item, 1);
    message.success("Book added to cart");
    localStorage.setItem("ACTIVE_TAB", "1");
  };

  return (
    <div className="">
      <div className="border border-transparent  hover:border-[#2E3192] rounded-xl card-onhover   overflow-hidden">
        <Link href={`/products/${slug}`} onClick={() => handleAddToView(book)}>
          <div className="relative  bg-[#F6F7FB] ">
            <div className="absolute items-center p-1.5 hidden card-functions">
              <div className="mr-1" onClick={handleAddToCart}>
                <CartWithBackground />
              </div>

              <WishlistFunctionality
                product_id={id}
                apiData={apiData}
                wishlistIcon={
                  <div className="w-5 h-5">
                    <WishList />
                  </div>
                }
              />
            </div>
            <div className="flex justify-center pt-5 pb-2 lg:pb-4 lg:pt-7">
              <Image
                src={image!}
                referrerPolicy="no-referrer"
                alt="book"
                width={0}
                height={0}
                className=" w-28 h-36 sm:h-28 sm:w-20 md:h-40 md:w-28 lg:h-44 lg:w-36 xl:h-52 xl:w-36 2xl:h-56 2xl:w-40 text-black"
              />
            </div>

            <div className="viewdetail-button hidden absolute  justify-center w-full bottom-3">
              {/* <Link
              href={`/shop/${slug}/product-detail?id=${id}`}
              onClick={() => handleAddToView(book)}
            > */}
              <button className="text-white bg-[#08D15F] rounded-xl py-1.5 px-2.5 text-xs font-medium">
                View Details
              </button>
              {/* </Link> */}
            </div>
          </div>
          <div className="px-3 border-b  border-l border-r border-[#EAEAEA] rounded-bl-xl rounded-br-xl ">
            <div className="pt-4 pb-3">
              <h3 className="line-clamp-3 font-bold text-sm md:text-base text-[#2E3192] min-h-[3.8rem] md:min-h-[4.5rem]">
                {bookTitle}
              </h3>

              <div className="my-3">
                <ReactStarRatings
                  rating={rating}
                  starRatedColor="#E9A426"
                  starEmptyColor="#C4C4C4"
                  numberOfStars={5}
                  starDimension="15px"
                  starSpacing="2px"
                />
              </div>

              <div className=" flex items-center  mt-2 ">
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
        </Link>
      </div>
    </div>
  );
};

export default BookCard;
