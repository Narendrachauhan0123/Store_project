"use client";

import React from "react";
import { Delete } from "@Icons/index";
import ReactStarRatings from "react-star-ratings";
import CartFunctionality from "@components/cartFunctionality";
import Button from "@components/customButton";
import WishlistFunctionality from "@components/wishlistFunctionality";
import { PopularProduct, Product, ProductData } from "@interfaces/index";
import { useRouter } from "next/navigation";

type CardType = "avatar" | "content" | "image" | "book" | "cart";

type IStyles = {
  className?: string;
};

interface IProps {
  type: CardType;
  title?: string;
  image?: string;
  icon?: any;
  content?: string;
  date?: string;
  rating?: number;
  heading?: string;
  avatar?: string;
  borderStyles?: IStyles;
  width?: string;
  height?: string;
  styleClass?: string;
  headingStyles?: IStyles;
  contentStyles?: IStyles;
  buttonStyles?: IStyles;
  backgroundColor?: string;
  button?: any;
  buttonType?: string;
  book?: ProductData | Product;
  subTitle?: any;
  cart?: PopularProduct;
  className?: string;
  formInput?: string;
  additionalData?: any;
  wishlistClick?: () => void;
  onClick?: () => void;
  incrementOnclick?: (id: number) => void;
  decrementOnclick?: (id: number) => void;
  subtotal?: number;
  quantity?: number;
  category?: boolean;
  id?: number;
  discount?: number;
  wishlist?: boolean;
  wishlistData?: any;
  reloadWishlist?: () => void;
}

export default function CustomCard(props: IProps) {
  const router = useRouter();

  const avatarCard = () => {
    const { styleClass = "mb-5 pl-4 py-5 h-full" } = props;
    return (
      <div
        className={`${props.borderStyles?.className} ${props.className} ${styleClass}`}
      >
        <div className="flex mb-3">
          <div className="grid items-center mr-5">
            <div className="rounded-3xl bg-[#020887] px-3.5 py-2 text-center text-xl font-semibold text-white">
              {props.avatar}
            </div>
          </div>
          <div>
            <h3 className="font-normal text-md">{props.heading}</h3>
            <p className="text-sm text-gray-600">{props.date}</p>
            <ReactStarRatings
              rating={props.rating}
              starRatedColor="gold"
              starEmptyColor="white"
              numberOfStars={5}
              starDimension="16px"
              starSpacing="2px"
            />
          </div>
        </div>
        <div className="flex items-center w-full pr-2 ">
          <p>{props.content}</p>
        </div>
      </div>
    );
  };

  const contentCard = () => {
    return (
      <div className={`${props.className} w-${props.width}`}>
        {props.icon && <div className="mb-5">{props.icon}</div>}
        <h1 className={`${props.headingStyles?.className} mb-6`}>
          {props.heading}
        </h1>
        {props.formInput && (
          <form className="w-full max-w-sm">
            <div className="flex items-center py-2 border-b border-gray-400">
              <input
                className="w-full px-2 py-1 mr-3 text-lg leading-tight text-center text-gray-400 bg-transparent border-none appearance-none focus:outline-none"
                type="text"
                placeholder={props.formInput}
              />
            </div>
          </form>
        )}
        <p className={`${props.contentStyles?.className} mb-5`}>
          {props.content}
        </p>
        {props.button && (
          <Button
            type={props.buttonType}
            name={props.button}
            className={`${props.buttonStyles?.className} `}
          />
        )}
        <div>{props.additionalData}</div>
      </div>
    );
  };

  const imageCard = () => {
    const { styleClass = "p-0 m-0 w-full" } = props;
    return props.title ? (
      <div>
        <div className="flex justify-center">
          {/* <img src={props.image} /> */}
        </div>
        <div className="text-center bg-white">
          <p className="font-semibold category-text">{props.title}</p>
        </div>
      </div>
    ) : (
      <div
        className={`${styleClass} grid justify-items-center items-center rounded-2xl bg-[#F8F8F8] `}
      >
        {/* <img
          className={`${props.width}  ${props.height}`}
          src={props.image}
          alt="Book"
        /> */}
        {/* <Image src={props.image!} alt="Book" width={350} height={350} style={{objectFit:"cover"}}  /> */}
      </div>
    );
  };

  const bookCard = () => {
    return props.category ? (
      <div
        className={` ${props.backgroundColor} ${props.borderStyles?.className} overflow-hidden   hover:border-indigo-700`}
      >
        <div className="relative pt-5 pb-2 bg-gray-100 lg:pb-2 lg:pt-5">
          <div className="flex justify-center">
            {/* <img
              src="/images/book-image.png"
              alt="book"
              className="h-36 w-28 sm:h-36 sm:w-28 md:h-36 md:w-28 lg:h-48 lg:w-36 xl:h-48 xl:w-36 2xl:h-56 2xl:w-40"
            /> */}
          </div>
          <div
            onClick={(e) => {
              e.preventDefault();
              props.wishlistClick && props.wishlistClick();
            }}
            className="absolute top-0 right-0 px-2 py-1 cursor-pointer md:text-md smaller-text md:px-3 md:py-2 lg:px-2 lg:py-2 lg:text-lg "
          >
            {/* <WishlistFunctionality
              book={props.book}
              product_id={props.book?.id!}
              apiData={props.wishlistData}
              reload={() => router.refresh()}
            /> */}
          </div>
        </div>
        <div className="px-4 py-2">
          <h3 className="font-semibold md:text-md smaller-text book-card-name lg:text-lg xl:text-xl">
            {props.book?.name}
          </h3>
          <p className="font-medium lg:text-md md:text-md smaller-text book-card-name">
            {(props.book as Product).product_category.slug}
          </p>
        </div>
        <hr className="h-0.5 border-t-0 bg-neutral-100 opacity-100" />
        <div
          className={`items-center justify-between px-3 py-2  ${
            props.wishlist ? "md:flex " : "md:flex lg:inline xl:flex"
          }`}
        >
          <div className="ml-3 md:ml-1.5 lg:ml-3 xl:ml-0">
            <span className="mr-2 font-semibold  smaller-text">
              &#8377;{Number((props.book as Product).selling_price).toFixed(2)}
            </span>
            <span className="ml-1 text-gray-500 line-through smaller-text sm:ml-1">
              &#8377;{Number((props.book as Product).mrp_price).toFixed(2)}
            </span>
            <p className="text-green-600 smaller-text sm:font-semibold ">
              Save - &#8377;{" "}
              {Number(
                parseInt((props.book as Product)?.mrp_price) -
                  parseInt((props.book as Product).selling_price)
              ).toFixed(2)}
            </p>
          </div>
          <div className="flex items-center ">
            <button
              onClick={(e) => {
                e.preventDefault();
                props.onClick && props.onClick();
              }}
              className={`${props.buttonStyles?.className}`}
            >
              <CartFunctionality
                buttonType="cart"
                buttonName="Add to Cart"
                className={`w-full text-sm `}
                data={props.book}
                id={props.book?.id!}
                quantity={props.quantity!}
                isOnClick
              />
            </button>
          </div>
        </div>
      </div>
    ) : (
      <div
        className={`${props.backgroundColor} ${props.borderStyles?.className} hover:box-shadow overflow-hidden  hover:border-indigo-700 `}
      >
        <div className="relative pt-5 pb-2 bg-gray-100 lg:pb-2 lg:pt-8">
          <div className="flex justify-center ">
            {/* <img
              src="/images/book-image.png"
              alt="book"
              className="w-24 h-28 sm:h-20 sm:w-20 md:h-36 md:w-28 lg:h-40 lg:w-36 xl:h-48 xl:w-36 2xl:h-56 2xl:w-40"
            /> */}
          </div>
          <div className="absolute top-0 right-0 px-2 py-1 text-lg font-bold text-white bg-indigo-800 rounded-tr-lg discount-text rounded-bl-3xl sm:text-sm md:px-3 md:py-2 lg:rounded-bl-xl lg:px-4 lg:py-3">
            {props.book?.discount}% <br />
            OFF
          </div>
        </div>
        <div className="px-4 py-2">
          <h3 className="md:text-md smaller-text book-card-name font-bold lg:text-lg xl:text-xl text-[#222]">
            {props.book?.name}
          </h3>
          <p className="md:text-md smaller-text book-card-name font-medium lg:text-lg xl:text-lg text-[#222]">
            {props.subTitle}
          </p>
        </div>
        <hr className="h-0.5 border-t-0 bg-neutral-100 opacity-100" />
        <div className="flex items-center justify-between px-3 py-2">
          <div>
            <span className="font-semibold  smaller-text sm:mr-2">
              &#8377;{Number(props.book?.selling_price!)}
            </span>
            <span className="smaller-text ml-1 text-[#797979] font-semibold line-through  sm:ml-1">
              &#8377;{Number((props.book as ProductData).mrp_price!)}
            </span>
          </div>
          <div>
            <p className="smaller-text mt-1 text-[#249B3E] sm:mt-0  font-bold">
              Save - &#8377;
              {Number((props.book as ProductData).mrp_price) -
                Number(props.book?.selling_price!)}
            </p>
          </div>
        </div>
      </div>
    );
  };

  const cartCard = () => {
    const { styleClass = "p-0 m-0" } = props;
    return (
      <div className={`${styleClass} ${props.borderStyles?.className} flex`}>
        <div className="flex w-4/12 sm:w-6/12 ">
          <div>
            {/* <img
              src="/images/book-image.png"
              alt="book-image"
              className="w-28"
            /> */}
          </div>
          <div className="items-center hidden sm:flex">
            <h2 className="ml-4  !line-clamp-2 flex !max-h-12 text-base font-medium lg:ml-2 xl:ml-4">
              {" "}
              {props.cart?.name}
            </h2>
          </div>
        </div>
        <div className="grid items-center w-3/12 justify-items-center sm:w-2/12 ">
          <div className="flex items-center px-4 py-1 border border-gray-300 rounded-lg justify-items-center lg:px-2 xl:px-4">
            <span
              className="mr-2 font-bold text-gray-900 cursor-pointer"
              onClick={() =>
                props.decrementOnclick && props.decrementOnclick(props.id!)
              }
            >
              -
            </span>
            <span className="mr-2 font-semibold text-gray-900">
              {props.quantity}
            </span>
            <span
              className="font-bold text-gray-900 cursor-pointer"
              onClick={() =>
                props.incrementOnclick && props.incrementOnclick(props.id!)
              }
            >
              +
            </span>
          </div>
        </div>
        <div className="grid items-center w-3/12 justify-items-center sm:w-2/12 ">
          <p className="mr-2 text-gray-600 ">
            {Number(props.cart?.selling_price).toFixed(2)}
          </p>
        </div>
        <div className="grid items-center w-2/12 justify-items-center sm:w-2/12 ">
          <p className="font-bold">&#8377;{props.subtotal}</p>
        </div>
        <div
          className="grid items-end cursor-pointer "
          style={{ width: "5%" }}
          onClick={props.onClick}
        >
          <Delete />
        </div>
      </div>
    );
  };

  switch (props.type) {
    case "avatar":
      return avatarCard();
    case "content":
      return contentCard();
    case "image":
      return imageCard();
    case "book":
      return bookCard();
    case "cart":
      return cartCard();
  }
}
