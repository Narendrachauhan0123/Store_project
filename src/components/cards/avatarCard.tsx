import React from "react";
import ReactStarRatings from "react-star-ratings";

interface IAvatar {
  avatar: string;
  heading: string;
  date: string;
  rating: number;
  content: string;
}

const AvatarCard = ({ avatar, date, heading, content, rating }: IAvatar) => {
  return (
    <div
      className={`border border-[#E3E3E3] rounded-xl w-full mb-5 pl-4 py-5 h-full `}
    >
      <div className="flex mb-3">
        <div className="grid items-center mr-5">
          <div className="rounded-3xl bg-[#020887] px-3.5 py-2 text-center text-xl font-semibold text-white">
            {avatar}
          </div>
        </div>
        <div>
          <h3 className="font-normal text-md">{heading}</h3>
          <p className="text-sm text-gray-600">{date}</p>
          <ReactStarRatings
            rating={rating}
            starRatedColor="gold"
            starEmptyColor="white"
            numberOfStars={5}
            starDimension="16px"
            starSpacing="2px"
          />
        </div>
      </div>
      <div className="flex items-center w-full pr-2 ">
        <p>{content}</p>
      </div>
    </div>
  );
};

export default AvatarCard;
