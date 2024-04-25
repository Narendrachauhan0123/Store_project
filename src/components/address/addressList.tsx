"use client";

import { useEffect, useState } from "react";
import AddressForm from "./addressForm";
import DisplayAddress from "./displayAddress";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { SaveAddress } from "./addAddress";
import Empty from "../Empty";
import Bin from "../../../public/icons/bin";
import Edit from "../../../public/icons/edit";
import AppDialog from "../appDialog";
import AppAlert from "../appAlert";
import api from "@api/dynamic";
import { revalidateTag } from "next/cache";
import { toast } from "react-toastify";

export default function AddressList({
  addressData,
  onEdit,
  onDelete,
  onAddressClick,
  selectedAddress,
  isCheckout,
  isCross,
  showEditAddress,
}: any) {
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
    setIsLoading(true);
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

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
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
          <div
            className={`${
              isCheckout
                ? "mb-5  grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3"
                : ""
            }`}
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
                  className={`mb-7   rounded-3xl border md:px-5 pb-8 pt-2 box-shadow hover:cursor-pointer ${
                    isCheckout ? "md:mr-4 " : "mt-10"
                  } ${
                    isCheckout
                      ? selectedAddress === data.id
                        ? "border border-[#EFF0F6] bg-blue-100"
                        : "bg-white"
                      : ""
                  }
                        
                      }`}
                  onClick={() => isCheckout && onAddressClick(data.id)}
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
