"use client"

import WishlistFunctionality from "components/wishlistFunctionality"
import { useRouter } from "next/navigation"
import MultipleItems from "./multiImageCarousel"
import PriceDetails from "./priceDetails"
import { useEffect, useState } from "react"
import Loader from "components/loader"

export default function BookDetails({ data, wishlistData }: any) {

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (data && wishlistData) {
      setIsLoading(false);
    }
  }, [data, wishlistData]);

  // console.log(data)

  const router = useRouter()
  return (
    <>
      {isLoading ?
        <Loader />
        :
        <div className="">
          <div className="mb-10 grid grid-cols-1 md:grid-cols-2 gap-4 lg:mb-20 "  >
            <div className="md:w-11/12 md:mr-5 " >
              <MultipleItems />
            </div>

            {data && (
              <div className="md:w-11/12  h-full">
                <div className=" ">
                  <div className="mt-10 md:mt-0">
                    <div className="flex items-center">
                      <h1 className=" mr-3 text-xl lg:text-2xl font-semibold">{data?.name}</h1>

                      <WishlistFunctionality
                        product_id={data?.id!}
                        apiData={wishlistData}
                        reload={() => router.refresh()}
                      />
                    </div>

                    <p className="mt-4 text-base font-medium  w-10/12">Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
                    <p className="mt-2 text-lg font-semibold leading-8">By Khan Global Studies</p>
                  </div>

                  <PriceDetails data={data} />

                  <div className="mt-12 overflow-hidden rounded-lg p-10 box-shadow md:hidden lg:block ">
                    <h2 className="mb-4 text-2xl font-bold">Product Detail</h2>
                    <p>
                      <span className="font-semibold text-lg">Publisher : </span> Khan Global Studies
                    </p>
                    <p>
                      <span className="font-bold">Publication Year : </span>
                      {data.published_year}
                    </p>
                    <p>
                      <span className="font-semibold text-lg">No of Books : </span>
                      {data?.stock}
                    </p>
                    <p>
                      <span className="font-semibold text-lg ">Language : </span>
                      {/* {data?.variant?.map((lang) => lang.attribute_type.name)} */}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mx-auto mb-10  hidden w-10/12  overflow-hidden rounded-lg p-10 box-shadow md:block lg:hidden ">
            <h2 className="mb-4 text-lg font-semibold">Product Detail</h2>
            <p>
              <span className="font-bold">Publisher : </span>Khan Global Studies
            </p>
            {/* <p>
              <span className="font-bold">Publication Year : </span>
              {year}
            </p> */}
            <p>
              <span className="font-bold">No of Books : </span>
              {data?.stock}
            </p>
            <p>
              <span className="font-bold ">Language : </span>
              {/* {data?.variant?.map((lang) => lang.attribute_type.name)} */}
            </p>
          </div>
        </div>
      }
    </>
  )
}