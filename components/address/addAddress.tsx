'use client'

import { useForm } from "react-hook-form"
import AddressForm from "./addressForm"

export interface SaveAddress {
    full_name: string
    phone: number
    email: string
    address: string
    city: string
    state: string
    zip_code: string
    country: string
    country_code: number
  }

export default function AddAddress({onSubmit, isCheckout, onClick}:any){
    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
      } = useForm<SaveAddress>()

    return(
        <AddressForm reset={reset} errors={errors} register={register} title="Add Delivery Address" submit={onSubmit} isCheckout={isCheckout} onClick={onClick} />
    )
}