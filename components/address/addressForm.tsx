"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Cross from "../icons/cross";
import CustomField from "../customField";
import Button from "../customButton";
import { Address, City } from "interfaces";
import { CITIES, STATES, VALIDATOR } from "utils/constant";
import AppAlert from "components/appAlert";

interface IAddressForm {
  title: string;
  register: any;
  errors: any;
  submit: any;
  defaultValue?: boolean;
  data?: any;
  onClick?: () => void;
  isCheckout?: boolean;
  reset: any;
  isCross?: boolean
}

const AddressForm = ({
  reset,
  errors,
  register,
  title,
  submit,
  data,
  defaultValue,
  onClick,
  isCheckout,
  isCross
}: IAddressForm) => {
  const router = useRouter();
  const [filterCity, setFilterCity] = useState<number | null>(null);
  const [cities, setCities] = useState<City[]>([]);
  const [showAlert, setShowAlert] = useState(false);




  const handleCityChange = (event: any) => {
    const selectedCityId = parseInt(event.target.value);
    setFilterCity(selectedCityId);
    const filteredCities = CITIES.filter((city) => {
      return city.state_id === selectedCityId;
    });
    setCities(filteredCities);
  };

  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (formData: FormData) => {
    try {
      const res = await submit(formData);
      setShowAlert(true);

      reset();
      router.refresh();
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const [stateId, setStateId] = useState<number | undefined>(undefined);

  // console.log(data?.state)

  useEffect(() => {
    const state = STATES.find((state) => state.name == data?.state)?.id
    setStateId(state)
  }, [])


  // console.log("stateId", stateId)

  return (
    <>
      <form action={handleSubmit} ref={formRef}>
        <div className="mb-7 rounded-3xl border border-[#EFF0F6] px-0 pb-10 pt-4   box-shadow md:px-8">
          <div className="ml-5 mt-5 w-11/12">
            <div className="flex justify-between ">
              <h3 className="mb-6 text-2xl text-[#2F2E41] font-semibold">{title}</h3>
              {isCross && (
                <div className="text-bold mt-2 cursor-pointer">
                  <Cross height={20} width={20} onClick={onClick} />
                </div>
              )}
            </div>
            <div className="rounded-xl border px-6 py-4">
              <CustomField
                title="ID"
                register={register("id", VALIDATOR.name)}
                errors={errors?.id}
                message={errors.id?.message}
                placeholder="ID"
                type="hidden"
                basicInput
                hideLabel
                defaultValue={defaultValue && data?.id}
              />

              <CustomField
                title="NAME"
                register={register("full_name", VALIDATOR.name)}
                errors={errors?.full_name}
                message={errors.full_name?.message}
                placeholder="Name"
                type="text"
                basicInput
                defaultValue={defaultValue && data?.full_name}
              />
              <div className="sm:flex mt-3" style={{ width: "100%" }}>
                <div className="mr-3 w-full sm:w-1/2 ">
                  <CustomField
                    title="PHONE NUMBER"
                    register={register("phone", VALIDATOR.phone)}
                    errors={errors?.phone}
                    message={errors.phone?.message}
                    placeholder="Phone Number"
                    type="number"
                    defaultValue={defaultValue && data?.phone}
                    isPhone
                    basicInput
                  />
                </div>
                <div className="w-full  sm:w-1/2">
                  <CustomField
                    title="EMAIL"
                    register={register("email", VALIDATOR.email)}
                    errors={errors?.email}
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
                  register={register("address", VALIDATOR.address)}
                  errors={errors?.address}
                  message={errors.address?.message}
                  placeholder="Street Address"
                  type="text"
                  defaultValue={defaultValue && data?.address}
                  basicInput
                />
              </div>
              <div className="mt-3 sm:flex" style={{ width: "100%" }}>
                <div className="w-full sm:w-1/2">
                  <CustomField
                    title="COUNTRY"
                    register={register("country", VALIDATOR.country)}
                    errors={errors?.country}
                    message={errors.country?.message}
                    placeholder="Country"
                    type="text"
                    defaultValue="India"
                    readonly={true}
                    basicInput
                    isTwoFields
                  />
                </div>
                <div className="w-full sm:w-1/2">
                  <CustomField
                    title="STATE"
                    register={register("state", VALIDATOR.state)}
                    errors={errors?.state}
                    message={errors.state?.message}
                    placeholder="Select State"

                    dropdownInput
                  >
                    <select
                      style={{
                        width: "100%",
                        maxHeight: "10%",
                        overflowY: "auto",
                      }}
                      className="mb-4  rounded-md border border-gray-300 bg-white px-4 py-2  focus:border-blue-500 focus:outline-none"
                      {...register("state")}
                      defaultValue={defaultValue && data?.state}
                      onChange={handleCityChange}
                    >
                      <option value="">Select State</option>
                      {STATES.map((state, index) => (
                        <option key={index} value={state.id}>{state.name}</option>
                      ))}
                    </select>
                  </CustomField>
                </div>
              </div>

              <div className="sm:flex" style={{ width: "100%" }}>
                <div className="w-full sm:w-1/2">
                  <CustomField
                    title="TOWN / CITY"
                    register={register("city", VALIDATOR.city)}
                    errors={errors?.city}
                    message={errors.city?.message}
                    placeholder="Town/City"
                    type="text"
                    defaultValue={defaultValue && data?.city}
                    dropdownInput
                  >
                    <select
                      style={{ width: "98%" }}
                      className="mb-4  rounded-md border border-gray-300 bg-white px-4 py-2  focus:border-blue-500 focus:outline-none"
                      {...register("city")}

                    >
                      <option value="">Select State</option>
                      {cities.map((city, index) => (
                        <option key={index} value={city.id}>{city.name}</option>
                      ))}
                    </select>
                  </CustomField>
                </div>
                <div className="w-full sm:w-1/2">
                  <CustomField
                    title="ZIP CODE"
                    register={register("zip_code", VALIDATOR.zip_code)}
                    errors={errors?.zip_code}
                    message={errors.zip_code?.message}
                    placeholder="Zip Code"
                    type="number"
                    defaultValue={defaultValue && data?.zip_code}
                    basicInput
                  />
                </div>
              </div>

              <div className="mb-10 mt-2 flex">
                <input
                  type="checkbox"
                  className="h-6 w-6 appearance-none rounded border-2 border-gray-300 checked:border-transparent checked:bg-blue-500 focus:outline-none"
                />
                <label className="ml-2 text-gray-500 text-base">
                  Use a different billing address (optional)
                </label>
              </div>
            </div>

            <div>
              <Button
                name="Save Address"
                type="filled"
                className="mt-7 w-auto font-semibold rounded-md px-11 py-3 text-xl"
              />
            </div>
          </div>
        </div>
      </form>

      <AppAlert
        show={showAlert}
        onClose={() => setShowAlert(false)}
        message={
          defaultValue ? "Edited Data Successfully" : "Data Saved Successfully"
          // "tyhgn"
        }
      />
    </>
  );
};

export default AddressForm;
