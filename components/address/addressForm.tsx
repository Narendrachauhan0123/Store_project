"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Cross from "../icons/cross";
import CustomField from "../customField";
import Button from "../customButton";
import { Address, City } from "interfaces";
import { CITIES, STATES, VALIDATOR } from "utils/constant";
import AppAlert from "components/appAlert";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import api from "api/dynamic";

interface IAddressForm {
  title: string;
  register: any;
  handleSubmit: any;
  errors: any;
  submit: any;
  defaultValue?: boolean;
  data?: any;
  onClick?: () => void;
  isCheckout?: boolean;
  reset: any;
  isCross?: boolean;
}

export interface SaveAddress {
  id?: string;
  full_name: string;
  phone: number;
  email: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  country: string;
  country_code: number;
}

const AddressForm = ({
  reset,
  errors,
  register,
  handleSubmit,
  title,
  submit,
  data,
  defaultValue,
  onClick,
  isCheckout,
  isCross,
}: IAddressForm) => {
  const router = useRouter();
  const [filterCity, setFilterCity] = useState<number | null>(null);
  const [cities, setCities] = useState<City[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  // const [defCity, setDefCity] = useState<Number>();

  const handleCityChange = (event: any) => {
    const selectedCityId = parseInt(event.target.value);
    setFilterCity(selectedCityId);
    const filteredCities = CITIES.filter((city) => {
      return city.state_id === selectedCityId;
    });
    setCities(filteredCities);
  };

  useEffect(() => {
    // setDefCity(
    //   cities.length && cities?.find((city) => city.name === data?.city)?.id
    // );
    const selectedCityId = STATES.find(
      (state) => state.name === data?.state
    )?.id;
    setFilterCity(selectedCityId!);
    const filteredCities = CITIES.filter((city) => {
      return city.state_id === selectedCityId;
    });
    setCities(filteredCities);
  }, [data?.state, cities]);

  const formRef = useRef<HTMLFormElement>(null);
  // console.log({ defCity });


  const handleSubmitForm: SubmitHandler<SaveAddress> = async (
    formData: SaveAddress
  ) => {
    setIsLoading(true);
    console.log(formData);

    try {
      const res = await submit(formData);
      console.log(res);
      if (res) {
        toast.success(
          defaultValue
            ? "Edited Address Successfully"
            : "Saved Address Successfully"
        );
        setIsLoading(false);
        reset();
        router.refresh();
      }
      if (!res) {
        console.log("NO Response");
        toast.error("something went wrong!");
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setIsLoading(false);
      toast.error("Something Went wrong");
    }
  };

  const selectedCities = cities.find((city) => city.name === data?.city);
  // console.log(data);
  // console.log(cities);
  // console.log(data?.city);
  // console.log(cities.find((city) => city.name === data?.city)?.id);

  return (
    <>
      <form onSubmit={handleSubmit(handleSubmitForm)} ref={formRef}>
        <div className="mb-7 rounded-3xl border border-[#EFF0F6] px-0 pb-10 pt-4   box-shadow md:px-8">
          <div className="ml-5 mt-5 " style={{ width: "94%" }}>
            <div className="flex justify-between ">
              <h3 className="mb-6 text-2xl text-[#2F2E41] font-semibold">
                {title}
              </h3>
              {isCross && (
                <div className="text-bold mt-2 cursor-pointer">
                  <Cross height={20} width={20} onClick={onClick} />
                </div>
              )}
            </div>
            <div className="rounded-xl border px-6 py-4">
              <CustomField
                title="ID"
                register={register}
                field="id"
                validator="number"
                errors={errors}
                message={errors.id?.message}
                placeholder="ID"
                type="hidden"
                basicInput
                hideLabel
                defaultValue={defaultValue && data?.id}
              />

              <CustomField
                title="NAME"
                register={register}
                validator={VALIDATOR.name}
                field="full_name"
                errors={errors}
                message={errors?.full_name?.message}
                placeholder="Name"
                type="text"
                basicInput
                defaultValue={defaultValue && data?.full_name}
              />
              <div className="sm:flex mt-3" style={{ width: "100%" }}>
                <div className="mr-4 w-full sm:w-1/2 ">
                  <CustomField
                    title="PHONE NUMBER"
                    register={register}
                    field="phone"
                    validator={VALIDATOR.phone}
                    errors={errors}
                    message={errors.phone?.message}
                    placeholder="Phone Number"
                    type="number"
                    defaultValue={defaultValue && data?.phone}
                    isPhone
                    basicInput
                  />
                </div>
                <div className="w-full mt-3 md:mt-0 sm:w-1/2">
                  <CustomField
                    title="EMAIL"
                    register={register}
                    field="email"
                    validator={VALIDATOR.email}
                    errors={errors}
                    message={errors.email?.message}
                    placeholder="Your Email"
                    type="email"
                    defaultValue={defaultValue && data?.email}
                    basicInput
                  />
                </div>
              </div>
              <div className="mt-3">
                <CustomField
                  title="STREET ADDRESS"
                  register={register}
                  field="address"
                  validator={VALIDATOR.address}
                  errors={errors}
                  message={errors.address?.message}
                  placeholder="Street Address"
                  type="text"
                  defaultValue={defaultValue && data?.address}
                  basicInput
                />
              </div>
              <div className="mt-3 sm:flex" style={{ width: "100%" }}>
                <div className=" mr-4 w-full sm:w-1/2">
                  <CustomField
                    title="COUNTRY"
                    register={register}
                    field="country"
                    validator={VALIDATOR.country}
                    errors={errors}
                    message={errors.country?.message}
                    placeholder="Country"
                    type="text"
                    defaultValue="India"
                    readonly={true}
                    basicInput
                  />
                </div>
                <div className="w-full  mt-3 md:mt-0 sm:w-1/2">
                  <CustomField
                    title="STATE"
                    register={register}
                    field="state"
                    validator={VALIDATOR.state}
                    errors={errors}
                    message={errors.state?.message}
                    dropdownInput={STATES}
                    defaultValue={
                      defaultValue &&
                      data?.state &&
                      STATES.find((state) => state.name === data?.state)?.id
                    }
                    selectOnChange={handleCityChange}
                    dropdownPlaceholder="Select State"
                  />
                </div>
              </div>

              <div className="mt-4 sm:flex" style={{ width: "100%" }}>
                <div className=" mr-4 w-full sm:w-1/2">
                  <CustomField
                    title="TOWN / CITY"
                    register={register}
                    field="city"
                    validator={VALIDATOR.city}
                    errors={errors}
                    message={errors.city?.message}
                    placeholder="Town/City"
                    type="text"
                    defaultValue={
                      // defCity
                      defaultValue &&
                      cities.length &&
                      cities.find((city) => city.name == data?.city)?.id
                    }
                    dropdownInput={cities}
                    dropdownPlaceholder="Select City"

                  />
                </div>
                <div className="w-full sm:w-1/2">
                  <CustomField
                    title="ZIP CODE"
                    register={register}
                    field="zip_code"
                    validator={VALIDATOR.zip_code}
                    errors={errors}
                    message={errors.zip_code?.message}
                    placeholder="Zip Code"
                    type="number"
                    defaultValue={defaultValue && data?.zip_code}
                    basicInput
                  />
                </div>
              </div>
            </div>

            <div>
              <Button
                name="Save Address"
                type="filled"
                className="mt-7 w-auto font-semibold rounded-md px-11 py-3 text-xl flex justify-center items-center"
                isLoading={isLoading}
              />
            </div>
          </div>
        </div>
      </form>
    </>
  );
};

export default AddressForm;
