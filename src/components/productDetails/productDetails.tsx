"use client";

import WishlistFunctionality from "@components/wishlistFunctionality";
import { Offers, Share, Shipping, WishlistEmpty } from "@Icons/index";
import MultipleItems from "@components/productDetails/multiImageCarousel";
import PriceDetails from "@components/productDetails/priceDetails";
import { toast } from "react-toastify";
import { useUrl } from "nextjs-current-url";
import { useEffect, useState } from "react";
import { IProduct } from "@interfaces/Product";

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
      toast.success("URL copied to clipboard");
    } catch (error) {
      toast.error("Error copying URL");
    }
  };

  return (
      <div className="md:flex gap-3 lg:gap-8" style={{maxHeight:"65vh"}}>
        <div className="md:w-1/2 lg::w-5/12 ">
          <MultipleItems images={product?.images} cover={product?.cover} />
        </div>

        <div className="md:w-1/2 lg:w-7/12">
          {product && (
            <div>
              <div className="mt-10 md:mt-0">
                <div className="flex ">
                  <h1 className="flex items-center text-xl lg:text-3xl font-semibold text-[#0D134E]">
                    {product?.name}
                  </h1>
                  <div className="flex mt-2 ml-3">
                    <WishlistFunctionality
                      product_id={product?.id!}
                      apiData={[]}
                      wishlistIcon={<WishlistEmpty />}
                    />
                    <div
                      className="ml-2 cursor-pointer"
                      onClick={handleShareClick}
                    >
                      <Share />
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-base font-medium  ">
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
          <div className="flex mt-12 items-center">
            <Offers height={30} width={30} />
            <p className="font-medium text-lg ml-5">
              Enjoy 15% off on our summer sale collection!
            </p>
          </div>
          <div className="flex mt-5 items-center">
            <Shipping />
            <p className="font-medium text-lg ml-5">
              Free Shipping on orders above Rs.500
            </p>
          </div>
        </div>
      </div>
  );
}
