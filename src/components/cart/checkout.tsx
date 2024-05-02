"use client";

import React, { useState } from "react";
import useOrderStore from "@store/order";
import Button from "@components/customButton";
import AddressList from "@components/address/addressList";
import AddAddress from "@components/address/addAddress";
import { toast } from "react-toastify";

interface FormData {
  full_name: string;
  phone: number;
  email: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  country: string;
  country_code: number;
  policy: any;
}

const Checkout = ({ setActiveTab, onEdit, onSubmit, addressData }: any) => {
  const [isChecked, setIsChecked] = useState(null);
  const [addAddressForm, setAddAddressForm] = useState(false);
  const [isOtp, setISOtp] = useState(false);

  const handleSelectAddress = (id: any) => {
    if (isChecked) {
      setIsChecked(null);
    } else {
      setIsChecked(id);
    }
  };

  const { addAddressDetails } = useOrderStore((state: any) => state);

  const handleAddress = () => {
    if (isChecked) {
      addAddressDetails({ id: isChecked });
      setActiveTab(3);
    } else {
      toast.error("Please select a delivery address to proceed");
    }
  };

  const closeAddForm = () => {
    setAddAddressForm(false);
  };

  return (
    // <div className="mx-auto">
    //   <div>
    //     <div className="mb-6 flex justify-between ">
    //       <h1 className="flex items-center text-3xl text-gray-800">Checkout</h1>
    //       <Button
    //         name="Add Address"
    //         type="empty"
    //         className="my-3 rounded-lg px-9 py-2.5 w-auto  text-xl font-semibold"
    //         onClick={() => setAddAddressForm(true)}
    //       />
    //     </div>

    //     <AddressList
    //       onAddressClick={handleSelectAddress}
    //       addressData={addressData}
    //       onEdit={onEdit}
    //       selectedAddress={isChecked}
    //       isCheckout
    //     />

    //     {addAddressForm && (
    //       <AddAddress
    //         onSubmit={onSubmit}
    //         isCheckout
    //         onClick={() => setAddAddressForm(false)}
    //         isCross
    //       />
    //     )}
    //     <div>
    //       <Button
    //         name="Save and Pay"
    //         type="filled"
    //         className="my-3 rounded-lg px-9 text-xl w-auto"
    //         onClick={handleAddress}
    //       />
    //     </div>
    //   </div>
    // </div>

    <div className="flex flex-row ">
      <div className="w-3/5 px-6 py-8">
        <h1 className="text-[#1D3178] text-xl font-semibold">
          Contact Information
        </h1>

        <div className="mt-8">
          <div className="relative">
            <input
              type="tel"
              placeholder="mobile number"
              className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1] text-lg font-semibold  outline-none px-2 py-1.5"
            />

            <div className="absolute right-0 bottom-2">
              <Button
                type="filled"
                name="Send OTP"
                className="py-2 px-4 rounded-md"
                onClick={() => setISOtp(true)}
              />
            </div>
          </div>
          <div className="relative mt-10">
            <input
              type="tel"
              placeholder="Enter OTP"
              className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1] text-lg font-semibold  outline-none px-2 py-1.5"
            />

            {isOtp && (
              <div className="absolute right-0 bottom-2">
                <Button
                  type="filled"
                  name="Verify OTP"
                  className="py-2 px-4 rounded-md"
                />
              </div>
            )}
          </div>

          <label htmlFor="checkbox" className="mt-8 flex items-center">
            <input
              type="checkbox"
              id="checkbox"
              checked
              className="h-5 w-5 rounded  text-white bg-[#19D16F] focus:ring-[#19D16F] "
            />
            <span className="ml-2 text-md font-medium text-[#8A91AB]">
              Keep me up to date on news and exclusive offers
            </span>
          </label>
        </div>

        <div className="mt-12">
          <h1 className="text-[#1D3178] text-xl font-semibold">
            Saved Address
          </h1>

          <p className="mt-7 text-[#8A91AB] text-md font-medium">
            Select from the saved Address{" "}
          </p>

          <AddressList
            onAddressClick={handleSelectAddress}
            addressData={addressData}
            onEdit={onEdit}
            selectedAddress={isChecked}
            isCheckout
          />
        </div>
      </div>
      <div className="w-2/5"></div>
    </div>
  );
};

export default Checkout;
