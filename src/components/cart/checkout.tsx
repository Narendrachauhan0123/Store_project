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

const CheckoutPage = ({ setActiveTab, onEdit, onSubmit, addressData }: any) => {
  const [isChecked, setIsChecked] = useState(null);
  const [addAddressForm, setAddAddressForm] = useState(false);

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
    <div className="mx-auto">
      <div>
        <div className="mb-6 flex justify-between ">
          <h1 className="flex items-center text-3xl text-gray-800">Checkout</h1>
          <Button
            name="Add Address"
            type="empty"
            className="my-3 rounded-lg px-9 py-2.5 w-auto  text-xl font-semibold"
            onClick={() => setAddAddressForm(true)}
          />
        </div>

        <AddressList
          onAddressClick={handleSelectAddress}
          addressData={addressData}
          onEdit={onEdit}
          selectedAddress={isChecked}
          isCheckout
        />

        {addAddressForm && (
          <AddAddress
            onSubmit={onSubmit}
            isCheckout
            onClick={() => setAddAddressForm(false)}
            isCross
          />
        )}
        <div>
          <Button
            name="Save and Pay"
            type="filled"
            className="my-3 rounded-lg px-9 text-xl w-auto"
            onClick={handleAddress}
          />
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
