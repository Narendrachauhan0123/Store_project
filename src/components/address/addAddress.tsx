"use client";

import { useForm } from "react-hook-form";
import AddressForm, { SaveAddress } from "@components/address/addressForm";
import { useEffect } from "react";

// export interface SaveAddress {
//   full_name: string;
//   phone: number;
//   email: string;
//   address: string;
//   city: string;
//   state: string;
//   zip_code: string;
//   country: string;
//   country_code: number;
// }

export default function AddAddress({ onSubmit, isCross, onClick }: any) {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<SaveAddress>();

  // console.log({setValue},'add address')


  return (
    <AddressForm
      setFormValue={setValue}
      errors={errors}
      handleSubmit={handleSubmit}
      register={register}
      reset={reset}
      title="Add Delivery Address"
      submit={onSubmit}
      isCross={isCross}
      onClick={onClick}
    />
  );
}
