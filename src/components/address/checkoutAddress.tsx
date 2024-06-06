"use client";

import React, { useEffect, useState } from "react";
import { Button, Radio, Space } from "antd";
import AddAddress from "./addAddress";
import { useAddressQuery } from "@api/address/address";
import { IAddress } from "@interfaces/Address";

interface IProps {
  shippingAddressId: number;
  setShippingAddressId: any;
}

const CheckoutAddress = ({ setShippingAddressId, shippingAddressId }: IProps) => {
  const [selectedAddress, setSelectedAddress] = useState({} as IAddress);
  const { data: savedAddress } = useAddressQuery();
  const [isLoading, setIsLoading] = useState(false);
  const [editable, setEditable] = useState(savedAddress?.length ? true : false);

  useEffect(() => {
    if (savedAddress) setShippingAddressId(savedAddress?.[0]?.id);
  }, [savedAddress]);

  const handleNewAddress = (item: any) => {
    let list = savedAddress || [];
    list?.push(item);
    setSelectedAddress(item);
    setShippingAddressId();
  };

  const handleEditOrCreateAddress = (value: number) => {
    const item = savedAddress?.find((f) => f.id == value);
    if (item) {
      setSelectedAddress(item);
      setShippingAddressId(value);
      setEditable(true);
    } else {
      setShippingAddressId(0);
      setEditable(!editable);
      setSelectedAddress({} as IAddress);
    }
  };

  return (
    <div>
      <h1 className="text-[#1D3178] text-lg font-semibold mb-5">Shipping Address</h1>
<<<<<<< HEAD
      {savedAddress && (
        <div className="mb-5 flex flex-col">
          <h5 className="mb-4">Select Shipping Address</h5>
          <Radio.Group value={shippingAddressId} size="large" onChange={(e) => setShippingAddressId(e.target.value)} name="shipping_id">
            <Space direction="vertical">
              {savedAddress?.map((address) => (
                <Radio key={address.id} value={address.id}>
=======
      {savedAddress && <div className="mb-5 flex flex-col">
        <h5 className="mb-4">Select Shipping Address</h5>
        <Radio.Group
          value={shippingAddressId} 
          size="large" 
          onChange={(e) => setShippingAddressId(e.target.value)}
          name="shipping_id"
        >
          <Space direction="vertical">
            {savedAddress?.map((address, index) =>
              <Radio value={address.id} key={index}>
>>>>>>> fa0ffe6 (fixed the modal , parsed data , made payment modal)
                  {address.full_name}, {address.address}, {address.phone} {address.city}, {address.state}, IN
                </Radio>
              ))}
            </Space>
          </Radio.Group>
          <Button type="link" className="mt-3" htmlType="button" onClick={() => handleEditOrCreateAddress(0)}>
            {" "}
            + Add New Address
          </Button>
        </div>
      )}

      <AddAddress editable={editable} selectedAddress={selectedAddress} setEditable={setEditable} handleNewAddress={handleNewAddress} />
    </div>
  );
};

export default CheckoutAddress;
