"use client"

import ShimmerComponent from "components/shimmerComponent"
import WishlistFunctionality from "components/wishlistFunctionality"
import { useRouter } from "next/navigation"
import MultipleItems from "./multiImageCarousel"
import PriceDetails from "./priceDetails"

export default function BookDetails({data, wishlistData}: any) {


  const router = useRouter()
  return (
    <>
      <div className="mb-10 grid  grid-cols-1 md:grid-cols-2 md:flex-row lg:mb-20 ">
        <div className="w-full md:mr-5">
          <MultipleItems />
        </div>

        {data ? (
          <div className="">
            <div className="mx-auto w-11/12 md:mx-0 md:w-full lg:w-full xl:w-11/12 2xl:w-10/12">
              <div className="mt-10 md:mt-0">
                <div className="flex items-center">
                  <h1 className=" mr-3 text-xl font-bold">{data?.name}</h1>

                  <WishlistFunctionality
                    product_id={data?.id!}
                    apiData={wishlistData}
                    reload={() => router.refresh()}
                  />
                </div>

                <p className="mt-4 text-sm leading-8">Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
                <p className="mt-2 text-base font-semibold">By Khan Global Studies</p>
              </div>

              <PriceDetails data={data} />

              <div className="mt-12 overflow-hidden rounded-lg p-10 shadow-lg md:hidden lg:block ">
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
          </div>
        ) : (
          <ShimmerComponent type="content" />
        )}
      </div>

      <div className="mx-auto mb-10  hidden w-10/12  overflow-hidden rounded-lg p-10 shadow-lg md:block lg:hidden ">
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
    </>
  )
}
