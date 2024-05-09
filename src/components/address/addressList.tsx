"use client";

import { useEffect, useState } from "react";
import AddressForm from "@components/address/addressForm";
import DisplayAddress from "@components/address/displayAddress";
import { useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import { SaveAddress } from "@components/address/addAddress";
import Empty from "@components/Empty";
import { Bin, Edit } from "@Icons/index";
import AppDialog from "@components/appDialog";
import AppAlert from "@components/appAlert";
import { toast } from "react-toastify";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import { CART_ADDRESS_RESPONSIVE_CAROUSEL, VALIDATOR } from "@utils/constant";
import Button from "@components/customButton";
import Link from "next/link";
import { Address, IAddress } from "@interfaces/index";
import useOrderStore from "@store/order";
import { privateApi } from "@api/privateApi";
import { body } from "@api/request";

interface FormData {
  first_name?: string;
  last_name?: string;
  full_name?: string;
  apartment?: string;
  phone: number;
  email?: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
}

interface IAddressData {
  addressData: Address[];
  onEdit: any;
  onSubmit?: any;
  onDelete?: any;
  isCheckout?: boolean;
  isCross?: boolean;
  showEditAddress?: any;
}

export default function AddressList({
  addressData,
  onEdit,
  onSubmit,
  onDelete,
  isCheckout,
  isCross,
  showEditAddress,
}: IAddressData) {
  const [editAdd, setEditAdd] = useState<number | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const router = useRouter();

  const {
    register: editRegister,
    handleSubmit: handleEditSubmit,
    formState: { errors: editError },
    setValue: setEditValue,
    reset: editReset,
  } = useForm<SaveAddress>();

  const handleOpenDialog = (id: number) => {
    setSelectedId(id);
    setIsDialogOpen(true);
  };
  const handleCloseDialog = () => {
    setIsDialogOpen(false);
  };

  const handleCloseAlert = () => {
    setShowAlert(false);
  };

  const handleOnEdit = async (formData: FormData) => {
    try {
      const res = await onEdit(formData);
      editReset();
      setEditAdd(null);
      router.refresh();
      return res;
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const handleDeleteAddress = async (id: number) => {
    try {
      const response = await onDelete(id);
      if (response) {
        setIsDialogOpen(false);
        toast.success("Deleted Address Successfully");
        router.refresh();
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong ");
    }
  };

  const [isChecked, setIsChecked] = useState(null);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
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
    register: register,
    handleSubmit: handleSubmit,
    formState: { errors: error },
    setValue: setValue,
    reset: reset,
  } = useForm<FormData>();

  const [isSaveAddress, setIsSaveAddress] = useState(false);

  // const { addAddressDetails } = useOrderStore((state: any) => state);

  // const handleAddressSubmit: SubmitHandler<FormData> = async (
  //   formData: FormData
  // ) => {
  //   // console.log(formData);
  //   const payload = {
  //     full_name: formData.first_name! + formData.last_name,
  //     phone: formData.phone,
  //     address: formData.address + formData.apartment,
  //     city: formData.city,
  //     state: formData.state,
  //     zip_code: formData.zip_code,
  //   };

  //   // console.log(payload);
  //   if (isSaveAddress && selectedAddress == null) {
  //     const [res] = await privateApi<Address>(
  //       "frontend/address",
  //       body(payload),
  //       { method: "POST" }
  //     );
  //     // console.log(res);
  //     if(res){
  //       addAddressDetails(res.id)
  //       toast.success("Address Saved Successfully")
  //       router.push("/cart/payment")
  //     }
  //   } else {
  //     const add = addressData.find((data)=>data.id === selectedAddress?.id)?.id
  //     addAddressDetails(add)
  //     router.push("/cart/payment")
  //   }
  // };

  return (
    <>
      <div>
        {!isCheckout ? (
          <Empty
            isEmpty={!addressData.length}
            EmptyComponent={
              <h1 className="text-2xl">No Saved Address Available</h1>
            }
          >
            <div
              className={`${isCheckout ? "mb-5 grid grid-cols-2 gap-6" : ""}`}
            >
              {addressData?.map((data: any, index: number) => {
                return editAdd === data.id ? (
                  <AddressForm
                    errors={editError}
                    handleSubmit={handleEditSubmit}
                    register={editRegister}
                    reset={editReset}
                    key={index}
                    title="Edit Delivery Address"
                    submit={handleOnEdit}
                    defaultValue={true}
                    data={data}
                    isCross={isCross ? true : false}
                    onClick={() => {
                      setEditAdd(null);
                      editReset();
                    }}
                  />
                ) : (
                  <div
                    key={data.id}
                    className={`mb-7   rounded-3xl border px-3 pb-8 pt-2 box-shadow hover:cursor-pointer ${
                      isCheckout ? "md:mr-4 " : "mt-10"
                    } ${
                      isChecked === data.id
                        ? "border border-[#EFF0F6] bg-blue-800"
                        : "bg-white"
                    }
                        
                      }`}
                    onClick={() => handleSelectAddress(data.id, data)}
                  >
                    <div className="mx-5 md:mx-0 mt-5">
                      <DisplayAddress
                        data={data}
                        deleteICon={<Bin />}
                        deleteOnclick={() => handleOpenDialog(data.id)}
                        editIcon={<Edit />}
                        showEditAddress={showEditAddress}
                        editOnclick={() => setEditAdd(data.id)}
                        isCheckout={isCheckout ? true : false}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Empty>
        ) : (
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
                    className="bg-[#F4F4FC] px-4 pt-5 pb-20  rounded-md"
                    onClick={() => handleSelectAddress(data.id, data)}
                  >
                    <DisplayAddress
                      data={data}
                      editIcon={<Edit />}
                      showEditAddress={showEditAddress}
                      editOnclick={() => router.push("/saved-addresses")}
                      isCheckout={isCheckout ? true : false}
                      isChecked={isChecked!}
                    />
                  </div>
                )}
              </DataSectionCarousel>
            )}

            {/* <div className="mt-12">
              <h1 className="text-[#1D3178] text-2xl font-semibold">
                Shipping Address
              </h1>
              <form
                onClick={handleSubmit(handleAddressSubmit)}
                className="mt-12"
              >
                <div className="flex flex-row gap-8">
                  <div className="w-1/2">
                    <input
                      type="text"
                      placeholder="First Name"
                      value={
                        selectedAddress?.full_name &&
                        selectedAddress?.full_name.split(" ")[0]
                      }
                      className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
                      {...register("first_name", VALIDATOR.name)}
                    />

                    {error.first_name && (
                      <p className="text-sm text-red-500">
                        {error.first_name?.message}
                      </p>
                    )}
                  </div>
                  <div className="w-1/2">
                    <input
                      type="text"
                      placeholder="Last Name(Optional)"
                      value={
                        selectedAddress?.full_name &&
                        selectedAddress?.full_name.split(" ")[1]
                      }
                      className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
                      {...register("last_name", VALIDATOR.name)}
                    />

                    
                  </div>
                </div>

                <div className="mt-10">
                  <input
                    type="number"
                    placeholder="Phone Number"
                    value={selectedAddress?.phone && selectedAddress?.phone}
                    className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
                    {...register("phone", VALIDATOR.phone)}
                  />
                  {error.phone && (
                    <p className="text-sm text-red-500">
                      {error.phone?.message}
                    </p>
                  )}
                </div>

                <div className="mt-10 flex flex-row gap-8">
                  <div className="w-1/2">
                    <input
                      type="text"
                      placeholder="Address"
                      value={
                        selectedAddress?.address &&
                        selectedAddress?.address.split(" ")[0]
                      }
                      className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
                      {...register("address", VALIDATOR.address)}
                    />
                    {error.address && (
                      <p className="text-sm text-red-500">
                        {error.address?.message}
                      </p>
                    )}
                  </div>

                  <div className="w-1/2">
                    <input
                      type="text"
                      placeholder="Appartment, etc (optional)"
                      value={
                        selectedAddress?.address &&
                        selectedAddress?.address.split(" ")[1]
                      }
                      className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
                      {...register("apartment")}
                    />
                    
                  </div>
                </div>

                <div className="mt-10">
                  <input
                    type="text"
                    placeholder="City"
                    value={selectedAddress?.city && selectedAddress?.city}
                    className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
                    {...register("city", VALIDATOR.city)}
                  />
                  {error.city && (
                    <p className="text-sm text-red-500">
                      {error.city?.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-row gap-8 mt-10">
                  <div className="w-1/2">
                    <input
                      type="text"
                      placeholder="State"
                      value={selectedAddress?.state && selectedAddress?.state}
                      className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
                      {...register("state", VALIDATOR.state)}
                    />
                    {error.state && (
                      <p className="text-sm text-red-500">
                        {error.state?.message}
                      </p>
                    )}
                  </div>
                  <div className="w-1/2">
                    <input
                      type="number"
                      placeholder="Postal Code"
                      value={
                        selectedAddress?.zip_code && selectedAddress?.zip_code
                      }
                      className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1] bg-transparent text-lg font-semibold  outline-none px-2 py-1.5"
                      {...register("zip_code", VALIDATOR.zip_code)}
                    />
                    {error.zip_code && (
                      <p className="text-sm text-red-500">
                        {error.zip_code?.message}
                      </p>
                    )}
                  </div>
                </div>

                <label htmlFor="checkbox" className="mt-8 flex items-center">
                  <input
                    type="checkbox"
                    id="checkbox"
                    checked={isSaveAddress}
                    className="h-5 sm:w-5 w-10 rounded  text-white bg-[#19D16F] focus:ring-[#19D16F] cursor-pointer"
                    onClick={() => setIsSaveAddress(true)}
                  />
                  <span className="ml-2 text-md font-medium text-[#8A91AB]">
                    Save Address and Checkout
                  </span>
                </label>

                  <Button
                    type="filled"
                    name="Continue Shopping"
                    className="px-10 py-4 rounded-md text-lg w-fit mt-16 font-medium"
                  />
              </form>
            </div> */}
          </div>
        )}

        <AppDialog
          isOpen={isDialogOpen}
          onCancel={handleCloseDialog}
          onConfirm={() => handleDeleteAddress(selectedId!)}
        />
        <AppAlert
          show={showAlert}
          onClose={handleCloseAlert}
          message="Address Deleted Successfully"
        />
      </div>
    </>
  );
}
