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
    <div className={`${isCheckout ? "" : "md:mx-7"}`}>
      <div className="mb-6  flex justify-between items-center ">
        {isCheckout && (
          <div className="flex items-center justify-between w-full">
            <div>
              <input
                type="checkbox"
                id={`checkbox-${data.id}`}
                className="h-5 w-5 rounded text-white bg-[#19D16F] focus:ring-[#19D16F] "
                // onChange={() => handleSelect(data.id)}
                // checked={selectedIds.includes(data.id)}
              />
            </div>

            <div className="flex cursor-pointer " onClick={editOnclick}>
              {editIcon}
            </div>
          </div>
        )}
          {!isCheckout && (
            <div className=" flex items-center justify-between w-full">
              <h1 className="text-3xl font-semibold">Saved Addresses</h1>
              <div className="flex items-center">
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
            </div>
          )}
      </div>

      {!isCheckout ? (
        <div className="">
          <p
            className={`mb-2 flex ${
              isCheckout
                ? "justify-between"
                : "justify-between md:justify-normal"
            }`}
          >
            <span className="md:w-28 text-[#6C7275]">Name:</span>
            {data.full_name}
          </p>
          <p
            className={`mb-2 flex ${
              isCheckout
                ? "justify-between"
                : "justify-between md:justify-normal"
            }`}
          >
            <span className="md:w-28 text-[#6C7275]">Phone:</span>
            {data.phone}
          </p>
          <p
            className={`mb-2 flex ${
              isCheckout
                ? "justify-between"
                : "justify-between md:justify-normal"
            }`}
          >
            <span className="md:w-28 text-[#6C7275]">Email</span>
            {data.email}
          </p>
          <p
            className={`mb-2 flex ${
              isCheckout
                ? "justify-between"
                : "justify-between md:justify-normal"
            }`}
          >
            <span className="md:w-28 text-[#6C7275]">Address:</span>
            {data.address}
          </p>
          <p
            className={`mb-2 flex ${
              isCheckout
                ? "justify-between"
                : "justify-between md:justify-normal"
            }`}
          >
            <span className="md:w-28 text-[#6C7275]">City:</span>
            {data.city}
          </p>
          <p
            className={`mb-2 flex ${
              isCheckout
                ? "justify-between"
                : "justify-between md:justify-normal"
            }`}
          >
            <span className="md:w-28 text-[#6C7275]">State:</span>
            {data.state}
          </p>
          <p
            className={`mb-2 flex ${
              isCheckout
                ? "justify-between"
                : "justify-between md:justify-normal"
            }`}
          >
            <span className="md:w-28 text-[#6C7275]">Zip Code:</span>
            {data.zip_code}
          </p>
          <p
            className={`mb-2 flex ${
              isCheckout
                ? "justify-between"
                : "justify-between md:justify-normal"
            }`}
          >
            <span className="md:w-28 text-[#6C7275]">Country:</span>
            India
          </p>
          <p
            className={`mb-2 flex ${
              isCheckout
                ? "justify-between"
                : "justify-between md:justify-normal"
            }`}
          >
            <span className="md:w-28 text-[#6C7275]">Country Code:</span>
            +91
          </p>
        </div>
      ) : (
        <div>
          <h2 className="text-xl font-semibold">{data.full_name}</h2>
          <p className="text-lg font-medium my-2">
            {data.address + " ,  "} <br /> {data.city + " , "}{" "}
            {data.state + " , "} <br /> {"India , " + data.zip_code}{" "}
          </p>
          <p className="text-lg">
            Phone Number : <span>{data.phone}</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default DisplayAddress;
