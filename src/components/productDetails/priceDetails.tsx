"use client";

import ReactStarRatings from "react-star-ratings";
import CartFunctionality from "@components/cartFunctionality";
import {
  DownArrow,
  UpArrow,
  ReverseCart,
  Tick,
  Share,
  MultiImagePrevArrow,
  WishlistEmpty,
} from "@Icons/index";
import { useState } from "react";
import { LANGUAGE } from "@utils/constant";
import WishlistFunctionality from "@components/wishlistFunctionality";
import { toast } from "react-toastify";
import { useUrl } from "nextjs-current-url";
import { useRouter } from "next/navigation";
import Button from "@components/customButton";
import CustomModal from "@components/modal";
import { PopularProduct, ProductDetail } from "@interfaces/index";

interface IPrice {
  data: ProductDetail;
  wishlistData: PopularProduct[];
}

export default function PriceDetails({ data, wishlistData }: IPrice) {
  const [selectedTag, setSelectedTag] = useState("Hindi");
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = (quantity: any) => {
    if (quantity < data?.stock!) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = (quantity: any) => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const { href: currentUrl } = useUrl() ?? {};
  const router = useRouter();

  const handleShareClick = async () => {
    try {
      const url = currentUrl;
      await navigator.clipboard.writeText(url!);

      toast.success("URL copied to clipboard");
    } catch (error) {
      toast.error("Error copying URL");
    }
  };

  // console.log(data);

  const [showSample, setShowSample] = useState(false);

  return (
    <>
      <div className="mt-4 flex  items-center">
        <ReactStarRatings
          rating={4}
          starRatedColor="#E9A426"
          starEmptyColor="#C4C4C4"
          numberOfStars={5}
          starDimension="15px"
          starSpacing="2px"
        />
        <p className="pl-2 text-[#151875] font-normal pt-1 text-base">
          ({data?.reviews.length})
        </p>

        <Button
          type="empty"
          name="Read Sample"
          className=" px-7 py-2 rounded-lg mx-4 md:mx-1 lg:mx-6 sample-button-shadow text-xs lg:text-base"
          onClick={() => setShowSample(true)}
        />

        {data?.stock > 0 ? (
          <div className=" flex items-center  justify-center rounded-lg bg-blue-50 px-5 py-2 text-xs lg:text-base  w-fit ">
            <div className="flex items-center ">
              <Tick />
            </div>
            <span className="pl-2 text-[#78A962] font-medium ">in stock</span>
          </div>
        ) : (
          <div className=" px-5 py-2 w-fit  rounded-lg bg-blue-50    ">
            <div className="  text-red-500 ">out of stock</div>
          </div>
        )}
      </div>

      <div className="mt-5 flex">
        {Number(data.mrp_price) !== Number(data.selling_price) ? (
          <div className="mr-7 flex items-center">
            <p className="mr-2 text-[#666] opacity-70 font-extrabold text-lg line-through">
              <span>&#8377;</span>
              {Number(data?.mrp_price).toFixed(2)}
            </p>
            <p className="font-extrabold text-xl">
              &#8377;{Number(data?.selling_price).toFixed(2)}
            </p>
          </div>
        ) : (
          <p className="font-extrabold text-xl">
            &#8377;{Number(data?.selling_price).toFixed(2)}
          </p>
        )}

        {data.stock == 0 && (
          <div className="flex justify-between items-center ml-5">
            <WishlistFunctionality
              product_id={data?.id!}
              apiData={wishlistData}
              wishlistIcon={<WishlistEmpty />}
            />
            <div className="ml-2 cursor-pointer" onClick={handleShareClick}>
              <Share />
            </div>
          </div>
        )}
      </div>
      <div>
        {data?.stock > 0 ? (
          <div className="mt-5 sm:flex">
            <div className="flex">
              <p className="flex items-center font-bold">Quantity</p>
              <div className="ml-6 flex rounded-md bg-blue-50 px-4 py-2">
                <p className="flex items-center pr-3">{quantity}</p>
                <div>
                  <UpArrow
                    onClick={() => handleIncrement(quantity)}
                    color={quantity == data.stock ? "#D3D3D3" : "#A2A6B0"}
                  />
                  <DownArrow
                    onClick={() => handleDecrement(quantity)}
                    color={quantity == 1 ? "#D3D3D3" : "#A2A6B0"}
                  />
                </div>
              </div>
            </div>
            <div className="mt-8 flex items-center sm:mt-0 ">
              <div className="flex items-center md:hidden xl:flex">
                <p className="mr-4  font-bold sm:ml-6">Select Language</p>
                <div className="flex ">
                  {LANGUAGE.map((lang: any, index: number) => (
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
                      outline: "none",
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

      <div className="">
        {data?.stock > 0 && (
          <div className="mt-12 flex">
            <CartFunctionality
              buttonName="Buy Now"
              className="rounded-md px-4 py-2 font-bold w-1/3"
              buttonType="filled"
              data={data}
              id={data?.id!}
              quantity={quantity}
              buyNow={true}
              isOnClick
            />

            <CartFunctionality
              buttonName="Add to Cart"
              className="ml-3 px-4 py-2 rounded-md w-1/3"
              buttonType="empty"
              data={data}
              id={data?.id!}
              quantity={quantity}
              isOnClick
            />

            <div className="flex justify-between items-center ml-5">
              <WishlistFunctionality
                product_id={data?.id!}
                apiData={wishlistData}
                wishlistIcon={<WishlistEmpty />}
              />
              <div className="ml-2 cursor-pointer" onClick={handleShareClick}>
                <Share />
              </div>
            </div>
          </div>
        )}
      </div>

      <CustomModal
        show={showSample}
        data={
          <div style={{ height: "100%" }}>
            <div
              className="flex p-4 cursor-pointer items-center"
              onClick={() => setShowSample(false)}
            >
              <MultiImagePrevArrow />
              <p className="text-lg text-gray-700 pl-1">Back to Store</p>
            </div>
            <div className="border-b border-gray-200"></div>
            <div style={{ height: "calc(100% - 40px)" }}>
              <iframe
                src="https://s3.ap-northeast-1.wasabisys.com/kgs/ncert/English/Class-6/Geography/lesson-8.pdf"
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        }
        className="w-9/12 h-5/6"
      />
    </>
  );
}
