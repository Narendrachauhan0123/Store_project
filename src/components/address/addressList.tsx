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

  const [defaultAddress, setDefaultAddress] = useState<string | null>(null);

  const handleDefaultAddress = (id: string) => {
    localStorage.setItem("DEFAULT-ADDRESS", id);
    setDefaultAddress(id);
  };

  useEffect(() => {
    const address = localStorage.getItem("DEFAULT-ADDRESS");
    console.log(address)
    if (address) {
      setDefaultAddress(address);
    } else if (addressData && addressData.length > 0) {
      setDefaultAddress(addressData[0]?.id.toString()!);
    } else {
      setDefaultAddress(null);
    }
  }, [addressData]);

  return (
    <>
      <div>
        <Empty
          isEmpty={!addressData.length}
          EmptyComponent={
            <h1 className="text-2xl">No Saved Address Available</h1>
          }
        >
          <div className={`${isCheckout ? "mb-5 grid grid-cols-2 gap-6" : ""}`}>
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
                  className={`mb-7   rounded-3xl border px-3 pb-8 pt-7 box-shadow hover:cursor-pointer  flex `}
                  onClick={() => handleDefaultAddress(data.id.toString())}
                >
                  <label className="">
                    <input
                      type="radio"
                      className="form-radio h-5 w-5 text-blue-600 mt-2"
                      name="address"
                      checked={defaultAddress === data.id.toString()}
                    />
                  </label>
                  <div className="mx-5 md:mx-0 w-full">
                    <DisplayAddress
                      data={data}
                      deleteICon={<Bin />}
                      deleteOnclick={() => handleOpenDialog(data.id)}
                      editIcon={<Edit />}
                      showEditAddress={showEditAddress}
                      editOnclick={() => setEditAdd(data.id)}
                      isCheckout={isCheckout ? true : false}
                      isDefault={defaultAddress === data.id.toString()}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Empty>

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
