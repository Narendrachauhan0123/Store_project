"use client";

import { useEffect, useState } from "react";
import AddressForm from "@components/address/addressForm";
import DisplayAddress from "@components/address/displayAddress";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { SaveAddress } from "@components/address/addAddress";
import Empty from "@components/Empty";
import { Bin, Edit } from "@Icons/index";
import AppDialog from "@components/appDialog";
import AppAlert from "@components/appAlert";
import { toast } from "react-toastify";
import DataSectionCarousel from "@components/home/dataSectionCarousel";
import { CART_ADDRESS_RESPONSIVE_CAROUSEL } from "@utils/constant";
import Button from "@components/customButton";
import Link from "next/link";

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
        ) : (
          <div>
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
                <div className="bg-[#F4F4FC] px-4 pt-5 pb-20 rounded-md">
                  <DisplayAddress
                    data={data}
                    editIcon={<Edit />}
                    showEditAddress={showEditAddress}
                    editOnclick={() => setEditAdd(data.id)}
                    isCheckout={isCheckout ? true : false}
                  />
                </div>
              )}
            </DataSectionCarousel>

            <div className="mt-12">
              <h1 className="text-[#1D3178] text-2xl font-semibold">
                Shipping Address
              </h1>
              <form className="mt-12">
                <div className="flex flex-row gap-8">
                  <div className="w-1/2">
                    <input
                      type="text"
                      placeholder="First Name"
                      className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1]  text-lg font-semibold  outline-none px-2 py-1.5"
                    />
                  </div>
                  <div className="w-1/2">
                    <input
                      type="text"
                      placeholder="Last Name"
                      className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1]  text-lg font-semibold  outline-none px-2 py-1.5"
                    />
                  </div>
                </div>

                <div className="mt-10">
                  <input
                    type="text"
                    placeholder="Address"
                    className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1]  text-lg font-semibold  outline-none px-2 py-1.5"
                  />
                </div>

                <div className="mt-10">
                  <input
                    type="text"
                    placeholder="Appartment, etc (optional)"
                    className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1]  text-lg font-semibold  outline-none px-2 py-1.5"
                  />
                </div>

                <div className="mt-10">
                  <input
                    type="text"
                    placeholder="City"
                    className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1]  text-lg font-semibold  outline-none px-2 py-1.5"
                  />
                </div>

                <div className="flex flex-row gap-8 mt-10">
                  <div className="w-1/2">
                    <input
                      type="text"
                      placeholder="State"
                      className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1]  text-lg font-semibold  outline-none px-2 py-1.5"
                    />
                  </div>
                  <div className="w-1/2">
                    <input
                      type="number"
                      placeholder="Postal Code"
                      className="w-full border-b border-[#BFC6E0] placeholder-[#C1C8E1]  text-lg font-semibold  outline-none px-2 py-1.5"
                    />
                  </div>
                </div>

                <Link href='/cart/payment' >
                  <Button
                    type="filled"
                    name="Continue Shopping"
                    className="px-10 py-4 rounded-md text-lg mt-16"
                  />
                </Link>
              </form>
            </div>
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
