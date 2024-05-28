"use client";

import { NoData } from "@Image/index";
import Empty from "@components/Empty";
import BookCard from "@components/cards/bookCard";
import { PopularProduct, PromotionData } from "@interfaces/index";
import Image from "next/image";
import React, { useEffect, useState } from "react";

interface IData {
  slug: string;
  promotionData: PromotionData[];
  wishlistData: PopularProduct[];
}

const ShowPromotions = ({ slug, promotionData, wishlistData }: IData) => {
  const [heading, setHeading] = useState("");
  useEffect(() => {
    setHeading(
      slug.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase())
    );
  }, []);

  return (
    <div>
      <h1 className="text-black font-semibold text-3xl ">{heading}</h1>

      <Empty
        isEmpty={promotionData.length === 0}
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
              <h1 className="text-2xl font-bold">No Books Available</h1>
              <div className="mt-2 text-gray-500">
                <p>No books Available in selected Category</p>
              </div>
            </div>
          </div>
        }
      >
        <div className="my-12 w-full  grid grid-cols-2 gap-x-4 sm:gap-x-14 gap-y-20 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 ">
          {promotionData.map((data, index) => (
            <BookCard
              key={index}
              bookTitle={data.name}
              mrp_price={data.mrp_price}
              selling_price={data.selling_price.toString()}
              book={data}
              slug={data.slug}
              id={data.id}
              rating={Number(data.review_average)}
              apiData={wishlistData}
              image={data.cover}
            />
          ))}
        </div>
      </Empty>
    </div>
  );
};

export default ShowPromotions;
