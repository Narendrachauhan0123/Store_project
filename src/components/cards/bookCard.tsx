import React from "react";
import Image from "next/image";
import {
  AddCart,
  CartWithBackground,
  NotCart,
  OutOfStockCart,
  WishList,
} from "@Icons/index";
import Link from "next/link";
import recentlyViewedStore from "@store/recentlyViewed";
import ReactStarRatings from "react-star-ratings";
import useCartStore from "@store/cartStore";
import WishlistFunctionality from "@components/wishlistFunctionality";
import { generateCartItem } from "@utils/generate-cart-item";
import { message } from "antd";
import { DemoImage } from "@public/images";
import { IProduct } from "@interfaces/Product";

interface IBookCard {
  bookTitle?: string;
  mrp_price: string | number;
  selling_price: string | number;
  book: IProduct;
  slug: string;
  id: number;
  rating?: number;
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
  image,
}: IBookCard) => {
  const { addToViewed } = recentlyViewedStore((state: any) => state);

  const handleAddToView = (data: any) => {
    addToViewed(data, id);
  };

  const { products, addToCart, removeFromCart } = useCartStore(
    (state: any) => state
  );

  const isInCart = products.some((product: any) => product.id === id);

  const handleAddToCart = async () => {
    console.log(id);
    if (book.stock! > 0) {
      const item = generateCartItem(book, 1);
      const cart = { ...item, id: id };
      addToCart(cart, 1);
      message.success("Book added to cart");

      // localStorage.setItem("ACTIVE_TAB", "1");
    } else {
      message.success("Book added to cart");
      console.log("no-stock");
    }
  };

  return (
    <div className="">
      <div className="border border-transparent  hover:border-[#2E3192] rounded-xl card-onhover   overflow-hidden">
        <Link href={`/products/${slug}`} onClick={() => handleAddToView(book)}>
          <div className="relative  bg-[#F6F7FB] ">
            {book.stock! > 0 ? (
              <>
                <div className="absolute items-center p-1.5 hidden card-functions">
                  <div
                    className="mr-1"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleAddToCart();
                    }}
                  >
                    {isInCart ? <AddCart /> : <NotCart />}
                  </div>

                  <WishlistFunctionality product_id={id} />
                </div>
              </>
            ) : (
              <>
                <div
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  className="absolute items-center p-1.5 hidden  card-functions !cursor-not-allowed"
                >
                  <OutOfStockCart />{" "}
                </div>

                <div className="absolute right-0 top-3 text-sm font-bold px-4 py-2 hidden card-functions text-[#580000] bg-[#FAD1D1] rounded-tl-xl rounded-bl-xl">
                  Out of Stock
                </div>
              </>
            )}

            <div className="flex justify-center pt-10 md:pt-8 pb-4 lg:pt-10">
              <Image
                src={image!}
                onError={(error) => {
                  return (error.currentTarget.src = DemoImage);
                }}
                referrerPolicy="no-referrer"
                alt="book"
                width={0}
                height={0}
                className="w-28 h-36 sm:h-28 sm:w-20 md:h-36 md:w-28 lg:h-40 lg:w-36 xl:h-44 xl:w-36 2xl:w-36 "
                loading="lazy"
              />
            </div>

            <div className="viewdetail-button hidden absolute justify-center w-full bottom-3">
              <button className="text-white bg-[#08D15F] rounded-xl py-1.5 px-2.5 text-xs font-medium">
                View Details
              </button>
            </div>
          </div>
          <div className="px-3 border-b  border-l border-r border-[#EAEAEA] rounded-bl-xl rounded-br-xl ">
            <div className="pt-4 pb-3">
              <h3 className="line-clamp-2 font-bold text-sm text-[#2E3192] min-h-[2.7rem] md:min-h-[3.5rem]">
                {bookTitle}
              </h3>

              <div className="mt-2">
                <ReactStarRatings
                  rating={rating}
                  starRatedColor="#E9A426"
                  starEmptyColor="#C4C4C4"
                  numberOfStars={5}
                  starDimension="15px"
                  starSpacing="2px"
                />
              </div>

              {mrp_price === selling_price ? (
                <p className="font-normal text-[#151875] text-sm mt-3">
                  &#8377;{Number(selling_price)}
                </p>
              ) : (
                <div className=" flex items-center mt-3">
                  <p className=" text-[#757575] text-sm font-normal line-through ">
                    &#8377;{Number(mrp_price)}
                  </p>
                  <p className="font-normal text-[#151875] text-sm px-3">
                    &#8377;{Number(selling_price)}
                  </p>

                  <p className="saveprice-onhover text-[#249B3E] text-sm font-medium hidden sm:block">
                    Save - &#8377;{Number(mrp_price) - Number(selling_price!)}
                  </p>
                </div>
              )}

              {/* <p className="mt-2 saveprice-onhover text-[#249B3E] text-sm font-medium block sm:hidden">
                Save - &#8377;{Number(mrp_price) - Number(selling_price!)}
              </p> */}
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default BookCard;
