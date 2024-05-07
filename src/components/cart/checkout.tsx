"use client";

import React, { useState } from "react";
import useOrderStore from "@store/order";
import Button from "@components/customButton";
import AddressList from "@components/address/addressList";
import AddAddress from "@components/address/addAddress";
import { toast } from "react-toastify";
import CartBooks from "./cartBooks";
import CartPrice from "./cartPrice";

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

const Checkout = ({
  setActiveTab,
  onEdit,
  onSubmit,
  addressData,
  coupenData,
}: any) => {
  const [isOtp, setISOtp] = useState(false);

  const { addAddressDetails } = useOrderStore((state: any) => state);

  return (
    <div className="lg:flex lg:flex-row gap-8">
      <div className="w-full sm:w-11/12 sm:mx-auto lg:w-3/5 px-10 py-8 bg-[#F8F8FD] lg:mb-96">
        <h1 className="text-[#1D3178] text-2xl font-semibold">
          Contact Information
        </h1>

        <div className="mt-8">
          <div className="relative">
            <input
              type="tel"
              placeholder="mobile number"
              className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
            />

            <div className="absolute right-0 bottom-2">
              <Button
                type="filled"
                name="Send OTP"
                className="py-2 px-4 w-fit rounded-md font-medium"
                onClick={() => setISOtp(true)}
              />
            </div>
          </div>
          <div className="relative mt-10">
            <input
              type="tel"
              placeholder="Enter OTP"
              className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
            />

            {isOtp && (
              <div className="absolute right-0 bottom-2">
                <Button
                  type="filled"
                  name="Verify OTP"
                  className="py-2 px-4 rounded-md font-medium"
                />
              </div>
            )}
          </div>

          <label htmlFor="checkbox" className="mt-8 flex items-center">
            <input
              type="checkbox"
              id="checkbox"
              checked
              className="h-5 sm:w-5 w-10 rounded  text-white bg-[#19D16F] focus:ring-[#19D16F] "
            />
            <span className="ml-2 text-md font-medium text-[#8A91AB]">
              Keep me up to date on news and exclusive offers
            </span>
          </label>
        </div>

        <div className="mt-12">
          <h1 className="text-[#1D3178] text-2xl font-semibold">
            Saved Address
          </h1>

          <AddressList addressData={addressData} onEdit={onEdit} isCheckout isCross />
        </div>
      </div>
      <div className="w-full sm:w-11/12 sm:mx-auto lg:w-2/5  my-10 lg:my-0">
        <div>
          <CartBooks isCheckout />
        </div>

        <div className="mt-8">
          <CartPrice
            coupenData={coupenData}
            setActiveTab={setActiveTab}
            isCheckout
          />
        </div>
      </div>
    </div>
  );
};

export default Checkout;
