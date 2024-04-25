import React, { ReactElement } from "react";

interface IShowAddress {
  editIcon?: ReactElement;
  editOnclick?: () => void;
  deleteICon?: ReactElement;
  deleteOnclick?: () => void;
  showEditAddress?: boolean;
  data?: any;
  isCheckout?: boolean;
}

const DisplayAddress = ({
  editOnclick,
  data,
  deleteICon,
  deleteOnclick,
  editIcon,
  showEditAddress,
  isCheckout,
}: IShowAddress) => {
  return (
    <div className={`${isCheckout ? "" : "md:px-7"}`}>
      <div className="mb-6  flex justify-between items-center ">
        <h3 className=" md:text-xl lg:text-xl text-2xl  font-semibold  ">
          Saved Addresses
        </h3>
        <div className="">
          {!isCheckout && (
            <div className=" flex items-center justify-center ">
              <div
                className="flex cursor-pointer mr-5 md:mr-6"
                onClick={editOnclick}
              >
                {editIcon}
                {showEditAddress && (
                  <h3 className="hidden md:block  ml-1 text-xl font-semibold text-[#2E3192]">
                    Edit Address
                  </h3>
                )}
              </div>
              <div onClick={deleteOnclick} className="cursor-pointer">
                {deleteICon}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="">
        <p
          className={`mb-2 flex ${
            isCheckout ? "justify-between" : "justify-between md:justify-normal"
          }`}
        >
          <span className="md:w-28 text-[#6C7275]">Name:</span>
          {data.full_name}
        </p>
        <p
          className={`mb-2 flex ${
            isCheckout ? "justify-between" : "justify-between md:justify-normal"
          }`}
        >
          <span className="md:w-28 text-[#6C7275]">Phone:</span>
          {data.phone}
        </p>
        <p
          className={`mb-2 flex ${
            isCheckout ? "justify-between" : "justify-between md:justify-normal"
          }`}
        >
          <span className="md:w-28 text-[#6C7275]">Email</span>
          {data.email}
        </p>
        <p
          className={`mb-2 flex ${
            isCheckout ? "justify-between" : "justify-between md:justify-normal"
          }`}
        >
          <span className="md:w-28 text-[#6C7275]">Address:</span>
          {data.address}
        </p>
        <p
          className={`mb-2 flex ${
            isCheckout ? "justify-between" : "justify-between md:justify-normal"
          }`}
        >
          <span className="md:w-28 text-[#6C7275]">City:</span>
          {data.city}
        </p>
        <p
          className={`mb-2 flex ${
            isCheckout ? "justify-between" : "justify-between md:justify-normal"
          }`}
        >
          <span className="md:w-28 text-[#6C7275]">State:</span>
          {data.state}
        </p>
        <p
          className={`mb-2 flex ${
            isCheckout ? "justify-between" : "justify-between md:justify-normal"
          }`}
        >
          <span className="md:w-28 text-[#6C7275]">Zip Code:</span>
          {data.zip_code}
        </p>
        <p
          className={`mb-2 flex ${
            isCheckout ? "justify-between" : "justify-between md:justify-normal"
          }`}
        >
          <span className="md:w-28 text-[#6C7275]">Country:</span>
          India
        </p>
        <p
          className={`mb-2 flex ${
            isCheckout ? "justify-between" : "justify-between md:justify-normal"
          }`}
        >
          <span className="md:w-28 text-[#6C7275]">Country Code:</span>
          +91
        </p>
      </div>
    </div>
  );
};

export default DisplayAddress;
