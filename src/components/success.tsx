import React from "react";
import SuccessIcon from "../../public/icons/success";
import CustomCard from "./CustomCard";

const Success = () => {
  const text =
    "Thank you for your request. We are working hard to find the best service and deals for you. Kindly check your email for confirmation.";

  return (
    <div className="w-8/12 mx-auto mt-4 mb-20">
      <div className="w-full border rounded-lg mt-8 pb-24">
        <div className="grid justify-items-center">
          <CustomCard
            buttonType="fail-success"
            type="content"
            icon={<SuccessIcon />}
            heading="SUCCESS!"
            content={text}
            button="Continue"
            buttonStyles={{ className: "bg-green-600" }}
            className="grid justify-items-center text-gray-700 justify-center text-center m-auto mt-16  mb-16"
            width="8/12"
            headingStyles={{ className: "font-bold  text-2xl text-green-600" }}
          />
        </div>
      </div>
    </div>
  );
};

export default Success;
