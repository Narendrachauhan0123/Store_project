"use client";

import { NoData } from "@Image/index";
import { useSectionalDetailQuery } from "@api/section/get-section-product";
import Empty from "@components/Empty";
import BookCard from "@components/cards/bookCard";
import Loader from "@components/loader";
import Image from "next/image";

interface IData {
  slug: string;
}

const ShowSectionProducts = ({ slug }: IData) => {
  const { data: sectionData, isLoading } = useSectionalDetailQuery({ slug: slug });

  return (
    <div>
      {isLoading && <Loader />}
      {sectionData && <>

        <h1 className=" text-lg font-semibold text-gray-800  sm:text-2xl ">
          {sectionData?.section.name} ({sectionData?.products?.length || 0} Products Found)
        </h1>

        <Empty
          isEmpty={sectionData?.products.length === 0}
          EmptyComponent={
            <div className="mx-40 my-20">
              <div>
                <Image
                  src={NoData}
                  width={384}
                  height={384}
                  alt="No Book Available"
                />
              </div>
              <div className="ml-10">
                <h2 className="text-2xl font-bold">No Books Available</h2>
                <div className="mt-2 text-gray-500">
                  <p>No books Available in selected Category</p>
                </div>
              </div>
            </div>
          }
        >
          <div className="my-12 w-full  grid gap-x-4 gap-y-8 md:gap-y-14 lg:gap-y-20 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-5 ">
            {sectionData?.products.map((data, index) => (
              <BookCard
                key={index}
                bookTitle={data.name}
                mrp_price={data.mrp_price}
                selling_price={data.price.toString()}
                book={data}
                slug={data.slug}
                id={data.id}
                // rating={Number(data.review_average)}
                image={data.cover}
              />
            ))}
          </div>
        </Empty>
      </>}
    </div>
  );
};

export default ShowSectionProducts;
