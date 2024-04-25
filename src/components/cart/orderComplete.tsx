import React from "react";
import CompletedIcon from "../../../public/icons/completed";
import Button from "src/components/customButton";

const OrderComplete = () => {
  const toggleToHomePage = () => {
    localStorage.removeItem("ACTIVE_TAB");
    localStorage.removeItem("bookStore");
    localStorage.removeItem("orderStore");
    window.location.href = "/";
  };
  return (
    <div className="w-2/4 mx-auto mt-4 mb-20">
      <div className="grid justify-items-center">
        <h2 className="text-3xl font-bold mt-5 text-indigo-950">
          Yes, you have successfully ordered!
        </h2>
        <p className="w-4/5 text-black text-opacity-50 mt-3 flex text-center">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore.
        </p>
      </div>
      <div className="w-full border border-white shadow-2xl rounded-3xl mt-8 pb-24">
        <div className="grid justify-items-center">
          <div className="my-5">
            <CompletedIcon />
          </div>
          <h3 className="text-lg font-semibold text-indigo-950">
            Thanks a lot for putting up this order
          </h3>
          <div className="w-4/5 text-center my-5">
            <p className="text-gray-700 text-opacity-80 font-semibold">
              Your Payment has been Successfully Processed. If you have any
              questions regarding your purchase,you can contact us on enquiry{" "}
              <span className="font-bold">
                @khanglobalstudies.com Thankyou!
              </span>
            </p>
          </div>
          <div className="w-4/5 bg-gray-200 pt-4 px-9 pb-4 mb-4 rounded-lg">
            <h6 className="font-semibold text-center mb-5">Order Review</h6>
            <p className="flex justify-between text-gray-500 pb-4">
              Date <span className=" text-black">16/12/2023</span>
            </p>
            <p className="flex justify-between text-gray-500 pb-4">
              Order Code{" "}
              <span className="font-bold text-black">#0123_45678</span>
            </p>
            <p className="flex justify-between text-gray-500 pb-4">
              Total <span className=" text-black">&#8377;160.00</span>
            </p>
            <p className="flex justify-between text-gray-500 pb-4">
              Payment Method <span className=" text-black">Razor pay</span>
            </p>
          </div>
          <Button
            name="Back to Shop"
            type="filled"
            className="w-4/5 p-3 rounded-md"
            onClick={toggleToHomePage}
          />
        </div>
      </div>
    </div>
    // <div>
    //   <Success />
    //   <Error />
    // </div>
  );
};

export default OrderComplete;
