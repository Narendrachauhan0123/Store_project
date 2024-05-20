import React, { ReactElement } from "react";

interface IShowAddress {
  editIcon?: ReactElement;
  editOnclick?: () => void;
  deleteICon?: ReactElement;
  deleteOnclick?: () => void;
  showEditAddress?: boolean;
  data?: any;
  isCheckout?: boolean;
  isChecked?: number;
  isDefault?:boolean
}

const DisplayAddress = ({
  editOnclick,
  data,
  deleteICon,
  deleteOnclick,
  editIcon,
  showEditAddress,
  isCheckout,
  isChecked,
  isDefault
}: IShowAddress) => {
  return (
    <div className={`${isCheckout ? "" : "md:mx-4 "}`}>
      <div className="mb-6  ">
        {isCheckout ? (
          <div className="flex items-center justify-between w-full">
            <div>
              <input
                type="checkbox"
                id={`checkbox-${data.id}`}
                className="h-5 w-5 rounded text-white bg-[#19D16F] focus:ring-[#19D16F] "
                checked={isChecked === data.id}
              />
            </div>

            <div
              className="flex cursor-pointer "
              onClick={(e) => {
                e.preventDefault();
                editOnclick && editOnclick();
              }}
            >
              {editIcon}
            </div>
          </div>
        ) : (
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
              <div onClick={(e)=>{e.preventDefault(); deleteOnclick!()}} className="cursor-pointer">
                {deleteICon}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className=" min-h-48">
        <h2 className="text-xl font-semibold">{data.full_name}{isDefault && <span className="text-sm text-[#D3D3D3] ml-3">(Default)</span>}</h2>
        <p className="text-lg font-medium my-2">
          {data.address + " ,  "} <br /> {data.city + " , "}{" "}
          {data.state + " , "} <br /> {"India , " + data.zip_code}{" "}
        </p>
        <p className="text-lg">
          Phone Number : <span>{data.phone}</span>
        </p>
      </div>
    </div>
  );
};

export default DisplayAddress;
