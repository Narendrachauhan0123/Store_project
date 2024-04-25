import React, { useEffect, useState } from "react";
import Star from "../../../public/icons/star";
import CustomCard from "@components/CustomCard";
import { RATING } from "@utils/constant";
import { PopularProduct, Review as Reviews } from "@interfaces/index";

type TReview = {
  data: PopularProduct;
};

const Review = (data: TReview) => {
  const [viewAllReviews, setViewAllReviews] = useState(false);
  const [userReviews, setUserReviews] = useState<Reviews[]>([]);

  useEffect(() => {
    setUserReviews(data.data.reviews);
  }, [data.data.reviews]);
  return (
    <div className="rounded-lg  border border-[#EFF0F6] product-detail-shadow">
      {viewAllReviews ? (
        <div className="pt-12 px-10 review-height hideScrollbar">
          <h2 className="text-3xl font-semibold">Reviews</h2>
          <div className="w-full ">
            <div className="mt-7 block">
              {userReviews
                .slice()
                .reverse()
                .map((review, index) => {
                  return (
                    <div key={index} className=" w-full">
                      <CustomCard
                        key={index}
                        type="avatar"
                        avatar={review.name.charAt(0)}
                        content={review.review}
                        date={review.created_at}
                        rating={review.star}
                        heading={review.name}
                        className="w-full "
                        borderStyles={{ className: "border rounded-xl" }}
                      />
                    </div>
                  );
                })}
            </div>
            <div className="grid pb-10 justify-items-end ">
              <button
                className=" rounded-lg bg-[#F3F1FF] px-7 py-3 text-indigo-900 font-medium"
                onClick={() => setViewAllReviews(false)}
              >
                Hide All Reviews
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="pt-12 mx-auto px-5 lg;px-10 lg:mx-0">
          <h2 className="text-2xl font-bold md:text-3xl">Reviews</h2>
          <div className="grid h-full md:grid-cols-2 gap-4">
            <div className="mt-5  xl:mt-8 2xl:mt-5 rounded-xl border border-[#E3E3E3] py-24 xl:py-20 w-full ">
              <div className="items-center py-8 sm:flex">
                <div className="flex justify-center sm:mr-5 sm:w-2/5 lg:w-1/2 xl:w-2/5 sm:justify-end">
                  <div>
                    <h1 className="flex items-center justify-center text-4xl font-bold review-font">
                      {Number(data.data.review_average).toFixed(1)}
                      <span className="md:lg-3 lg:ml-4">
                        <Star fill={true} width={40} height={40} />
                      </span>{" "}
                    </h1>
                    <div className="flex justify-center ">
                      <button
                        className="w-auto px-2 py-1 mt-3 text-sm text-white rounded-full cursor-pointer "
                        style={{ backgroundColor: "#A0A0A0" }}
                      >
                        25 reviews
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex justify-center mt-4 mb-5 sm:mt-0 sm:w-1/2 sm:block">
                  <div className="w-4/5 sm:w-9/12 ">
                    {RATING.map((rating, index) => (
                      <div key={index} className="flex items-center">
                        <p className="flex items-center w-3">{rating.star}</p>
                        <Star fill={rating.fill} height={17} width={17} />
                        <div className="flex-1 h-1.5 ml-1  rounded-full">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${rating.rating}%`,
                              backgroundColor: "#FFC531",
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="grid w-full grid-rows-2 gap-2 mt-5 xl:mt-8 2xl:mt-5">
              {userReviews
                .slice(-2)
                .reverse()
                .map((review, index) => {
                  return (
                    <div key={index}>
                      <CustomCard
                        type="avatar"
                        avatar={review.name.charAt(0)}
                        content={review.review}
                        date={review.created_at}
                        rating={review.star}
                        heading={review.name}
                        borderStyles={{
                          className: "border border-[#E3E3E3] rounded-xl",
                        }}
                      />
                    </div>
                  );
                })}
            </div>
          </div>
          <div className="grid py-10 justify-items-end ">
            <button
              className=" rounded-lg bg-[#F3F1FF] px-7 py-3 text-indigo-900 font-medium"
              onClick={() => setViewAllReviews(true)}
            >
              See All
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Review;
