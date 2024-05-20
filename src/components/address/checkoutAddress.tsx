"use client";

import React, { useEffect, useState } from "react";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import { CART_ADDRESS_RESPONSIVE_CAROUSEL, VALIDATOR } from "@utils/constant";
import { Address } from "@interfaces/index";
import { SubmitHandler, useForm } from "react-hook-form";
import useOrderStore from "@store/order";
import { privateApi } from "@api/privateApi";
import { body } from "@api/request";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import Button from "@components/customButton";
import DisplayAddress from "./displayAddress";
import Edit from "@Icons/edit";

interface IData {
  addressData: Address[];
  isCheckout: boolean;
  onSubmit: any;
}

const DEFAULT_FIELDS = {
  full_name: "",
  first_name: "",
  last_name: "",
  phone: "",
  address: "",
  appartment: "",
  city: "",
  state: "",
  zip_code: "",
};

export type FormData = typeof DEFAULT_FIELDS;

const CheckoutAddress = ({ addressData, isCheckout, onSubmit }: IData) => {
  const router = useRouter();
  const [isChecked, setIsChecked] = useState(null);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [isLoading, setIsLoading] = useState(false)

  const handleSelectAddress = (id: any, address: any) => {
    if (isChecked === id) {
      setIsChecked(null);
      setSelectedAddress(null);
    } else {
      setIsChecked(id);
      setSelectedAddress(address);
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors: error },
    setValue,
    reset,
    ...form
  } = useForm<FormData>();

  const { addAddressDetails,address } = useOrderStore((state: any) => state);
  console.log(address)

  const handleAddressSubmit: SubmitHandler<FormData> = async (
    formData: FormData
  ) => {
    setIsLoading(true)
    try {
      if (selectedAddress == null) {
        const res = await onSubmit(formData);
        // console.log(res);
        if (res) {
          addAddressDetails({id:res.id});
          toast.success("Address Saved Successfully");
          setIsLoading(false)
          router.push("/cart/payment");
        } else {
          toast.error("Input Fields are not Correct!");
          setIsLoading(false)
        }
      } else {
        const add = addressData.find(
          (data: any) => data.id === selectedAddress?.id
        )?.id;
        console.log(add);
        addAddressDetails({id:Number(add!)});
        toast.success("Address Saved Successfully");
        setIsLoading(false)
        router.push("/cart/payment");
      }
    } catch (error) {
      console.log(error)
      toast.error("Something went wrong!")
      setIsLoading(false)
    }
    
   
  };

  useEffect(() => {
    if (selectedAddress == null) {
      Object.keys(DEFAULT_FIELDS).forEach((key) => {
        setValue(key as keyof FormData, "");
      });
      return;
    }

    Object.keys(selectedAddress!).forEach((key) => {
      if (key == "full_name") {
        const [first, last] =
          selectedAddress![key as keyof Address]!.split(" ");
        setValue("first_name", first);
        setValue("last_name", last);
        return;
      }
      setValue(key as keyof FormData, selectedAddress![key as keyof Address]);
    });
  }, [selectedAddress, isChecked, setValue]);

  return (
    <div>
      {addressData && (
        <DataSectionCarousel
          id={addressData?.map((data: any) => data.id).toString()}
          subHeading={addressData.map(
            (data: any) => data.product_category?.name
          )}
          heading={"Select from the saved Address"}
          headingStyle="text-[#8A91AB] !text-base font-medium"
          bookData={addressData}
          breakpoints={CART_ADDRESS_RESPONSIVE_CAROUSEL}
          childrenStyles="w-full"
          isCheckout
        >
          {(data) => (
            <div
              className="bg-[#F4F4FC] px-4 pt-5 pb-20  rounded-md "
              onClick={() => handleSelectAddress(data.id, data)}
            >
              <DisplayAddress
                data={data}
                editIcon={<Edit />}
                editOnclick={() => router.push("/saved-addresses")}
                isCheckout={isCheckout ? true : false}
                isChecked={isChecked!}
              />
            </div>
          )}
        </DataSectionCarousel>
      )}

      <div className="mt-12">
        <h1 className="text-[#1D3178] text-2xl font-semibold">
          Shipping Address
        </h1>

        <form className="mt-12" onSubmit={handleSubmit(handleAddressSubmit)}>
          <div className="flex gap-8">
            <div className="w-1/2">
              <input
                placeholder="First Name"
                type="text"
                // defaultValue={
                //   selectedAddress?.full_name &&
                //   selectedAddress?.full_name.split(" ")[0]
                // }
                {...register("first_name", VALIDATOR.name)}
                className="w-full border-b-2 border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
              />
              {error.first_name && (
                <p className="text-sm text-red-500">
                  {error.first_name?.message}
                </p>
              )}
            </div>
            <div className="w-1/2">
              <input
                placeholder="Last Name(Optional)"
                type="text"
                // defaultValue={
                //   selectedAddress?.full_name &&
                //   selectedAddress?.full_name.split(" ")[1]
                // }
                {...register("last_name", {
                  minLength: {
                    value: 2,
                    message: "Name must be at least 2 characters long",
                  },
                  pattern: {
                    value: /^[A-Za-z]+$/,
                    message: "Name must contain only letters",
                  },
                  required: false,
                })}
                className="w-full border-b-2 border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
              />
              {error.last_name && (
                <p className="text-sm text-red-500">
                  {error.last_name?.message}
                </p>
              )}
            </div>
          </div>

          <div className="mt-10">
            <input
              type="number"
              placeholder="Phone Number"
              // defaultValue={selectedAddress?.phone && selectedAddress?.phone}
              className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
              {...register("phone", VALIDATOR.phone)}
            />
            {error.phone && (
              <p className="text-sm text-red-500">{error.phone?.message}</p>
            )}
          </div>

          <div className="flex gap-8 mt-10">
            <div className="w-1/2">
              <input
                placeholder="Address"
                type="text"
                // defaultValue={
                //   selectedAddress?.address &&
                //   selectedAddress?.address.split(" ")[0]
                // }
                {...register("address", VALIDATOR.address)}
                className="w-full border-b-2 border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
              />
              {error.address && (
                <p className="text-sm text-red-500">{error.address?.message}</p>
              )}
            </div>

            <div className="w-1/2">
              <input
                placeholder="Appartment etc.(optional)"
                type="text"
                // value={
                //   selectedAddress?.address &&
                //   selectedAddress?.address.split(" ")[1]
                // }
                {...register("appartment")}
                className="w-full border-b-2 border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
              />
              {error.appartment && (
                <p className="text-sm text-red-500">
                  {error.appartment?.message}
                </p>
              )}
            </div>
          </div>

          <div className="mt-10">
            <input
              placeholder="City"
              type="text"
              // defaultValue={selectedAddress?.city && selectedAddress?.city}
              {...register("city", VALIDATOR.city)}
              className="w-full border-b-2 border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
            />
            {error.city && (
              <p className="text-sm text-red-500">{error.city?.message}</p>
            )}
          </div>

          <div className="flex gap-8 mt-10">
            <div className="w-1/2">
              <input
                placeholder="State"
                type="text"
                // defaultValue={selectedAddress?.state && selectedAddress?.state}
                {...register("state", VALIDATOR.state)}
                className="w-full border-b-2 border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
              />
              {error.state && (
                <p className="text-sm text-red-500">{error.state?.message}</p>
              )}
            </div>
            <div className="w-1/2">
              <input
                placeholder="Postal Code"
                type="number"
                // value={selectedAddress?.zip_code && selectedAddress?.zip_code}
                {...register("zip_code", VALIDATOR.zip_code)}
                className="w-full border-b-2 border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
              />
              {error.zip_code && (
                <p className="text-sm text-red-500">
                  {error.zip_code?.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <Button
              type="filled"
              name="Continue Shopping"
              className="px-10 py-4 rounded-md text-lg w-fit mt-12 font-medium flex items-center justify-center"
              isLoading={isLoading}
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutAddress;
