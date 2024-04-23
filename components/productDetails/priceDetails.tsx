"use client";

import ReactStarRatings from "react-star-ratings";
import CartFunctionality from "components/cartFunctionality";
import DownArrow from "components/icons/navigation-arrow/downArrow";
import UpArrow from "components/icons/navigation-arrow/upArrow";
import ReverseCart from "components/icons/reverseCart";
import Tick from "components/icons/tick";
import { useState } from "react";
import { LANGUAGE } from "utils/constant";

export default function PriceDetails(data: any) {
    // console.log(data.data.reviews.length)

  const [selectedTag, setSelectedTag] = useState("Hindi");

  const [quantity, setQuantity] = useState(1);

  const handleIncrement = (quantity: any) => {
    if (quantity < data?.data.stock!) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = (quantity: any) => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <>
      <div className="mt-5 flex  items-center">
        <ReactStarRatings
          rating={4}
          starRatedColor="#E9A426"
          starEmptyColor="#C4C4C4"
          numberOfStars={5}
          starDimension="20px"
          starSpacing="2px"
        />
        <p className="pl-5 text-[#A2A6B0] font-normal pt-1">Reviews({data?.data.reviews.length})</p>
      </div>

      <div className="mt-5 flex">
        <div className="mr-7 flex items-center">
          <p className="mr-2 text-[#666] opacity-80 font-semibold text-lg line-through">
          <span>&#8377;</span>{Number(data?.data.mrp_price).toFixed(2)}
          </p>
          <p className="font-bold text-xl">
            &#8377;{Number(data?.data.selling_price).toFixed(2)}
          </p>
        </div>
        {data?.data.stock > 0 ? (
          <div className="mt-2 flex items-center  justify-center rounded bg-blue-50 p-1 pl-2 lg:w-1/4  xl:w-1/5 ">
            <div className="flex items-center ">
              <Tick />
            </div>
            <span className="pl-2 text-[#78A962] font-normal ">in stock</span>
          </div>
        ) : (
          <div className="mt-2  w-1/4 rounded bg-blue-50 p-1 text-center md:w-1/3  lg:w-1/4  ">
            <div className="  text-red-500 ">out of stock</div>
          </div>
        )}
      </div>
      <div>
        {data?.data.stock > 0 ? (
          <div className="mt-7 sm:flex">
            <div className="flex">
              <p className="flex items-center font-bold">Quantity</p>
              <div className="ml-6 flex rounded-md bg-blue-50 px-4 py-2">
                <p className="flex items-center pr-3">{quantity}</p>
                <div>
                  <UpArrow onClick={() => handleIncrement(quantity)} />
                  <DownArrow onClick={() => handleDecrement(quantity)} />
                </div>
              </div>
            </div>
            <div className="mt-8 flex items-center sm:mt-0 ">
              <div className="flex items-center md:hidden xl:flex">
                <p className="mr-4  font-bold sm:ml-6">Select Language</p>
                <div className="flex ">
                  {LANGUAGE.map((lang: any, index:number) => (
                    <div
                    key={index}
                      className="mr-2 cursor-pointer rounded-full px-3.5 py-1"
                      style={{
                        backgroundColor: "#F3F3FF",
                        border: "2px solid",
                        color: "#2E3192",
                        fontWeight: "600",
                        borderColor:
                          selectedTag === lang.name ? "#2E3192" : "#CACCFF",
                      }}
                      onClick={() => setSelectedTag(lang.name)}
                    >
                      {lang.name}
                    </div>
                  ))}
                </div>
              </div>
              <div className="hidden md:block   xl:hidden">
                <div className="ml-16">
                  <select
                    className="w-full rounded px-3 py-2 "
                    style={{
                      backgroundColor: "#F3F3FF",
                      border: "2px solid #CACCFF",
                      color: "#2E3192",
                      outline:"none"
                    }}
                    // value={selectedTag}
                    onChange={(e) => setSelectedTag(e.target.value)}
                  >
                    <option value="Hindi">Hindi</option>
                    <option value="English">English</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {data?.data.stock > 0 ? (
        <div className="mt-12">
          <CartFunctionality
            buttonName="Buy Now"
            className="rounded-md px-4 py-3 font-bold sm:w-2/5 md:w-5/12 lg:w-2/5 xl:w-1/3"
            buttonType="filled"
            data={data?.data}
            id={data?.data?.id!}
            quantity={quantity}
            buyNow={true}
            isOnClick
          />

          <CartFunctionality
            buttonName="Add to Cart"
            icon={<ReverseCart />}
            className="ml-3 px-4 py-2.5 rounded-md sm:w-2/5 md:w-5/12 lg:w-2/5 xl:w-1/3"
            buttonType="empty"
            data={data?.data}
            id={data?.data?.id!}
            quantity={quantity}
            isOnClick
          />
        </div>
      ) : (
        <div className="mt-12 flex  justify-center">
          <CartFunctionality
            buttonName="Out of Stock"
            className="w-full sm:w-2/3 rounded-md  px-4 py-3   font-bold text-white opacity-50"
            data={data?.data}
            buttonType="filled"
            id={data?.data?.id!}
            notClickable
          />
        </div>
      )}
    </>
  );
}
