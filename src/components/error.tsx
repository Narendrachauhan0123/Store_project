import React from "react";
import CustomCard from "./CustomCard";
import FailedIcon from "../../public/icons/failed";

const Error = () => {
  const text =
    "Thank you for your request. We are working hard to find the best service and deals for you. Kindly check your email for confirmation.";

  return (
    <div className="w-8/12 mx-auto mt-4 mb-20">
      <div className="w-full border rounded-lg mt-8 pb-24">
        <div className="grid justify-items-center">
          <CustomCard
            buttonType="fail-success"
            type="content"
            icon={<FailedIcon />}
            heading="FAILED!"
            content={text}
            button="Try Again"
            buttonStyles={{ className: "bg-red-600" }}
            className="grid justify-items-center justify-center text-center text-gray-700 m-auto mt-16  mb-16"
            width="8/12"
            headingStyles={{ className: "font-bold text-2xl text-red-600" }}
          />
        </div>
      </div>
    </div>
  );
};

export default Error;
