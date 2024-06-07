import React, { useState } from "react";
import { Cross } from "@Icons/index";
import { SubmitHandler, useForm } from "react-hook-form";
import Button from "@components/customButton";
import { useRouter } from "next/navigation";
import useTokenStore from "@store/token";
import { message } from "antd";

interface IReview {
  close?: boolean;
  onClick?: () => void;
  onSubmit: any;
}

export interface ISubmitReview {
  id: number;
  star: number;
  // headline: string
  review: string;
  product_id: number;
  policy: boolean;
}

const SubmitReview = ({ close, onClick, onSubmit }: IReview) => {
  const [isChecked, setIsChecked] = useState(false);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [totalStars, setTotalStars] = useState(5);

  const { token } = useTokenStore();

  const router = useRouter();

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm<ISubmitReview>();

  const submit: SubmitHandler<ISubmitReview> = async (
    formData: ISubmitReview
  ) => {
    try {
      if (token) {
        const res = await onSubmit(formData);
        if (res) {
          message.success("Added Review Successfully");
          reset();
          router.refresh();
        }
      } else {
        router.push("/login");
      }
    } catch (error) {
      console.log(error);
      message.error("Something went wrong")
    }
  };

  return (
    <form onSubmit={handleSubmit(submit)}>
      <div className="rounded-lg  border border-[#EFF0F6] p-8 product-detail-shadow ">
        <div className=" ">
          <div>
            <div className="flex justify-between">
              <h2 className="text-2xl md:text-3xl font-bold">Write a review</h2>
              <span className="cursor-pointer">
                {close ? (
                  <div onClick={onClick}>
                    <Cross height={16} width={16} />
                  </div>
                ) : null}
              </span>
            </div>
          </div>

          <div className="w-full sm:w-10/12">
            <p className="mt-2 text-lg md:text-xl font-light md:w-4/5 xl:w-2/3">
              Sorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu
              turpis molestie, dictum est a, mattis tellus.
            </p>

            <div className="mt-2 ">
              <h6 className="text-lg font-semibold">Your rating</h6>
              {[...Array(totalStars)].map((star, index) => {
                const currentRating = index + 1;

                return (
                  <label key={index}>
                    <input
                      type="radio"
                      value={currentRating}
                      className="hidden"
                      {...register("star", {
                        required: "please rate the prodcut!",
                        onChange: (e) => {
                          setRating(parseInt(e.target.value, 10));
                        },
                      })}
                    />
                    <span
                      className="star"
                      style={{
                        fontSize: "50px",
                        color:
                          currentRating <= (hover || rating!)
                            ? "#ffc107"
                            : "#e4e5e9",
                      }}
                      onMouseEnter={() => setHover(currentRating)}
                      onMouseLeave={() => setHover(null)}
                    >
                      &#9733;
                    </span>
                  </label>
                );
              })}

              {errors.star && (
                <span className="text-red-500">Rating is required</span>
              )}
            </div>

            <div className="mt-2">
              <label htmlFor="textarea" className="block text-lg font-semibold">
                Type a review
              </label>
              <textarea
                id="textarea"
                rows={7}
                className="mt-2 block w-full rounded-3xl border  p-4 box-shadow outline-none"
                placeholder="please type it here... "
                {...register("review", {
                  required: "Please write a message",
                  minLength: {
                    value: 3,
                    message: "Please enter at least 3 characters.",
                  },
                })}
                style={{ resize: "none" }}
              />
              {errors.review && (
                <span className="text-red-500">Message is required</span>
              )}

              <label htmlFor="checkbox" className="mt-8 flex items-center">
                <input
                  type="checkbox"
                  id="checkbox"
                  checked={isChecked}
                  className="h-5 w-5 rounded text-indigo-600  focus:ring-indigo-500 "
                  {...register("policy", { onChange: handleCheckboxChange })}
                />
                <span className="ml-2 text-sm font-medium text-gray-500">
                  I have read and accept the privacy policy
                </span>
              </label>

              {errors.policy && (
                <span className="text-red-500">Tick the checkbox</span>
              )}
            </div>

            <div className="my-8">
              <Button
                name="Submit Review"
                type="filled"
                className="mt-2 w-full font-bold rounded-md px-12 py-4 sm:mt-0  sm:w-5/12 lg:w-4/12 xl:w-4/12 "
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default SubmitReview;
