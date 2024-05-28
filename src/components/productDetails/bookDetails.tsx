"use client";

import WishlistFunctionality from "@components/wishlistFunctionality";
import { useRouter } from "next/navigation";
import { Offers, Share, Shipping, WishlistEmpty } from "@Icons/index";
import MultipleItems from "@components/productDetails/multiImageCarousel";
import PriceDetails from "@components/productDetails/priceDetails";
import { toast } from "react-toastify";
import { useUrl } from "nextjs-current-url";
import { useEffect } from "react";
import { PopularProduct, ProductDetail } from "@interfaces/index";

interface IBookDetails {
  data: ProductDetail;
  wishlistData: PopularProduct[];
}

export default function BookDetails({ data, wishlistData }: IBookDetails) {
  // console.log(data);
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
    <>
      <div className="">
        <div className="mb-10 lg:mb-20 md:flex gap-3 lg:gap-8">
          <div className="md:w-1/2 lg::w-5/12 ">
            <MultipleItems data={data} />
          </div>

          <div className=" md:w-1/2 lg:w-7/12">
            {data && (
              <div>
                <div className="mt-10 md:mt-0">
                  <div className="flex ">
                    <h1 className="text-xl lg:text-3xl font-semibold text-[#0D134E]">
                      {data?.name}
                    </h1>
                    <div className="flex  items-center  ">
                      <WishlistFunctionality
                        product_id={data?.id!}
                        apiData={wishlistData}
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

                  {/* <p className="mt-4 text-base font-medium  ">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  </p> */}
                  <p className="mt-2 text-base font-semibold leading-8">
                    By Khan Global Studies
                  </p>
                </div>

                <PriceDetails data={data} wishlistData={wishlistData} />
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
      </div>
    </>
  );
}
