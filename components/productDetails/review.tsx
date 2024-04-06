import React, { useEffect, useState } from "react";
import Star from "../icons/star";
import CustomCard from "components/CustomCard";
import { RATING, REVIEWS } from "utils/constant";
import { PopularProduct, Review as Reviews} from "interfaces";

type TReview = {
  data: PopularProduct;
};

const Review = (data:TReview) => {
  const [viewAllReviews, setViewAllReviews] = useState(false);
  const [userReviews, setUserReviews] = useState<Reviews[]>([])
  console.log(data.data.reviews.map((review)=>review))

  useEffect(()=>{
    setUserReviews(data.data.reviews)
  },[data.data.reviews.length])
  return (
    <div className="rounded-lg  border border-[#EFF0F6] box-shadow">
      {viewAllReviews ? (
        <div className="review-height hideScrollbar pl-10 pt-12">
          <h2 className="text-3xl font-semibold">Reviews</h2>
          <div className=" w-11/12">
            <div className="mt-7  md:flex lg:block">
              {userReviews.map((review, index) => {
                return (
                  <div key={index} className=" md:w-10/12 lg:w-full">
                    <CustomCard
                      key={index}
                      type="avatar"
                      avatar={review.name.charAt(0)}
                      content={review.review}
                      date={review.created_at}
                      rating={review.star}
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
                className=" rounded-lg bg-[#F3F1FF] px-7 py-3 text-indigo-900 font-medium"
                onClick={() => setViewAllReviews(false)}
              >
                Hide All Reviews
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="md:block lg:flex">
          <div className="lg:pl-10 pt-12 w-11/12 lg:w-7/12 xl:w-6/12 mx-auto lg:mx-0">
            <h2 className="text-2xl  md:text-3xl font-bold">Reviews</h2>
            <div className="mt-5  xl:mt-8 2xl:mt-5 rounded-xl border border-[#E3E3E3] py-24 xl:py-20 w-full  block ">
              <div className="sm:flex   items-center  py-8">
                <div className=" sm:mr-5 flex sm:w-2/5 lg:w-1/2 xl:w-2/5 justify-center sm:justify-end ">
                  <div>
                    <h1 className="flex items-center justify-center text-4xl  font-bold review-font">
                      4.5
                      <span className="ml-4">
                        <Star fill={true} width={40} height={40} />
                      </span>{" "}
                    </h1>
                    <div className=" flex justify-center">
                      <button
                        className=" w-auto cursor-pointer rounded-full px-2 text-sm mt-3 py-1 text-white"
                        style={{ backgroundColor: "#A0A0A0" }}
                      >
                        25 reviews
                      </button>
                    </div>
                  </div>
                </div>
                <div className=" mb-5 mt-4 sm:mt-0 sm:w-1/2 flex justify-center sm:block ">
                  <div className="w-4/5 sm:w-9/12 ">
                    {RATING.map((rating, index) => (
                      <div key={index} className="flex items-center">
                        <p className="flex items-center  w-3">{rating.star}</p>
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
          </div>
          <div className="  p-3  mx-auto w-full lg:w-5/12 xl:w-6/12  h-full">
              <div className=" lg:mt-8 xl:mt-10 2xl:mt-12 md:flex lg:block h-full">
                {userReviews.slice(0, 2).map((review, index) => {
                  return (
                    <div key={index} className="md:w-11/12 lg:w-full  h-1/2" >
                      <CustomCard
                        key={index}
                        type="avatar"
                        avatar={review.name.charAt(0)}
                        content={review.review}
                        date={review.created_at}
                        rating={review.star}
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
                  className=" rounded-lg bg-[#F3F1FF] px-7 py-3 text-indigo-900 font-medium"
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
