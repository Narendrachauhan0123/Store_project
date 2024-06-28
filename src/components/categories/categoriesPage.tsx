"use client";

import { useCategoriesQuery } from "@api/category/get-all-categories";
import ImageCard from "@components/cards/imageCard";
import ShimmerComponent from "@components/shimmerComponent";
import { DemoImage } from "@public/images";
import React from "react";

const CategoriesPage = () => {
  const { data: categories } = useCategoriesQuery();
  return (
    <div>
      <div>
        <h1 className=" text-lg font-semibold text-gray-800  sm:text-2xl ">
          Explore All Categories ({categories?.length || 0} Categories Found)
        </h1>

        <div className=" mt-16 w-full grid gap-x-4 gap-y-8 md:gap-y-14 lg:gap-y-20 grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 ">
          {categories &&
            categories?.map((cat) => (
              <div key={cat.id}>
                <div className="cursor-pointer">
                  {categories !== undefined ? (
                    <ImageCard
                      image={cat.image ? cat.image : DemoImage}
                      title={cat.name}
                      slug={cat.slug}
                    />
                  ) : (
                    <ShimmerComponent type="circle" />
                  )}
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;
