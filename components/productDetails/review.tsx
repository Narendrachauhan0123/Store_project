import React, { useState } from "react";
import Star from "../icons/star";
import CustomCard from "components/CustomCard";
import { RATING, REVIEWS } from "utils/constant";

const Review = () => {
  const [viewAllReviews, setViewAllReviews] = useState(false);
  return (
    <div className="rounded-lg box-shadow">
      {viewAllReviews ? (
        <div className="review-height hideScrollbar pl-10 pt-12">
          <h2 className="text-2xl font-bold">Reviews</h2>
          <div className=" w-11/12">
            <div className="mt-7  md:flex lg:block">
              {REVIEWS.map((review, index) => {
                return (
                  <div className=" md:w-10/12 lg:w-full">
                    <CustomCard
                      key={index}
                      type="avatar"
                      avatar={review.avatar}
                      content={review.review}
                      date={review.date}
                      rating={review.rate}
                      heading={review.name}
                      className=" w-full"
                      borderStyles={{ className: "border rounded-xl" }}
                    />
                  </div>
                );
              })}
            </div>
            <div className="grid justify-items-end pb-10 ">
              <button
                className=" rounded-lg bg-[#F3F1FF] px-7 py-3 text-indigo-900"
                onClick={() => setViewAllReviews(false)}
              >
                Hide All Reviews
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="md:block lg:flex">
          <div className="lg:pl-10 pt-12  w-11/12 lg:w-7/12 xl:w-6/12 mx-auto lg:mx-0">
            <h2 className="text-2xl font-bold">Reviews</h2>
            <div className="mt-5 rounded-xl border  py-24 w-full  block ">
              <div className="sm:flex  items-center  py-8">
                <div className="sm:mr-5 flex sm:w-1/2 justify-center sm:justify-end ">
                  <div>
                    <h1 className="flex items-center justify-center  text-4xl font-bold">
                      4.5
                      <span>
                        <Star fill={true} width={35} height={35} />
                      </span>{" "}
                    </h1>
                    <div>
                      <button
                        className=" w-auto cursor-pointer rounded-full px-5 py-2 text-white"
                        style={{ backgroundColor: "#A0A0A0" }}
                      >
                        25 reviews
                      </button>
                    </div>
                  </div>
                </div>
                <div className="mt-4 sm:mt-0 sm:w-1/2 flex justify-center sm:block ">
                  <div className="w-4/5 sm:w-9/12 ">
                    {RATING.map((rating, index) => (
                      <div key={index} className="aymeflex items-center">
                        <p className="flex items-center mt-1">{rating.star}</p>
                        <Star fill={rating.fill} height={17} width={17} />
                        <div className="flex-1 h-1 ml-1  rounded-full">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${rating.rating}%`,
                              backgroundColor: "#FFC531", // Example color for filled portion
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className=" p-3 md:w-full lg:w-5/12 xl:w-5/12">
            <div className="mt-12  md:flex lg:block">
              {REVIEWS.slice(0, 2).map((review, index) => {
                return (
                  <div className="md:w-10/12 lg:w-full">
                    <CustomCard
                      key={index}
                      type="avatar"
                      avatar={review.avatar}
                      content={review.review}
                      date={review.date}
                      rating={review.rate}
                      heading={review.name}
                      className="mx-auto w-full md:w-11/12"
                      borderStyles={{ className: "border rounded-xl" }}
                    />
                  </div>
                );
              })}
            </div>
            <div className="grid justify-items-end pb-10 sm:mr-7 md:mr-5 lg:mr-4 xl:mr-6">
              <button
                className=" rounded-lg bg-[#F3F1FF] px-7 py-3 text-indigo-900"
                onClick={() => setViewAllReviews(true)}
              >
                See All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Review;
