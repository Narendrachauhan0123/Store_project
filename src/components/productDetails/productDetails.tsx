"use client";

import WishlistFunctionality from "@components/wishlistFunctionality";
import {
  Offers,
  Share,
  ShareFacebook,
  ShareInstagram,
  ShareTwitter,
  ShareWhatsapp,
  Shipping,
} from "@Icons/index";
import MultipleItems from "@components/productDetails/multiImageCarousel";
import PriceDetails from "@components/productDetails/priceDetails";
import { useUrl } from "nextjs-current-url";
import { useEffect, useState } from "react";
import { IProduct } from "@interfaces/Product";
import { message } from "antd";

interface IProps {
  product?: IProduct;
}

export default function ProductDetails({ product }: IProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  const { href: currentUrl } = useUrl() ?? {};

  const handleShareClick = async () => {
    try {
      const url = currentUrl;
      await navigator.clipboard.writeText(url!);
      message.success("URL copied to clipboard");
    } catch (error) {
      message.error("Error copying URL");
    }
  };

  return (
    <div className="h-fit md:grid  md:grid-cols-[50%_50%] xl:grid-cols-[45%_50%] gap-3 lg:gap-7">
      <div className="  h-fit">
        <MultipleItems images={product?.images} cover={product?.cover} />
      </div>
      <div className="">
        {product && (
          <div>
            <div className="mt-10 md:mt-0">
              <div className="flex ">
                <h1 className="flex items-center text-lg lg:text-xl  xl:text-2xl 2xl:text-3xl font-bold text-[#0D134E]">
                  {product?.name}
                </h1>
                <div className="flex mt-2 ml-3">
                  <WishlistFunctionality product_id={product?.id!} />
                </div>
              </div>

              <p className="mt-4 text-xs lg:text-sm xl:text-base font-medium">
                {product?.short_desc}
              </p>
              <p className="mt-2 text-base font-semibold leading-8">
                By Khan Global Studies
              </p>
            </div>
            <PriceDetails
              product={product}
              quantity={quantity}
              setQuantity={setQuantity}
            />
          </div>
        )}
        <div className="flex mt-8 lg:mt-12 items-center">
          <Offers height={30} width={30} />
          <p className="font-medium text-base lg:text-lg ml-5">
            The total price includes all taxes, with no additional charges at checkout
          </p>
        </div>
        <div className="flex mt-5 items-center">
          <Shipping />
          <p className="font-medium text-base lg:text-lg ml-5">
            Enjoy free shipping on all orders! No additional charges apply.
          </p>
        </div>

        <div className="flex mt-8">
          <p className="font-medium text-base lg:text-lg flex items-center">Share: </p>
          <div className="flex ml-4">
            <div className="cursor-pointer">
              <ShareFacebook />
            </div>
            <div className="mx-3 cursor-pointer">
              <ShareInstagram />
            </div>
            <div className="cursor-pointer">
              <ShareTwitter />
            </div>
            <div className="ml-3 cursor-pointer">
              <ShareWhatsapp />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
