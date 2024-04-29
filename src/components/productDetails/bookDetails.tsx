"use client";

import WishlistFunctionality from "@components/wishlistFunctionality";
import { useRouter } from "next/navigation";
import { Share } from "@Icons/index";
import MultipleItems from "@components/productDetails/multiImageCarousel";
import PriceDetails from "@components/productDetails/priceDetails";
import { toast } from "react-toastify";
import { useUrl } from "nextjs-current-url";

export default function BookDetails({ data, wishlistData }: any) {
  // console.log(data);

  const router = useRouter();
  return (
    <>
      <div className="">
        <div className="mb-10 lg:mb-20 flex gap-8">
          <div className=" w-2/5">
            <MultipleItems />
          </div>

          <div className=" w-3/5">
            {data && (
              <div>
                <div className="mt-10 md:mt-0">
                  <div className="flex ">
                    <h1 className="text-3xl font-semibold text-[#0D134E]">
                      {data?.name}
                    </h1>
                  </div>

                  <p className="mt-4 text-base font-medium  ">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  </p>
                  <p className="mt-2 text-base font-semibold leading-8">
                    By Khan Global Studies
                  </p>
                </div>

                <PriceDetails data={data} wishlistData={wishlistData} />

                {/* <div className="mt-12 overflow-hidden rounded-lg p-10 box-shadow ">
                  <h2 className="mb-4 text-2xl font-bold">Product Detail</h2>
                  <p>
                    <span className="font-semibold text-lg">Publisher : </span>{" "}
                    Khan Global Studies
                  </p>
                  <p>
                    <span className="font-bold">Publication Year : </span>
                    {data.published_year}
                  </p>
                  <p>
                    <span className="font-semibold text-lg">
                      No of Books :{" "}
                    </span>
                    {data?.stock}
                  </p>
                  <p>
                    <span className="font-semibold text-lg ">Language : </span>
                  </p>
                </div> */}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
